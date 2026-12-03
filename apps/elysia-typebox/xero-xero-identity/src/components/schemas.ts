import { t } from 'elysia'

export const ConnectionSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Xero identifier' })),
    tenantId: t.Optional(
      t.String({ format: 'uuid', description: 'Xero identifier of organisation' }),
    ),
    authEventId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Identifier shared across connections authorised at the same time',
      }),
    ),
    tenantType: t.Optional(
      t.String({ description: 'Xero tenant type (i.e. ORGANISATION, PRACTICE)' }),
    ),
    tenantName: t.Optional(t.String({ description: 'Xero tenant name' })),
    createdDateUtc: t.Optional(
      t.Date({ description: 'The date when the user connected this tenant to your app' }),
    ),
    updatedDateUtc: t.Optional(
      t.Date({
        description:
          'The date when the user most recently connected this tenant to your app. May differ to the created date if the user has disconnected and subsequently reconnected this tenant to your app.',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com' } },
)

export const RefreshTokenSchema = t.Object(
  {
    grant_type: t.Optional(t.String({ description: 'Xero grant type' })),
    refresh_token: t.Optional(
      t.String({ description: 'refresh token provided during authentication flow' }),
    ),
    client_id: t.Optional(t.String({ description: 'client id for Xero app' })),
    client_secret: t.Optional(t.String({ description: 'client secret for Xero app 2' })),
  },
  { externalDocs: { url: 'http://developer.xero.com' } },
)

export const AccessTokenSchema = t.Object(
  {
    id_token: t.Optional(t.String({ description: 'Xero unique identifier' })),
    access_token: t.Optional(
      t.String({ description: 'access token provided during authentication flow' }),
    ),
    expires_in: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'time in seconds until access token expires.',
      }),
    ),
    token_type: t.Optional(t.String({ description: 'type of token i.e. Bearer' })),
    refresh_token: t.Optional(
      t.String({ description: 'token used to refresh an expired access token' }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com' } },
)
