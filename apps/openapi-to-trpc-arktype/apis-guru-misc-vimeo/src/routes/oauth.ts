import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      type({
        code: type('string').describe(
          'The authorization code received from the authorization server.',
        ),
        grant_type: type("'authorization_code'").describe(
          'The grant type. Must be set to `authorization_code`.',
        ),
        redirect_uri: type('string').describe(
          'The redirect URI. Must match the URI from `/oauth/authorize`.',
        ),
      }),
    )
    .output(AuthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizeClient: t.procedure
    .input(
      type({
        grant_type: type("'client_credentials'").describe(
          'The grant type. Must be set to `client_credentials`.',
        ),
        scope: type('string').describe(
          'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#supported-scopes) that you want to access. The default is `public`.',
        ),
      }),
    )
    .output(AuthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizeVimeoOauth1: t.procedure
    .input(
      type({
        grant_type: type("'vimeo_oauth1'").describe(
          'The grant type. Must be set to `vimeo_oauth1`.',
        ),
        token: type('string').describe('The OAuth 1 token.'),
        token_secret: type('string').describe('The OAuth 1 token secret.'),
      }),
    )
    .output(AuthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthVerify: t.procedure.output(AuthSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
