import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAccessToken: t.procedure
    .input(
      type({
        oauth_consumer_key: 'string',
        oauth_nonce: 'string',
        oauth_timestamp: type('string').and(/^[0-9]+$/),
        oauth_signature_method: 'string',
        oauth_version: 'string',
        oauth_signature: 'string',
        oauth_verifier: 'string',
        oauth_token: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthRequestToken: t.procedure
    .input(
      type({
        oauth_consumer_key: 'string',
        oauth_nonce: 'string',
        oauth_timestamp: type('string').and(/^[0-9]+$/),
        oauth_signature_method: 'string',
        oauth_version: 'string',
        oauth_signature: 'string',
        oauth_callback: type('string').and(/^http.*$/),
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
