import { t, type UnwrapSchema } from 'elysia'

export const ActionAddusertogroupModel = {
  GET_AddUserToGroupQuery: t.Object({
    GroupName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('AddUserToGroup'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_AddUserToGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AddUserToGroupQuery: t.Object({
    Action: t.Literal('AddUserToGroup'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_AddUserToGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAddusertogroupModel = {
  [k in keyof typeof ActionAddusertogroupModel]: UnwrapSchema<(typeof ActionAddusertogroupModel)[k]>
}
