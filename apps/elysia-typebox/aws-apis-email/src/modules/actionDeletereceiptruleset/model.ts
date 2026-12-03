import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletereceiptrulesetModel = {
  GET_DeleteReceiptRuleSetQuery: t.Object({
    RuleSetName: t.String(),
    Action: t.Literal('DeleteReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteReceiptRuleSetQuery: t.Object({
    Action: t.Literal('DeleteReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletereceiptrulesetModel = {
  [k in keyof typeof ActionDeletereceiptrulesetModel]: UnwrapSchema<
    (typeof ActionDeletereceiptrulesetModel)[k]
  >
}
