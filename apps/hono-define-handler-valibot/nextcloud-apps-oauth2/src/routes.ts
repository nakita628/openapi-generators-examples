import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsOauth2AuthorizeHandler = defineHandler({
  query: v.object({
    client_id: v.string(),
    state: v.string(),
    response_type: v.string(),
    redirect_uri: v.optional(v.string(), ''),
  }),
})

export const postIndexPhpAppsOauth2ApiV1TokenHandler = defineHandler({
  json: v.object({
    grant_type: v.pipe(
      v.picklist(['authorization_code', 'refresh_token']),
      v.description('Token type that should be granted'),
    ),
    code: v.optional(v.pipe(v.nullable(v.string()), v.description('Code of the flow'))),
    refresh_token: v.optional(v.pipe(v.nullable(v.string()), v.description('Refresh token'))),
    client_id: v.optional(v.pipe(v.nullable(v.string()), v.description('Client ID'))),
    client_secret: v.optional(v.pipe(v.nullable(v.string()), v.description('Client secret'))),
  }),
  response: v.object({
    access_token: v.string(),
    token_type: v.string(),
    expires_in: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    refresh_token: v.string(),
    user_id: v.string(),
    'x.nc-gss.secondary_url': v.optional(v.nullable(v.string())),
  }),
})
