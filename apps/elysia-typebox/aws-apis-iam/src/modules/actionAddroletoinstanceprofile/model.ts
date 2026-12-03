import { t, type UnwrapSchema } from 'elysia'

export const ActionAddroletoinstanceprofileModel = {
  GET_AddRoleToInstanceProfileQuery: t.Object({
    InstanceProfileName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    Action: t.Literal('AddRoleToInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_AddRoleToInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AddRoleToInstanceProfileQuery: t.Object({
    Action: t.Literal('AddRoleToInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_AddRoleToInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAddroletoinstanceprofileModel = {
  [k in keyof typeof ActionAddroletoinstanceprofileModel]: UnwrapSchema<
    (typeof ActionAddroletoinstanceprofileModel)[k]
  >
}
