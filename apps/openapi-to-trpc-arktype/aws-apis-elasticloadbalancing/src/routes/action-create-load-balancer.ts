import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AvailabilityZoneSchema,
  ListenerSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerRouter = t.router({
  getActionCreateLoadBalancer: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        Listeners: type(ListenerSchema).array(),
        'AvailabilityZones?': type(AvailabilityZoneSchema).array(),
        'Subnets?': type(SubnetIdSchema).array(),
        'SecurityGroups?': type(SecurityGroupIdSchema).array(),
        'Scheme?': 'string',
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        Action: "'CreateLoadBalancer'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancer: t.procedure
    .input(type({ Action: "'CreateLoadBalancer'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
