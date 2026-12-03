import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAcceptVpcPeeringConnectionRouter = t.router({
  getActionAcceptVpcPeeringConnection: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VpcPeeringConnectionId: 'string',
        Action: "'AcceptVpcPeeringConnection'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptVpcPeeringConnection: t.procedure
    .input(type({ Action: "'AcceptVpcPeeringConnection'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
