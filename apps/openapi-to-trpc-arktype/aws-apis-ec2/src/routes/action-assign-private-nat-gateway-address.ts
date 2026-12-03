import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignPrivateNatGatewayAddressRouter = t.router({
  getActionAssignPrivateNatGatewayAddress: t.procedure
    .input(
      type({
        NatGatewayId: 'string',
        'PrivateIpAddress?': type(type(StringSchema).and('unknown')).array(),
        'PrivateIpAddressCount?': 'number.integer >= 1 & number.integer <= 7',
        'DryRun?': 'boolean',
        Action: "'AssignPrivateNatGatewayAddress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignPrivateNatGatewayAddress: t.procedure
    .input(type({ Action: "'AssignPrivateNatGatewayAddress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
