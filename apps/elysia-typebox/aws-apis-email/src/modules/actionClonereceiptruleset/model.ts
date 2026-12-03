import { t, type UnwrapSchema } from 'elysia'

export const ActionClonereceiptrulesetModel = {
  GET_CloneReceiptRuleSetQuery: t.Object({
    RuleSetName: t.String(),
    OriginalRuleSetName: t.String(),
    Action: t.Literal('CloneReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CloneReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CloneReceiptRuleSetQuery: t.Object({
    Action: t.Literal('CloneReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CloneReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionClonereceiptrulesetModel = {
  [k in keyof typeof ActionClonereceiptrulesetModel]: UnwrapSchema<
    (typeof ActionClonereceiptrulesetModel)[k]
  >
}
