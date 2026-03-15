import { OrganizationList } from "@clerk/nextjs/";

export default function Organizationlist() {
    return (
        <div className="flex min-h-screen items-center jusify-center bg-background">
            <OrganizationList
                hidePersonal
                afterCreateOrganizationUrl="/"
                afterSelectOrganizationUrl="/"
                appearance= {{
                    elements: {
                        rootBox: "mx-auto",
                        card: "shadow-lg"
                    }
                }}
            />
        </div>
    )
}