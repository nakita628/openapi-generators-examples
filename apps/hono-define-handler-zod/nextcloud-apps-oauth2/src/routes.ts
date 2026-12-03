import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsOauth2AuthorizeHandler = defineHandler({
  query: z.object({
    client_id: z.string(),
    state: z.string(),
    response_type: z.string(),
    redirect_uri: z.string().default('').exactOptional(),
  }),
})

export const postIndexPhpAppsOauth2ApiV1TokenHandler = defineHandler({
  json: z.object({
    grant_type: z
      .enum(['authorization_code', 'refresh_token'])
      .meta({ description: 'Token type that should be granted' }),
    code: z.string().nullable().meta({ description: 'Code of the flow' }).exactOptional(),
    refresh_token: z.string().nullable().meta({ description: 'Refresh token' }).exactOptional(),
    client_id: z.string().nullable().meta({ description: 'Client ID' }).exactOptional(),
    client_secret: z.string().nullable().meta({ description: 'Client secret' }).exactOptional(),
  }),
  response: z.object({
    access_token: z.string(),
    token_type: z.string(),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    refresh_token: z.string(),
    user_id: z.string(),
    'x.nc-gss.secondary_url': z.string().nullable().exactOptional(),
  }),
})
