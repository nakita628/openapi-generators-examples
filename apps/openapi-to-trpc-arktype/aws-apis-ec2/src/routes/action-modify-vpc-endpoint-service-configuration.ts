import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServiceConfigurationRouter = t.router({
  getActionModifyVpcEndpointServiceConfiguration: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ServiceId: 'string',
        'PrivateDnsName?': 'string',
        'RemovePrivateDnsName?': 'boolean',
        'AcceptanceRequired?': 'boolean',
        'AddNetworkLoadBalancerArn?': type(type(StringSchema).and('unknown')).array(),
        'RemoveNetworkLoadBalancerArn?': type(type(StringSchema).and('unknown')).array(),
        'AddGatewayLoadBalancerArn?': type(type(StringSchema).and('unknown')).array(),
        'RemoveGatewayLoadBalancerArn?': type(type(StringSchema).and('unknown')).array(),
        'AddSupportedIpAddressType?': type(type(StringSchema).and('unknown')).array(),
        'RemoveSupportedIpAddressType?': type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifyVpcEndpointServiceConfiguration'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServiceConfiguration: t.procedure
    .input(type({ Action: "'ModifyVpcEndpointServiceConfiguration'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
