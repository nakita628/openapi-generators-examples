import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletegroupModel = {
  GET_DeleteGroupQuery: t.Object({
    GroupName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('DeleteGroup'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteGroupQuery: t.Object({
    Action: t.Literal('DeleteGroup'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletegroupModel = {
  [k in keyof typeof ActionDeletegroupModel]: UnwrapSchema<(typeof ActionDeletegroupModel)[k]>
}
