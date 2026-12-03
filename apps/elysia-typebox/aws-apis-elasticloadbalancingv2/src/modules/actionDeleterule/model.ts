import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteruleModel = {
  GET_DeleteRuleQuery: t.Object({
    RuleArn: t.String(),
    Action: t.Literal('DeleteRule'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DeleteRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteRuleQuery: t.Object({
    Action: t.Literal('DeleteRule'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DeleteRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteruleModel = {
  [k in keyof typeof ActionDeleteruleModel]: UnwrapSchema<(typeof ActionDeleteruleModel)[k]>
}
