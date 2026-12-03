import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociatesubnetcidrblockModel = {
  GET_DisassociateSubnetCidrBlockQuery: t.Object({
    AssociationId: t.String(),
    Action: t.Literal('DisassociateSubnetCidrBlock'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateSubnetCidrBlockHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateSubnetCidrBlockQuery: t.Object({
    Action: t.Literal('DisassociateSubnetCidrBlock'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateSubnetCidrBlockHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociatesubnetcidrblockModel = {
  [k in keyof typeof ActionDisassociatesubnetcidrblockModel]: UnwrapSchema<
    (typeof ActionDisassociatesubnetcidrblockModel)[k]
  >
}
