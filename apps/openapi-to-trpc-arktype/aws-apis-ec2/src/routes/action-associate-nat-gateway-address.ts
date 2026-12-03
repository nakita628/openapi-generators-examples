import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocationIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateNatGatewayAddressRouter = t.router({
  getActionAssociateNatGatewayAddress: t.procedure
    .input(
      type({
        NatGatewayId: 'string',
        AllocationId: type(type(AllocationIdSchema).and('unknown')).array(),
        'PrivateIpAddress?': type(type(StringSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'AssociateNatGatewayAddress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateNatGatewayAddress: t.procedure
    .input(type({ Action: "'AssociateNatGatewayAddress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
