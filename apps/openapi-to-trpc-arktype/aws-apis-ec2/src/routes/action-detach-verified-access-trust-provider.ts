import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDetachVerifiedAccessTrustProviderRouter = t.router({
  getActionDetachVerifiedAccessTrustProvider: t.procedure
    .input(
      type({
        VerifiedAccessInstanceId: 'string',
        VerifiedAccessTrustProviderId: 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DetachVerifiedAccessTrustProvider'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachVerifiedAccessTrustProvider: t.procedure
    .input(type({ Action: "'DetachVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
