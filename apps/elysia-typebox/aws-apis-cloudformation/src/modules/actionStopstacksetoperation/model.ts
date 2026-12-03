import { t, type UnwrapSchema } from 'elysia'

export const ActionStopstacksetoperationModel = {
  GET_StopStackSetOperationQuery: t.Object({
    StackSetName: t.String(),
    OperationId: t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('StopStackSetOperation'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_StopStackSetOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StopStackSetOperationQuery: t.Object({
    Action: t.Literal('StopStackSetOperation'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_StopStackSetOperationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStopstacksetoperationModel = {
  [k in keyof typeof ActionStopstacksetoperationModel]: UnwrapSchema<
    (typeof ActionStopstacksetoperationModel)[k]
  >
}
