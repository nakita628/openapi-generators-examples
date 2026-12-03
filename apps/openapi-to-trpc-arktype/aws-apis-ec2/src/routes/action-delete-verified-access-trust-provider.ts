import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessTrustProviderRouter = t.router({
  getActionDeleteVerifiedAccessTrustProvider: t.procedure
    .input(
      type({
        VerifiedAccessTrustProviderId: 'string',
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        Action: "'DeleteVerifiedAccessTrustProvider'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessTrustProvider: t.procedure
    .input(type({ Action: "'DeleteVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
