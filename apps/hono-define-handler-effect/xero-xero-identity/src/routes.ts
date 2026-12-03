import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ConnectionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero identifier' }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier of organisation',
    }),
  ),
  authEventId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier shared across connections authorised at the same time',
    }),
  ),
  tenantType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Xero tenant type (i.e. ORGANISATION, PRACTICE)' }),
  ),
  tenantName: Schema.optionalKey(Schema.String.annotate({ description: 'Xero tenant name' })),
  createdDateUtc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the user connected this tenant to your app' }),
  ),
  updatedDateUtc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date when the user most recently connected this tenant to your app. May differ to the created date if the user has disconnected and subsequently reconnected this tenant to your app.',
    }),
  ),
}).annotate({ jsonSchemaExternalDocs: { url: 'http://developer.xero.com' } })

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const RefreshTokenSchema = Schema.Struct({
  grant_type: Schema.optionalKey(Schema.String.annotate({ description: 'Xero grant type' })),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'refresh token provided during authentication flow' }),
  ),
  client_id: Schema.optionalKey(Schema.String.annotate({ description: 'client id for Xero app' })),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'client secret for Xero app 2' }),
  ),
}).annotate({ jsonSchemaExternalDocs: { url: 'http://developer.xero.com' } })

export type RefreshToken = Schema.Schema.Type<typeof RefreshTokenSchema>

export const AccessTokenSchema = Schema.Struct({
  id_token: Schema.optionalKey(Schema.String.annotate({ description: 'Xero unique identifier' })),
  access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'access token provided during authentication flow' }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'time in seconds until access token expires.' }),
  ),
  token_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'type of token i.e. Bearer' }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'token used to refresh an expired access token' }),
  ),
}).annotate({ jsonSchemaExternalDocs: { url: 'http://developer.xero.com' } })

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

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

export const getConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ authEventId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ConnectionSchema)),
})

export const deleteConnectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})
