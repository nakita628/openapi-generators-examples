import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerRouter = t.router({
  getActionCreateLoadBalancer: t.procedure
    .input(
      type({
        Name: 'string',
        'Subnets?': type(SubnetIdSchema).array(),
        'SubnetMappings?': type(SubnetMappingSchema).array(),
        'SecurityGroups?': type(SecurityGroupIdSchema).array(),
        'Scheme?': "'internet-facing' | 'internal'",
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        'Type?': "'application' | 'network' | 'gateway'",
        'IpAddressType?': "'ipv4' | 'dualstack'",
        'CustomerOwnedIpv4Pool?': type('string')
          .and(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        Action: "'CreateLoadBalancer'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancer: t.procedure
    .input(type({ Action: "'CreateLoadBalancer'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
