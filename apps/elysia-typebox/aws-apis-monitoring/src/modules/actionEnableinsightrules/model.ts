import { t, type UnwrapSchema } from 'elysia'

export const ActionEnableinsightrulesModel = {
  GET_EnableInsightRulesQuery: t.Object({
    RuleNames: t.Array(t.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 128 })),
    Action: t.Literal('EnableInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_EnableInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableInsightRulesQuery: t.Object({
    Action: t.Literal('EnableInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_EnableInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnableinsightrulesModel = {
  [k in keyof typeof ActionEnableinsightrulesModel]: UnwrapSchema<
    (typeof ActionEnableinsightrulesModel)[k]
  >
}
