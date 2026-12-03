import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelmessagemovetaskModel = {
  GET_CancelMessageMoveTaskQuery: t.Object({
    TaskHandle: t.String(),
    Action: t.Literal('CancelMessageMoveTask'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_CancelMessageMoveTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelMessageMoveTaskQuery: t.Object({
    Action: t.Literal('CancelMessageMoveTask'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_CancelMessageMoveTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelmessagemovetaskModel = {
  [k in keyof typeof ActionCancelmessagemovetaskModel]: UnwrapSchema<
    (typeof ActionCancelmessagemovetaskModel)[k]
  >
}
