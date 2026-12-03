import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier'),
      ),
      tenantId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier of organisation'),
      ),
      authEventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier shared across connections authorised at the same time'),
      ),
      tenantType: v.pipe(
        v.string(),
        v.description('Xero tenant type (i.e. ORGANISATION, PRACTICE)'),
      ),
      tenantName: v.pipe(v.string(), v.description('Xero tenant name')),
      createdDateUtc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the user connected this tenant to your app'),
      ),
      updatedDateUtc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date when the user most recently connected this tenant to your app. May differ to the created date if the user has disconnected and subsequently reconnected this tenant to your app.',
        ),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com' } }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const RefreshTokenSchema = v.pipe(
  v.partial(
    v.object({
      grant_type: v.pipe(v.string(), v.description('Xero grant type')),
      refresh_token: v.pipe(
        v.string(),
        v.description('refresh token provided during authentication flow'),
      ),
      client_id: v.pipe(v.string(), v.description('client id for Xero app')),
      client_secret: v.pipe(v.string(), v.description('client secret for Xero app 2')),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com' } }),
)

export type RefreshToken = v.InferOutput<typeof RefreshTokenSchema>

export const AccessTokenSchema = v.pipe(
  v.partial(
    v.object({
      id_token: v.pipe(v.string(), v.description('Xero unique identifier')),
      access_token: v.pipe(
        v.string(),
        v.description('access token provided during authentication flow'),
      ),
      expires_in: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('time in seconds until access token expires.'),
      ),
      token_type: v.pipe(v.string(), v.description('type of token i.e. Bearer')),
      refresh_token: v.pipe(
        v.string(),
        v.description('token used to refresh an expired access token'),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com' } }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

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
  query: v.partial(
    v.object({
      authEventId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(ConnectionSchema),
})

export const deleteConnectionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})
