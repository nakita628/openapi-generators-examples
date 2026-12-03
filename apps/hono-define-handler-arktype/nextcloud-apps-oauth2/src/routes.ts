import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsOauth2AuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      client_id: 'string',
      state: 'string',
      response_type: 'string',
      'redirect_uri?': 'string',
    })['~standard'],
  },
})

export const postIndexPhpAppsOauth2ApiV1TokenHandler = defineHandler({
  json: {
    '~standard': type({
      grant_type: type("'authorization_code' | 'refresh_token'").describe(
        'Token type that should be granted',
      ),
      'code?': type('string | null').describe('Code of the flow'),
      'refresh_token?': type('string | null').describe('Refresh token'),
      'client_id?': type('string | null').describe('Client ID'),
      'client_secret?': type('string | null').describe('Client secret'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      access_token: 'string',
      token_type: 'string',
      expires_in: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      refresh_token: 'string',
      user_id: 'string',
      'x.nc-gss.secondary_url?': 'string | null',
    })['~standard'],
  },
})
