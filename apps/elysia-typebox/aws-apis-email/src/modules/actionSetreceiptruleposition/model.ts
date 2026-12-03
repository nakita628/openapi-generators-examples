import { t, type UnwrapSchema } from 'elysia'

export const ActionSetreceiptrulepositionModel = {
  GET_SetReceiptRulePositionQuery: t.Object({
    RuleSetName: t.String(),
    RuleName: t.String(),
    After: t.Optional(t.String()),
    Action: t.Literal('SetReceiptRulePosition'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SetReceiptRulePositionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetReceiptRulePositionQuery: t.Object({
    Action: t.Literal('SetReceiptRulePosition'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SetReceiptRulePositionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetreceiptrulepositionModel = {
  [k in keyof typeof ActionSetreceiptrulepositionModel]: UnwrapSchema<
    (typeof ActionSetreceiptrulepositionModel)[k]
  >
}
