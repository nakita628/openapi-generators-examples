import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAttachVerifiedAccessTrustProviderRouter = t.router({
  getActionAttachVerifiedAccessTrustProvider: t.procedure
    .input(
      type({
        VerifiedAccessInstanceId: 'string',
        VerifiedAccessTrustProviderId: 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'AttachVerifiedAccessTrustProvider'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVerifiedAccessTrustProvider: t.procedure
    .input(type({ Action: "'AttachVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
