import { Type, Codec, type Static } from 'typebox'

export const OrganizationSchema = Type.Object(
  {
    organizationId: Type.Optional(
      Type.String({ description: 'Required. ID of the organization.' }),
    ),
    organizationName: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable name of the organization, to help recognize the organization.',
      }),
    ),
  },
  { description: 'Represents an organization that can access a custom app.' },
)

export type Organization = Static<typeof OrganizationSchema>

export const CustomAppSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({ description: 'Default listing language in BCP 47 format.' }),
    ),
    organizations: Type.Optional(
      Type.Array(OrganizationSchema, {
        description:
          'Organizations to which the custom app should be made available. If the request contains any organizations, then the app will be restricted to only these organizations. To support the organization linked to the developer account, the organization ID should be provided explicitly together with other organizations. If no organizations are provided, then the app is only available to the organization linked to the developer account.',
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description:
          'Output only. Package name of the created Android app. Only present in the API response.',
        readOnly: true,
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title for the Android app.' })),
  },
  { description: 'This resource represents a custom app.' },
)

export type CustomApp = Static<typeof CustomAppSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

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
