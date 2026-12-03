import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedhcpoptionsModel = {
  GET_DeleteDhcpOptionsQuery: t.Object({
    DhcpOptionsId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteDhcpOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteDhcpOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDhcpOptionsQuery: t.Object({
    Action: t.Literal('DeleteDhcpOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteDhcpOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedhcpoptionsModel = {
  [k in keyof typeof ActionDeletedhcpoptionsModel]: UnwrapSchema<
    (typeof ActionDeletedhcpoptionsModel)[k]
  >
}
