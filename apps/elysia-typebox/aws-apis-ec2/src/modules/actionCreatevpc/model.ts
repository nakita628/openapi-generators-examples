import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatevpcModel = {
  GET_CreateVpcQuery: t.Object({
    CidrBlock: t.Optional(t.String()),
    AmazonProvidedIpv6CidrBlock: t.Optional(t.Boolean()),
    Ipv6Pool: t.Optional(t.String()),
    Ipv6CidrBlock: t.Optional(t.String()),
    Ipv4IpamPoolId: t.Optional(t.String()),
    Ipv4NetmaskLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Ipv6IpamPoolId: t.Optional(t.String()),
    Ipv6NetmaskLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DryRun: t.Optional(t.Boolean()),
    InstanceTenancy: t.Optional(
      t.UnionEnum(['default', 'dedicated', 'host'], { default: undefined }),
    ),
    Ipv6CidrBlockNetworkBorderGroup: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVpcQuery: t.Object({
    Action: t.Literal('CreateVpc'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVpcHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevpcModel = {
  [k in keyof typeof ActionCreatevpcModel]: UnwrapSchema<(typeof ActionCreatevpcModel)[k]>
}
