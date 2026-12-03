import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionPutinsightruleModel = {
  GET_PutInsightRuleQuery: t.Object({
    RuleName: t.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 128 }),
    RuleState: t.Optional(t.String({ pattern: '[\\x20-\\x7E]+', minLength: 1, maxLength: 32 })),
    RuleDefinition: t.String({ pattern: '[\\x00-\\x7F]+', minLength: 1, maxLength: 8192 }),
    Tags: t.Optional(t.Array(TagSchema)),
    Action: t.Literal('PutInsightRule'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_PutInsightRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutInsightRuleQuery: t.Object({
    Action: t.Literal('PutInsightRule'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_PutInsightRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutinsightruleModel = {
  [k in keyof typeof ActionPutinsightruleModel]: UnwrapSchema<(typeof ActionPutinsightruleModel)[k]>
}
