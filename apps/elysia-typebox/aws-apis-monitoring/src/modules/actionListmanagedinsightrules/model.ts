import { t, type UnwrapSchema } from 'elysia'

export const ActionListmanagedinsightrulesModel = {
  GET_ListManagedInsightRulesQuery: t.Object({
    ResourceARN: t.String({ minLength: 1, maxLength: 1024 }),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    Action: t.Literal('ListManagedInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_ListManagedInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListManagedInsightRulesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListManagedInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_ListManagedInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListmanagedinsightrulesModel = {
  [k in keyof typeof ActionListmanagedinsightrulesModel]: UnwrapSchema<
    (typeof ActionListmanagedinsightrulesModel)[k]
  >
}
