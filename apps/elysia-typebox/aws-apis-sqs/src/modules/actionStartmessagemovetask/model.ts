import { t, type UnwrapSchema } from 'elysia'

export const ActionStartmessagemovetaskModel = {
  GET_StartMessageMoveTaskQuery: t.Object({
    SourceArn: t.String(),
    DestinationArn: t.Optional(t.String()),
    MaxNumberOfMessagesPerSecond: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('StartMessageMoveTask'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_StartMessageMoveTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartMessageMoveTaskQuery: t.Object({
    Action: t.Literal('StartMessageMoveTask'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_StartMessageMoveTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartmessagemovetaskModel = {
  [k in keyof typeof ActionStartmessagemovetaskModel]: UnwrapSchema<
    (typeof ActionStartmessagemovetaskModel)[k]
  >
}
