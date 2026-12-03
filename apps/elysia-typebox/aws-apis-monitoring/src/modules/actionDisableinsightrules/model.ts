import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableinsightrulesModel = {
  GET_DisableInsightRulesQuery: t.Object({
    RuleNames: t.Array(t.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 128 })),
    Action: t.Literal('DisableInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_DisableInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableInsightRulesQuery: t.Object({
    Action: t.Literal('DisableInsightRules'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_DisableInsightRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableinsightrulesModel = {
  [k in keyof typeof ActionDisableinsightrulesModel]: UnwrapSchema<
    (typeof ActionDisableinsightrulesModel)[k]
  >
}
