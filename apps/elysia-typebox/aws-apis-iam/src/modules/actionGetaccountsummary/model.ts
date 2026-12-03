import { t, type UnwrapSchema } from 'elysia'

export const ActionGetaccountsummaryModel = {
  GET_GetAccountSummaryQuery: t.Object({
    Action: t.Literal('GetAccountSummary'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetAccountSummaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetAccountSummaryQuery: t.Object({
    Action: t.Literal('GetAccountSummary'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetAccountSummaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetaccountsummaryModel = {
  [k in keyof typeof ActionGetaccountsummaryModel]: UnwrapSchema<
    (typeof ActionGetaccountsummaryModel)[k]
  >
}
