import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeactivereceiptrulesetModel = {
  GET_DescribeActiveReceiptRuleSetQuery: t.Object({
    Action: t.Literal('DescribeActiveReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeActiveReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeActiveReceiptRuleSetQuery: t.Object({
    Action: t.Literal('DescribeActiveReceiptRuleSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeActiveReceiptRuleSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeactivereceiptrulesetModel = {
  [k in keyof typeof ActionDescribeactivereceiptrulesetModel]: UnwrapSchema<
    (typeof ActionDescribeactivereceiptrulesetModel)[k]
  >
}
