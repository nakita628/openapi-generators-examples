import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribereceiptrulesetModel = {
  GET_DescribeReceiptRuleSetQuery: t.Object({
    RuleSetName: t.String(),
    Action: t.Literal('DescribeReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReceiptRuleSetQuery: t.Object({
    Action: t.Literal('DescribeReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereceiptrulesetModel = {
  [k in keyof typeof ActionDescribereceiptrulesetModel]: UnwrapSchema<
    (typeof ActionDescribereceiptrulesetModel)[k]
  >
}
