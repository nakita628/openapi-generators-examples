import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRejectVpcPeeringConnectionRouter = t.router({
  getActionRejectVpcPeeringConnection: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VpcPeeringConnectionId: 'string',
        Action: "'RejectVpcPeeringConnection'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectVpcPeeringConnection: t.procedure
    .input(type({ Action: "'RejectVpcPeeringConnection'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
