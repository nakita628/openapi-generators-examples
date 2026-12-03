import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  RouteTableIdSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointRouter = t.router({
  getActionModifyVpcEndpoint: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VpcEndpointId: 'string',
        'ResetPolicy?': 'boolean',
        'PolicyDocument?': 'string',
        'AddRouteTableId?': type(type(RouteTableIdSchema).and('unknown')).array(),
        'RemoveRouteTableId?': type(type(RouteTableIdSchema).and('unknown')).array(),
        'AddSubnetId?': type(type(SubnetIdSchema).and('unknown')).array(),
        'RemoveSubnetId?': type(type(SubnetIdSchema).and('unknown')).array(),
        'AddSecurityGroupId?': type(type(SecurityGroupIdSchema).and('unknown')).array(),
        'RemoveSecurityGroupId?': type(type(SecurityGroupIdSchema).and('unknown')).array(),
        'IpAddressType?': "'ipv4' | 'dualstack' | 'ipv6'",
        'DnsOptions?': type({
          'DnsRecordIpType?': type(DnsRecordIpTypeSchema).and(
            type('unknown').describe('The DNS records created for the endpoint.'),
          ),
          'PrivateDnsOnlyForInboundResolverEndpoint?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.',
            ),
          ),
        }).describe('Describes the DNS options for an endpoint.'),
        'PrivateDnsEnabled?': 'boolean',
        Action: "'ModifyVpcEndpoint'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpoint: t.procedure
    .input(type({ Action: "'ModifyVpcEndpoint'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
