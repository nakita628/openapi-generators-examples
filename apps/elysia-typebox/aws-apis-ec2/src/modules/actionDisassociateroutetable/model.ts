import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociateroutetableModel = {
  GET_DisassociateRouteTableQuery: t.Object({
    AssociationId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisassociateRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateRouteTableQuery: t.Object({
    Action: t.Literal('DisassociateRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociateroutetableModel = {
  [k in keyof typeof ActionDisassociateroutetableModel]: UnwrapSchema<
    (typeof ActionDisassociateroutetableModel)[k]
  >
}
