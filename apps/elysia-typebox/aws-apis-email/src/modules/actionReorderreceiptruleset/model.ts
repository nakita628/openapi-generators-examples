import { t, type UnwrapSchema } from 'elysia'

export const ActionReorderreceiptrulesetModel = {
  GET_ReorderReceiptRuleSetQuery: t.Object({
    RuleSetName: t.String(),
    RuleNames: t.Array(t.String()),
    Action: t.Literal('ReorderReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ReorderReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReorderReceiptRuleSetQuery: t.Object({
    Action: t.Literal('ReorderReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ReorderReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReorderreceiptrulesetModel = {
  [k in keyof typeof ActionReorderreceiptrulesetModel]: UnwrapSchema<
    (typeof ActionReorderreceiptrulesetModel)[k]
  >
}
