import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletereceiptruleModel = {
  GET_DeleteReceiptRuleQuery: t.Object({
    RuleSetName: t.String(),
    RuleName: t.String(),
    Action: t.Literal('DeleteReceiptRule'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteReceiptRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteReceiptRuleQuery: t.Object({
    Action: t.Literal('DeleteReceiptRule'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteReceiptRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletereceiptruleModel = {
  [k in keyof typeof ActionDeletereceiptruleModel]: UnwrapSchema<
    (typeof ActionDeletereceiptruleModel)[k]
  >
}
