import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcEndpointServiceConfigurationRouter = t.router({
  getActionCreateVpcEndpointServiceConfiguration: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'AcceptanceRequired?': 'boolean',
        'PrivateDnsName?': 'string',
        'NetworkLoadBalancerArn?': type(type(StringSchema).and('unknown')).array(),
        'GatewayLoadBalancerArn?': type(type(StringSchema).and('unknown')).array(),
        'SupportedIpAddressType?': type(type(StringSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateVpcEndpointServiceConfiguration'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcEndpointServiceConfiguration: t.procedure
    .input(type({ Action: "'CreateVpcEndpointServiceConfiguration'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
