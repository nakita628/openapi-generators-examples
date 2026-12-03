import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatesubnetcidrblockModel = {
  GET_AssociateSubnetCidrBlockQuery: t.Object({
    Ipv6CidrBlock: t.String(),
    SubnetId: t.String(),
    Action: t.Literal('AssociateSubnetCidrBlock'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateSubnetCidrBlockHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateSubnetCidrBlockQuery: t.Object({
    Action: t.Literal('AssociateSubnetCidrBlock'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateSubnetCidrBlockHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatesubnetcidrblockModel = {
  [k in keyof typeof ActionAssociatesubnetcidrblockModel]: UnwrapSchema<
    (typeof ActionAssociatesubnetcidrblockModel)[k]
  >
}
