import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatedhcpoptionsModel = {
  GET_AssociateDhcpOptionsQuery: t.Object({
    DhcpOptionsId: t.String(),
    VpcId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssociateDhcpOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateDhcpOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateDhcpOptionsQuery: t.Object({
    Action: t.Literal('AssociateDhcpOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateDhcpOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatedhcpoptionsModel = {
  [k in keyof typeof ActionAssociatedhcpoptionsModel]: UnwrapSchema<
    (typeof ActionAssociatedhcpoptionsModel)[k]
  >
}
