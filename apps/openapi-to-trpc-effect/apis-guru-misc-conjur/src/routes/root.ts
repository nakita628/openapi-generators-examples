import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  patchAuthenticatorAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Schema.Literals([
            'authn-iam',
            'authn-oidc',
            'authn-ldap',
            'authn-k8s',
            'authn-gcp',
            'authn-azure',
            'authn-jwt',
          ]),
          account: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorServiceIdAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
          service_id: Schema.String,
          account: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorServiceIdAccountStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Schema.String,
          service_id: Schema.String,
          account: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The error message if there was an error',
              jsonSchemaExamples: [
                "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
              ],
            }),
          ),
          status: Schema.String.annotate({
            description: "The status of the endpoint, 'error' if there was an error",
            jsonSchemaExamples: ['error'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
