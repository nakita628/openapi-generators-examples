import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateSubnetCidrBlockRouter = t.router({
  getActionDisassociateSubnetCidrBlock: t.procedure
    .input(
      type({
        AssociationId: 'string',
        Action: "'DisassociateSubnetCidrBlock'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateSubnetCidrBlock: t.procedure
    .input(type({ Action: "'DisassociateSubnetCidrBlock'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
