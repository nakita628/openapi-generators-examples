import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const OrganizationSchema = z
  .object({
    organizationId: z
      .string()
      .meta({ description: 'Required. ID of the organization.' })
      .exactOptional(),
    organizationName: z
      .string()
      .meta({
        description:
          'Optional. A human-readable name of the organization, to help recognize the organization.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an organization that can access a custom app.' })
  .meta({ ref: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const CustomAppSchema = z
  .object({
    languageCode: z
      .string()
      .meta({ description: 'Default listing language in BCP 47 format.' })
      .exactOptional(),
    organizations: z
      .array(OrganizationSchema)
      .meta({
        description:
          'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          'Output only. Package name of the created Android app. Only present in the API response.',
        readOnly: true,
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Title for the Android app.' }).exactOptional(),
  })
  .meta({ description: 'This resource represents a custom app.' })
  .meta({ ref: 'CustomApp' })

export type CustomApp = z.infer<typeof CustomAppSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/androidpublisher':
          'View and manage your Google Play Developer account',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/androidpublisher':
          'View and manage your Google Play Developer account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
