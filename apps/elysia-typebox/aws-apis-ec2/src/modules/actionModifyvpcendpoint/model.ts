import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, DnsRecordIpTypeSchema } from '../../components/schemas'

export const ActionModifyvpcendpointModel = {
  GET_ModifyVpcEndpointQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VpcEndpointId: t.String(),
    ResetPolicy: t.Optional(t.Boolean()),
    PolicyDocument: t.Optional(t.String()),
    AddRouteTableId: t.Optional(t.Array(t.String())),
    RemoveRouteTableId: t.Optional(t.Array(t.String())),
    AddSubnetId: t.Optional(t.Array(t.String())),
    RemoveSubnetId: t.Optional(t.Array(t.String())),
    AddSecurityGroupId: t.Optional(t.Array(t.String())),
    RemoveSecurityGroupId: t.Optional(t.Array(t.String())),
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
    PrivateDnsEnabled: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVpcEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpcEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpcEndpointQuery: t.Object({
    Action: t.Literal('ModifyVpcEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpcEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpcendpointModel = {
  [k in keyof typeof ActionModifyvpcendpointModel]: UnwrapSchema<
    (typeof ActionModifyvpcendpointModel)[k]
  >
}
