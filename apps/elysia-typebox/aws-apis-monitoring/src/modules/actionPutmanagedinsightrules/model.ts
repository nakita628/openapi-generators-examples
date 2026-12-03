import { t, type UnwrapSchema } from 'elysia'
import { ManagedRuleSchema } from '../../components/schemas'

export const ActionPutmanagedinsightrulesModel = {
  GET_PutManagedInsightRulesQuery: t.Object({
    ManagedRules: t.Array(ManagedRuleSchema),
    Action: t.Literal('PutManagedInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_PutManagedInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutManagedInsightRulesQuery: t.Object({
    Action: t.Literal('PutManagedInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_PutManagedInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutmanagedinsightrulesModel = {
  [k in keyof typeof ActionPutmanagedinsightrulesModel]: UnwrapSchema<
    (typeof ActionPutmanagedinsightrulesModel)[k]
  >
}
