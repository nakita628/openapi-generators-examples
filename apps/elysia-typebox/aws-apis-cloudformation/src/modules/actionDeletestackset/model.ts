import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletestacksetModel = {
  GET_DeleteStackSetQuery: t.Object({
    StackSetName: t.String(),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('DeleteStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DeleteStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteStackSetQuery: t.Object({
    Action: t.Literal('DeleteStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DeleteStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletestacksetModel = {
  [k in keyof typeof ActionDeletestacksetModel]: UnwrapSchema<(typeof ActionDeletestacksetModel)[k]>
}
