import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RightsSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_signature_method: Schema.optionalKey(Schema.String),
          oauth_signature: Schema.optionalKey(Schema.String),
          oauth_timestamp: Schema.optionalKey(Schema.String),
          oauth_nonce: Schema.optionalKey(Schema.String),
          oauth_version: Schema.optionalKey(Schema.String),
          oauth_verifier: Schema.optionalKey(Schema.String),
          oauth_callback: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
          oauth_callback_confirmed: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAccessTokenQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_signature_method: Schema.optionalKey(Schema.String),
          oauth_signature: Schema.optionalKey(Schema.String),
          oauth_timestamp: Schema.optionalKey(Schema.String),
          oauth_nonce: Schema.optionalKey(Schema.String),
          oauth_version: Schema.optionalKey(Schema.String),
          oauth_verifier: Schema.optionalKey(Schema.String),
          oauth_callback: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
          oauth_callback_confirmed: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_token: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          almighty: Schema.optionalKey(Schema.String),
          access_organisations: Schema.optionalKey(Schema.String),
          manage_organisations: Schema.optionalKey(Schema.String),
          manage_organisations_services: Schema.optionalKey(Schema.String),
          manage_organisations_applications: Schema.optionalKey(Schema.String),
          manage_organisations_members: Schema.optionalKey(Schema.String),
          access_organisations_bills: Schema.optionalKey(Schema.String),
          access_organisations_credit_count: Schema.optionalKey(Schema.String),
          access_organisations_consumption_statistics: Schema.optionalKey(Schema.String),
          access_personal_information: Schema.optionalKey(Schema.String),
          manage_personal_information: Schema.optionalKey(Schema.String),
          manage_ssh_keys: Schema.optionalKey(Schema.String),
          manage_services: Schema.optionalKey(Schema.String),
          manage_applications: Schema.optionalKey(Schema.String),
          access_bills: Schema.optionalKey(Schema.String),
          access_credit_count: Schema.optionalKey(Schema.String),
          access_consumption_statistics: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_signature_method: Schema.optionalKey(Schema.String),
          oauth_signature: Schema.optionalKey(Schema.String),
          oauth_timestamp: Schema.optionalKey(Schema.String),
          oauth_nonce: Schema.optionalKey(Schema.String),
          oauth_version: Schema.optionalKey(Schema.String),
          oauth_verifier: Schema.optionalKey(Schema.String),
          oauth_callback: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
          oauth_callback_confirmed: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestTokenQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_signature_method: Schema.optionalKey(Schema.String),
          oauth_signature: Schema.optionalKey(Schema.String),
          oauth_timestamp: Schema.optionalKey(Schema.String),
          oauth_nonce: Schema.optionalKey(Schema.String),
          oauth_version: Schema.optionalKey(Schema.String),
          oauth_verifier: Schema.optionalKey(Schema.String),
          oauth_callback: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
          oauth_callback_confirmed: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthRights: t.procedure.output(Schema.toStandardSchemaV1(RightsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
