import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const OrganizationSchema = Schema.Struct({
  organizationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. ID of the organization.' }),
  ),
  organizationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable name of the organization, to help recognize the organization.',
    }),
  ),
})
  .annotate({ description: 'Represents an organization that can access a custom app.' })
  .annotate({ identifier: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const CustomAppSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default listing language in BCP 47 format.' }),
  ),
  organizations: Schema.optionalKey(
    Schema.Array(OrganizationSchema).annotate({
      description:
        'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Package name of the created Android app. Only present in the API response.',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the Android app.' })),
})
  .annotate({ description: 'This resource represents a custom app.' })
  .annotate({ identifier: 'CustomApp' })

export type CustomApp = Schema.Schema.Type<typeof CustomAppSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
