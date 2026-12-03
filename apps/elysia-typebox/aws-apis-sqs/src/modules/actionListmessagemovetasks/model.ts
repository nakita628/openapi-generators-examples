import { t, type UnwrapSchema } from 'elysia'

export const ActionListmessagemovetasksModel = {
  GET_ListMessageMoveTasksQuery: t.Object({
    SourceArn: t.String(),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ListMessageMoveTasks'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_ListMessageMoveTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListMessageMoveTasksQuery: t.Object({
    Action: t.Literal('ListMessageMoveTasks'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_ListMessageMoveTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListmessagemovetasksModel = {
  [k in keyof typeof ActionListmessagemovetasksModel]: UnwrapSchema<
    (typeof ActionListmessagemovetasksModel)[k]
  >
}
