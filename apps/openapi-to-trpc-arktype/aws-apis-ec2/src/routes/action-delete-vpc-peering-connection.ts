import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVpcPeeringConnectionRouter = t.router({
  getActionDeleteVpcPeeringConnection: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VpcPeeringConnectionId: 'string',
        Action: "'DeleteVpcPeeringConnection'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcPeeringConnection: t.procedure
    .input(type({ Action: "'DeleteVpcPeeringConnection'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
