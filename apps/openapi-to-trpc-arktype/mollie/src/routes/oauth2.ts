import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2Tokens: t.procedure
    .input(
      type({
        grant_type: OauthGrantTypeSchema.describe(
          'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
        ),
        'code?': type('string').describe(
          'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
        ),
        'refresh_token?': type('string').describe(
          'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
        ),
        'redirect_uri?': type('string').describe(
          'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
        ),
      }),
    )
    .output(
      type({
        'access_token?': type('string').describe(
          "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
        ),
        'refresh_token?': type('string').describe(
          'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
        ),
        'expires_in?': type('number.integer').describe(
          'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
        ),
        'token_type?': type('string').describe(
          'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
        ),
        'scope?': type('string').describe(
          'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2Tokens: t.procedure
    .input(
      type({
        token_type_hint: OauthTokenTypeHintSchema.describe('The type of token you want to revoke.'),
        token: type('string').describe('The token you want to revoke.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
