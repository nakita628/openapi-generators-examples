import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpnGatewayRouter = t.router({
  getActionCreateVpnGateway: t.procedure
    .input(
      type({
        'AvailabilityZone?': 'string',
        Type: "'ipsec.1'",
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'AmazonSideAsn?': 'number.integer',
        'DryRun?': 'boolean',
        Action: "'CreateVpnGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnGateway: t.procedure
    .input(type({ Action: "'CreateVpnGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
