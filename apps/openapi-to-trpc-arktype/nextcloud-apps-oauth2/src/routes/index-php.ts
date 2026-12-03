import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsOauth2Authorize: t.procedure
    .input(
      type({
        client_id: 'string',
        state: 'string',
        response_type: 'string',
        'redirect_uri?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpAppsOauth2ApiV1Token: t.procedure
    .input(
      type({
        grant_type: type("'authorization_code' | 'refresh_token'").describe(
          'Token type that should be granted',
        ),
        'code?': type('string | null').describe('Code of the flow'),
        'refresh_token?': type('string | null').describe('Refresh token'),
        'client_id?': type('string | null').describe('Client ID'),
        'client_secret?': type('string | null').describe('Client secret'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
