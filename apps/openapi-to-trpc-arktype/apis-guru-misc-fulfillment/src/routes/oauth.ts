import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      type(
        type(
          type({ password: type('string').describe(''), username: type('string').describe('') }),
        ).and(
          type({
            client_id: type('string').describe('Id and secret provided by FDC'),
            client_secret: 'string',
            grant_type: type("'password' | 'refresh_token'").describe(
              "Indicates how you're authenticating your request",
            ),
            scope: type("'oms'").describe('Currently limited to Order Management System'),
          }),
        ),
      ).or(
        type(
          type({
            refresh_token: type('string').describe(
              'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            ),
          }),
        ).and(Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1),
      ),
    )
    .output(
      type({
        'access_token?': 'string',
        'expires_in?': 'number.integer',
        'refresh_token?': 'string',
        'token_type?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
