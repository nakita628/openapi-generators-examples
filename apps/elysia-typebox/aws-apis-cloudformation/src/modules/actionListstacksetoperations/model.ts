import { t, type UnwrapSchema } from 'elysia'

export const ActionListstacksetoperationsModel = {
  GET_ListStackSetOperationsQuery: t.Object({
    StackSetName: t.String(),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('ListStackSetOperations'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListStackSetOperationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListStackSetOperationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListStackSetOperations'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListStackSetOperationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListstacksetoperationsModel = {
  [k in keyof typeof ActionListstacksetoperationsModel]: UnwrapSchema<
    (typeof ActionListstacksetoperationsModel)[k]
  >
}
