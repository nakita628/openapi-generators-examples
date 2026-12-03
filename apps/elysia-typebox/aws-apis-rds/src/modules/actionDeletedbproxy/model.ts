import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbproxyModel = {
  GET_DeleteDBProxyQuery: t.Object({
    DBProxyName: t.String(),
    Action: t.Literal('DeleteDBProxy'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBProxyQuery: t.Object({
    Action: t.Literal('DeleteDBProxy'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbproxyModel = {
  [k in keyof typeof ActionDeletedbproxyModel]: UnwrapSchema<(typeof ActionDeletedbproxyModel)[k]>
}
