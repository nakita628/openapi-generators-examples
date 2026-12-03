import { t } from 'elysia'

export const OrganizationSchema = t.Object(
  {
    organizationId: t.Optional(t.String({ description: 'Required. ID of the organization.' })),
    organizationName: t.Optional(
      t.String({
        description:
          'Optional. A human-readable name of the organization, to help recognize the organization.',
      }),
    ),
  },
  { description: 'Represents an organization that can access a custom app.' },
)

export const CustomAppSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({ description: 'Default listing language in BCP 47 format.' }),
    ),
    organizations: t.Optional(
      t.Array(OrganizationSchema, {
        description:
          'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
      }),
    ),
    packageName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Package name of the created Android app. Only present in the API response.',
        readOnly: true,
      }),
    ),
    title: t.Optional(t.String({ description: 'Title for the Android app.' })),
  },
  { description: 'This resource represents a custom app.' },
)
