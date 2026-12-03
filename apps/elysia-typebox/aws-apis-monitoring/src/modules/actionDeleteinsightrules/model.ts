import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteinsightrulesModel = {
  GET_DeleteInsightRulesQuery: t.Object({
    RuleNames: t.Array(t.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 128 })),
    Action: t.Literal('DeleteInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_DeleteInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteInsightRulesQuery: t.Object({
    Action: t.Literal('DeleteInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_DeleteInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteinsightrulesModel = {
  [k in keyof typeof ActionDeleteinsightrulesModel]: UnwrapSchema<
    (typeof ActionDeleteinsightrulesModel)[k]
  >
}
