import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubnetIdSchema, SubnetMappingSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSubnetsRouter = t.router({
  getActionSetSubnets: t.procedure
    .input(
      type({
        LoadBalancerArn: 'string',
        'Subnets?': type(SubnetIdSchema).array(),
        'SubnetMappings?': type(SubnetMappingSchema).array(),
        'IpAddressType?': "'ipv4' | 'dualstack'",
        Action: "'SetSubnets'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSubnets: t.procedure
    .input(type({ Action: "'SetSubnets'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
