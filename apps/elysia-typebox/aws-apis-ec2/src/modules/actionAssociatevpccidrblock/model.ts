import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatevpccidrblockModel = {
  GET_AssociateVpcCidrBlockQuery: t.Object({
    AmazonProvidedIpv6CidrBlock: t.Optional(t.Boolean()),
    CidrBlock: t.Optional(t.String()),
    VpcId: t.String(),
    Ipv6CidrBlockNetworkBorderGroup: t.Optional(t.String()),
    Ipv6Pool: t.Optional(t.String()),
    Ipv6CidrBlock: t.Optional(t.String()),
    Ipv4IpamPoolId: t.Optional(t.String()),
    Ipv4NetmaskLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Ipv6IpamPoolId: t.Optional(t.String()),
    Ipv6NetmaskLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('AssociateVpcCidrBlock'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateVpcCidrBlockHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateVpcCidrBlockQuery: t.Object({
    Action: t.Literal('AssociateVpcCidrBlock'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateVpcCidrBlockHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatevpccidrblockModel = {
  [k in keyof typeof ActionAssociatevpccidrblockModel]: UnwrapSchema<
    (typeof ActionAssociatevpccidrblockModel)[k]
  >
}
