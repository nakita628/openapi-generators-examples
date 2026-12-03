import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectionSchema = type({
  'id?': type('string.uuid').describe('Xero identifier'),
  'tenantId?': type('string.uuid').describe('Xero identifier of organisation'),
  'authEventId?': type('string.uuid').describe(
    'Identifier shared across connections authorised at the same time',
  ),
  'tenantType?': type('string').describe('Xero tenant type (i.e. ORGANISATION, PRACTICE)'),
  'tenantName?': type('string').describe('Xero tenant name'),
  'createdDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the user connected this tenant to your app'),
  'updatedDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the user most recently connected this tenant to your app. May differ to the created date if the user has disconnected and subsequently reconnected this tenant to your app.',
  ),
})

export type Connection = typeof ConnectionSchema.infer

export const RefreshTokenSchema = type({
  'grant_type?': type('string').describe('Xero grant type'),
  'refresh_token?': type('string').describe('refresh token provided during authentication flow'),
  'client_id?': type('string').describe('client id for Xero app'),
  'client_secret?': type('string').describe('client secret for Xero app 2'),
})

export type RefreshToken = typeof RefreshTokenSchema.infer

export const AccessTokenSchema = type({
  'id_token?': type('string').describe('Xero unique identifier'),
  'access_token?': type('string').describe('access token provided during authentication flow'),
  'expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('time in seconds until access token expires.'),
  'token_type?': type('string').describe('type of token i.e. Bearer'),
  'refresh_token?': type('string').describe('token used to refresh an expired access token'),
})

export type AccessToken = typeof AccessTokenSchema.infer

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
  query: { '~standard': type({ 'authEventId?': 'string.uuid' })['~standard'] },
  response: { '~standard': type(ConnectionSchema).array()['~standard'] },
})

export const deleteConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})
