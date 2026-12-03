import { t, type UnwrapSchema } from 'elysia'

export const ActionRemoverolefrominstanceprofileModel = {
  GET_RemoveRoleFromInstanceProfileQuery: t.Object({
    InstanceProfileName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Action: t.Literal('RemoveRoleFromInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_RemoveRoleFromInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveRoleFromInstanceProfileQuery: t.Object({
    Action: t.Literal('RemoveRoleFromInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_RemoveRoleFromInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemoverolefrominstanceprofileModel = {
  [k in keyof typeof ActionRemoverolefrominstanceprofileModel]: UnwrapSchema<
    (typeof ActionRemoverolefrominstanceprofileModel)[k]
  >
}
