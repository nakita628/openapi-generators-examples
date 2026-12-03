import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatereceiptrulesetModel = {
  GET_CreateReceiptRuleSetQuery: t.Object({
    RuleSetName: t.String(),
    Action: t.Literal('CreateReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateReceiptRuleSetQuery: t.Object({
    Action: t.Literal('CreateReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatereceiptrulesetModel = {
  [k in keyof typeof ActionCreatereceiptrulesetModel]: UnwrapSchema<
    (typeof ActionCreatereceiptrulesetModel)[k]
  >
}
