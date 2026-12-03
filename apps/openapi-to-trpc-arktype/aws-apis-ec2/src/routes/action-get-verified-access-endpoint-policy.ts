import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetVerifiedAccessEndpointPolicyRouter = t.router({
  getActionGetVerifiedAccessEndpointPolicy: t.procedure
    .input(
      type({
        VerifiedAccessEndpointId: 'string',
        'DryRun?': 'boolean',
        Action: "'GetVerifiedAccessEndpointPolicy'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVerifiedAccessEndpointPolicy: t.procedure
    .input(type({ Action: "'GetVerifiedAccessEndpointPolicy'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
