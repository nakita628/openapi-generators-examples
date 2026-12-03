import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateRouteTableRouter = t.router({
  getActionDisassociateRouteTable: t.procedure
    .input(
      type({
        AssociationId: 'string',
        'DryRun?': 'boolean',
        Action: "'DisassociateRouteTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateRouteTable: t.procedure
    .input(type({ Action: "'DisassociateRouteTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
