import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessTrustProviderRouter = t.router({
  getActionModifyVerifiedAccessTrustProvider: t.procedure
    .input(
      type({
        VerifiedAccessTrustProviderId: 'string',
        'OidcOptions?': type({
          'Scope?': type(StringSchema).and(
            type('unknown').describe(
              "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
            ),
          ),
        }).describe(
          'OpenID Connect options for an <code>oidc</code>-type, user-identity based trust provider.',
        ),
        'Description?': 'string',
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        Action: "'ModifyVerifiedAccessTrustProvider'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessTrustProvider: t.procedure
    .input(type({ Action: "'ModifyVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
