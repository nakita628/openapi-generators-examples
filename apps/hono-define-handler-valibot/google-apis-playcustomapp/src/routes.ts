import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      organizationId: v.pipe(v.string(), v.description('Required. ID of the organization.')),
      organizationName: v.pipe(
        v.string(),
        v.description(
          'Optional. A human-readable name of the organization, to help recognize the organization.',
        ),
      ),
    }),
  ),
  v.description('Represents an organization that can access a custom app.'),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const CustomAppSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(v.string(), v.description('Default listing language in BCP 47 format.')),
      organizations: v.pipe(
        v.array(OrganizationSchema),
        v.description(
          'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
        ),
      ),
      packageName: v.pipe(
        v.string(),
        v.description(
          'Output only. Package name of the created Android app. Only present in the API response.',
        ),
        v.metadata({ readOnly: true }),
      ),
      title: v.pipe(v.string(), v.description('Title for the Android app.')),
    }),
  ),
  v.description('This resource represents a custom app.'),
)

export type CustomApp = v.InferOutput<typeof CustomAppSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const postPlaycustomappV1AccountsAccountCustomAppsHandler = defineHandler({
  param: v.object({ account: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CustomAppSchema,
})
