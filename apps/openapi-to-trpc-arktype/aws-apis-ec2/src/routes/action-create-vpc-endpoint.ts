import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  RouteTableIdSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateVpcEndpointRouter = t.router({
  getActionCreateVpcEndpoint: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'VpcEndpointType?': "'Interface' | 'Gateway' | 'GatewayLoadBalancer'",
        VpcId: 'string',
        ServiceName: 'string',
        'PolicyDocument?': 'string',
        'RouteTableId?': type(type(RouteTableIdSchema).and('unknown')).array(),
        'SubnetId?': type(type(SubnetIdSchema).and('unknown')).array(),
        'SecurityGroupId?': type(type(SecurityGroupIdSchema).and('unknown')).array(),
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
        'ClientToken?': 'string',
        'PrivateDnsEnabled?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateVpcEndpoint'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcEndpoint: t.procedure
    .input(type({ Action: "'CreateVpcEndpoint'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
