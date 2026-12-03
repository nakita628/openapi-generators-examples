import { t, type UnwrapSchema } from 'elysia'

export const ActionSetactivereceiptrulesetModel = {
  GET_SetActiveReceiptRuleSetQuery: t.Object({
    RuleSetName: t.Optional(t.String()),
    Action: t.Literal('SetActiveReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SetActiveReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetActiveReceiptRuleSetQuery: t.Object({
    Action: t.Literal('SetActiveReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SetActiveReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetactivereceiptrulesetModel = {
  [k in keyof typeof ActionSetactivereceiptrulesetModel]: UnwrapSchema<
    (typeof ActionSetactivereceiptrulesetModel)[k]
  >
}
