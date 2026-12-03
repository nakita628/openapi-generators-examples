import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateSubnetCidrBlockRouter = t.router({
  getActionAssociateSubnetCidrBlock: t.procedure
    .input(
      type({
        Ipv6CidrBlock: 'string',
        SubnetId: 'string',
        Action: "'AssociateSubnetCidrBlock'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateSubnetCidrBlock: t.procedure
    .input(type({ Action: "'AssociateSubnetCidrBlock'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
