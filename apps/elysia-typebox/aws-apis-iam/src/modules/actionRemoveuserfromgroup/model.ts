import { t, type UnwrapSchema } from 'elysia'

export const ActionRemoveuserfromgroupModel = {
  GET_RemoveUserFromGroupQuery: t.Object({
    GroupName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('RemoveUserFromGroup'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_RemoveUserFromGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveUserFromGroupQuery: t.Object({
    Action: t.Literal('RemoveUserFromGroup'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_RemoveUserFromGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemoveuserfromgroupModel = {
  [k in keyof typeof ActionRemoveuserfromgroupModel]: UnwrapSchema<
    (typeof ActionRemoveuserfromgroupModel)[k]
  >
}
