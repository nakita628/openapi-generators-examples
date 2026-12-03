import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreatevpcendpointModel = {
  GET_CreateVpcEndpointQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VpcEndpointType: t.Optional(
      t.UnionEnum(['Interface', 'Gateway', 'GatewayLoadBalancer'], { default: undefined }),
    ),
    VpcId: t.String(),
    ServiceName: t.String(),
    PolicyDocument: t.Optional(t.String()),
    RouteTableId: t.Optional(t.Array(t.String())),
    SubnetId: t.Optional(t.Array(t.String())),
    SecurityGroupId: t.Optional(t.Array(t.String())),
    IpAddressType: t.Optional(t.UnionEnum(['ipv4', 'dualstack', 'ipv6'], { default: undefined })),
    DnsOptions: t.Optional(
      t.ObjectString(
        {
          DnsRecordIpType: t.Optional(t.Intersect([DnsRecordIpTypeSchema, t.Unknown()])),
          PrivateDnsOnlyForInboundResolverEndpoint: t.Optional(
            t.Intersect([BooleanSchema, t.Unknown()]),
          ),
        },
        { description: 'Describes the DNS options for an endpoint.' },
      ),
    ),
    ClientToken: t.Optional(t.String()),
    PrivateDnsEnabled: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateVpcEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVpcEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVpcEndpointQuery: t.Object({
    Action: t.Literal('CreateVpcEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVpcEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevpcendpointModel = {
  [k in keyof typeof ActionCreatevpcendpointModel]: UnwrapSchema<
    (typeof ActionCreatevpcendpointModel)[k]
  >
}
