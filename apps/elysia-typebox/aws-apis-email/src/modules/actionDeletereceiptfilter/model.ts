import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletereceiptfilterModel = {
  GET_DeleteReceiptFilterQuery: t.Object({
    FilterName: t.String(),
    Action: t.Literal('DeleteReceiptFilter'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteReceiptFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteReceiptFilterQuery: t.Object({
    Action: t.Literal('DeleteReceiptFilter'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteReceiptFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletereceiptfilterModel = {
  [k in keyof typeof ActionDeletereceiptfilterModel]: UnwrapSchema<
    (typeof ActionDeletereceiptfilterModel)[k]
  >
}
