import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorTargetRouter = t.router({
  getActionCreateTrafficMirrorTarget: t.procedure
    .input(
      type({
        'NetworkInterfaceId?': 'string',
        'NetworkLoadBalancerArn?': 'string',
        'Description?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        'GatewayLoadBalancerEndpointId?': 'string',
        Action: "'CreateTrafficMirrorTarget'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorTarget: t.procedure
    .input(type({ Action: "'CreateTrafficMirrorTarget'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
