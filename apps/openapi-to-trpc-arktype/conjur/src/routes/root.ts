import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  patchAuthenticatorAccount: t.procedure
    .input(
      type({
        authenticator:
          "'authn-iam' | 'authn-oidc' | 'authn-ldap' | 'authn-k8s' | 'authn-gcp' | 'authn-azure' | 'authn-jwt'",
        account: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorServiceIdAccount: t.procedure
    .input(
      type({
        authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
        service_id: type('string').and(/^[^ :]+$/),
        account: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorServiceIdAccountStatus: t.procedure
    .input(
      type({
        authenticator: 'string',
        service_id: type('string').and(/^[^ :]+$/),
        account: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
