import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RightsSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      type({
        'oauth_consumer_key?': 'string',
        'oauth_token?': 'string',
        'oauth_signature_method?': 'string',
        'oauth_signature?': 'string',
        'oauth_timestamp?': 'string',
        'oauth_nonce?': 'string',
        'oauth_version?': 'string',
        'oauth_verifier?': 'string',
        'oauth_callback?': 'string',
        'oauth_token_secret?': 'string',
        'oauth_callback_confirmed?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAccessTokenQuery: t.procedure
    .input(
      type({
        'oauth_consumer_key?': 'string',
        'oauth_token?': 'string',
        'oauth_signature_method?': 'string',
        'oauth_signature?': 'string',
        'oauth_timestamp?': 'string',
        'oauth_nonce?': 'string',
        'oauth_version?': 'string',
        'oauth_verifier?': 'string',
        'oauth_callback?': 'string',
        'oauth_token_secret?': 'string',
        'oauth_callback_confirmed?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorize: t.procedure.input(type({ 'oauth_token?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthAuthorize: t.procedure
    .input(
      type({
        'almighty?': 'string',
        'access_organisations?': 'string',
        'manage_organisations?': 'string',
        'manage_organisations_services?': 'string',
        'manage_organisations_applications?': 'string',
        'manage_organisations_members?': 'string',
        'access_organisations_bills?': 'string',
        'access_organisations_credit_count?': 'string',
        'access_organisations_consumption_statistics?': 'string',
        'access_personal_information?': 'string',
        'manage_personal_information?': 'string',
        'manage_ssh_keys?': 'string',
        'manage_services?': 'string',
        'manage_applications?': 'string',
        'access_bills?': 'string',
        'access_credit_count?': 'string',
        'access_consumption_statistics?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestToken: t.procedure
    .input(
      type({
        'oauth_consumer_key?': 'string',
        'oauth_token?': 'string',
        'oauth_signature_method?': 'string',
        'oauth_signature?': 'string',
        'oauth_timestamp?': 'string',
        'oauth_nonce?': 'string',
        'oauth_version?': 'string',
        'oauth_verifier?': 'string',
        'oauth_callback?': 'string',
        'oauth_token_secret?': 'string',
        'oauth_callback_confirmed?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestTokenQuery: t.procedure
    .input(
      type({
        'oauth_consumer_key?': 'string',
        'oauth_token?': 'string',
        'oauth_signature_method?': 'string',
        'oauth_signature?': 'string',
        'oauth_timestamp?': 'string',
        'oauth_nonce?': 'string',
        'oauth_version?': 'string',
        'oauth_verifier?': 'string',
        'oauth_callback?': 'string',
        'oauth_token_secret?': 'string',
        'oauth_callback_confirmed?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthRights: t.procedure.output(RightsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
