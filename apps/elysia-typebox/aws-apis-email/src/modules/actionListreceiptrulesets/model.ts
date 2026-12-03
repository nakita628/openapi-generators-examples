import { t, type UnwrapSchema } from 'elysia'

export const ActionListreceiptrulesetsModel = {
  GET_ListReceiptRuleSetsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListReceiptRuleSets'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ListReceiptRuleSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListReceiptRuleSetsQuery: t.Object({
    Action: t.Literal('ListReceiptRuleSets'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ListReceiptRuleSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListreceiptrulesetsModel = {
  [k in keyof typeof ActionListreceiptrulesetsModel]: UnwrapSchema<
    (typeof ActionListreceiptrulesetsModel)[k]
  >
}
