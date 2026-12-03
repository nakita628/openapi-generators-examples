import { t, type UnwrapSchema } from 'elysia'

export const ActionListreceiptfiltersModel = {
  GET_ListReceiptFiltersQuery: t.Object({
    Action: t.Literal('ListReceiptFilters'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ListReceiptFiltersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListReceiptFiltersQuery: t.Object({
    Action: t.Literal('ListReceiptFilters'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ListReceiptFiltersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListreceiptfiltersModel = {
  [k in keyof typeof ActionListreceiptfiltersModel]: UnwrapSchema<
    (typeof ActionListreceiptfiltersModel)[k]
  >
}
