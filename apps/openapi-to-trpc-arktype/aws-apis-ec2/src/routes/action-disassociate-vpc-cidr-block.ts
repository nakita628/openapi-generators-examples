import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateVpcCidrBlockRouter = t.router({
  getActionDisassociateVpcCidrBlock: t.procedure
    .input(
      type({
        AssociationId: 'string',
        Action: "'DisassociateVpcCidrBlock'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateVpcCidrBlock: t.procedure
    .input(type({ Action: "'DisassociateVpcCidrBlock'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
