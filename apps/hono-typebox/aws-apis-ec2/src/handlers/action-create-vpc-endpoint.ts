import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  RouteTableIdSchema,
  DnsRecordIpTypeSchema,
} from '../components'

export const actionCreateVpcEndpointHandler = new Hono()
  .get(
    '/#Action=CreateVpcEndpoint',
    tbValidator(
      'query',
      Type.Object({
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        VpcEndpointType: Type.Optional(
          Type.Union([
            Type.Literal('Interface'),
            Type.Literal('Gateway'),
            Type.Literal('GatewayLoadBalancer'),
          ]),
        ),
        VpcId: Type.String(),
        ServiceName: Type.String(),
        PolicyDocument: Type.Optional(Type.String()),
        RouteTableId: Type.Optional(Type.Array(Type.Intersect([RouteTableIdSchema, Type.Any()]))),
        SubnetId: Type.Optional(Type.Array(Type.Intersect([SubnetIdSchema, Type.Any()]))),
        SecurityGroupId: Type.Optional(
          Type.Array(Type.Intersect([SecurityGroupIdSchema, Type.Any()])),
        ),
        IpAddressType: Type.Optional(
          Type.Union([Type.Literal('ipv4'), Type.Literal('dualstack'), Type.Literal('ipv6')]),
        ),
        DnsOptions: Type.Optional(
          Type.Object(
            {
              DnsRecordIpType: Type.Optional(
                Type.Intersect([
                  DnsRecordIpTypeSchema,
                  Type.Any({ description: 'The DNS records created for the endpoint.' }),
                ]),
              ),
              PrivateDnsOnlyForInboundResolverEndpoint: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.Any({
                    description:
                      'Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.',
                  }),
                ]),
              ),
            },
            { description: 'Describes the DNS options for an endpoint.' },
          ),
        ),
        ClientToken: Type.Optional(Type.String()),
        PrivateDnsEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        Action: Type.Literal('CreateVpcEndpoint'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateVpcEndpoint',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateVpcEndpoint'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
