import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  RouteTableIdSchema,
  DnsRecordIpTypeSchema,
  ModifyVpcEndpointResultSchema,
} from '../components'

export const actionModifyVpcEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpoint',
    describeRoute({
      operationId: 'GET_ModifyVpcEndpoint',
      description:
        'Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVpcEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        VpcEndpointId: 'string',
        'ResetPolicy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'PolicyDocument?': 'string',
        'AddRouteTableId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(RouteTableIdSchema).and('unknown')).array(),
        ),
        'RemoveRouteTableId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(RouteTableIdSchema).and('unknown')).array(),
        ),
        'AddSubnetId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SubnetIdSchema).and('unknown')).array(),
        ),
        'RemoveSubnetId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SubnetIdSchema).and('unknown')).array(),
        ),
        'AddSecurityGroupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SecurityGroupIdSchema).and('unknown')).array(),
        ),
        'RemoveSecurityGroupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SecurityGroupIdSchema).and('unknown')).array(),
        ),
        'IpAddressType?': "'ipv4' | 'dualstack' | 'ipv6'",
        'DnsOptions?': type({
          'DnsRecordIpType?': type(DnsRecordIpTypeSchema).and(
            type('unknown').describe('The DNS records created for the endpoint.'),
          ),
          'PrivateDnsOnlyForInboundResolverEndpoint?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.',
            ),
          ),
        }).describe('Describes the DNS options for an endpoint.'),
        'PrivateDnsEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyVpcEndpoint'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyVpcEndpoint',
    describeRoute({
      operationId: 'POST_ModifyVpcEndpoint',
      description:
        'Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVpcEndpointResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyVpcEndpoint'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
