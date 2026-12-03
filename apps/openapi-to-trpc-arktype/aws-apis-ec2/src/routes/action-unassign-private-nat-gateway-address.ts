import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUnassignPrivateNatGatewayAddressRouter = t.router({
  getActionUnassignPrivateNatGatewayAddress: t.procedure
    .input(
      type({
        NatGatewayId: 'string',
        PrivateIpAddress: type(type(StringSchema).and('unknown')).array(),
        'MaxDrainDurationSeconds?': 'number.integer >= 1 & number.integer <= 4000',
        'DryRun?': 'boolean',
        Action: "'UnassignPrivateNatGatewayAddress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnassignPrivateNatGatewayAddress: t.procedure
    .input(type({ Action: "'UnassignPrivateNatGatewayAddress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
