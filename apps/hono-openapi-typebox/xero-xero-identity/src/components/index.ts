import { Type, type Static } from 'typebox'

export const ConnectionSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Xero identifier' })),
    tenantId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier of organisation' }),
    ),
    authEventId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier shared across connections authorised at the same time',
      }),
    ),
    tenantType: Type.Optional(
      Type.String({ description: 'Xero tenant type (i.e. ORGANISATION, PRACTICE)' }),
    ),
    tenantName: Type.Optional(Type.String({ description: 'Xero tenant name' })),
    createdDateUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the user connected this tenant to your app',
      }),
    ),
    updatedDateUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date when the user most recently connected this tenant to your app. May differ to the created date if the user has disconnected and subsequently reconnected this tenant to your app.',
      }),
    ),
  },
  { ref: 'Connection', externalDocs: { url: 'http://developer.xero.com' } },
)

export type Connection = Static<typeof ConnectionSchema>

export const RefreshTokenSchema = Type.Object(
  {
    grant_type: Type.Optional(Type.String({ description: 'Xero grant type' })),
    refresh_token: Type.Optional(
      Type.String({ description: 'refresh token provided during authentication flow' }),
    ),
    client_id: Type.Optional(Type.String({ description: 'client id for Xero app' })),
    client_secret: Type.Optional(Type.String({ description: 'client secret for Xero app 2' })),
  },
  { ref: 'RefreshToken', externalDocs: { url: 'http://developer.xero.com' } },
)

export type RefreshToken = Static<typeof RefreshTokenSchema>

export const AccessTokenSchema = Type.Object(
  {
    id_token: Type.Optional(Type.String({ description: 'Xero unique identifier' })),
    access_token: Type.Optional(
      Type.String({ description: 'access token provided during authentication flow' }),
    ),
    expires_in: Type.Optional(
      Type.Integer({ description: 'time in seconds until access token expires.' }),
    ),
    token_type: Type.Optional(Type.String({ description: 'type of token i.e. Bearer' })),
    refresh_token: Type.Optional(
      Type.String({ description: 'token used to refresh an expired access token' }),
    ),
  },
  { ref: 'AccessToken', externalDocs: { url: 'http://developer.xero.com' } },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description: 'For more information',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        email: 'Grant read-only access to your email',
        openid: 'Grant read-only access to your open id',
        profile: 'your profile information',
      },
    },
  },
}
