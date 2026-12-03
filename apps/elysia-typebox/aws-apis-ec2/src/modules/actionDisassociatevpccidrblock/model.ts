import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociatevpccidrblockModel = {
  GET_DisassociateVpcCidrBlockQuery: t.Object({
    AssociationId: t.String(),
    Action: t.Literal('DisassociateVpcCidrBlock'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateVpcCidrBlockHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateVpcCidrBlockQuery: t.Object({
    Action: t.Literal('DisassociateVpcCidrBlock'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateVpcCidrBlockHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociatevpccidrblockModel = {
  [k in keyof typeof ActionDisassociatevpccidrblockModel]: UnwrapSchema<
    (typeof ActionDisassociatevpccidrblockModel)[k]
  >
}
