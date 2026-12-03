import { t, type UnwrapSchema } from 'elysia'

export const ActionSetidentityfeedbackforwardingenabledModel = {
  GET_SetIdentityFeedbackForwardingEnabledQuery: t.Object({
    Identity: t.String(),
    ForwardingEnabled: t.Boolean(),
    Action: t.Literal('SetIdentityFeedbackForwardingEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SetIdentityFeedbackForwardingEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetIdentityFeedbackForwardingEnabledQuery: t.Object({
    Action: t.Literal('SetIdentityFeedbackForwardingEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SetIdentityFeedbackForwardingEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetidentityfeedbackforwardingenabledModel = {
  [k in keyof typeof ActionSetidentityfeedbackforwardingenabledModel]: UnwrapSchema<
    (typeof ActionSetidentityfeedbackforwardingenabledModel)[k]
  >
}
