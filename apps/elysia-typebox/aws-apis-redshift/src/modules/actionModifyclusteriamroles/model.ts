import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyclusteriamrolesModel = {
  GET_ModifyClusterIamRolesQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    AddIamRoles: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    RemoveIamRoles: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    DefaultIamRoleArn: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('ModifyClusterIamRoles'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyClusterIamRolesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClusterIamRolesQuery: t.Object({
    Action: t.Literal('ModifyClusterIamRoles'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyClusterIamRolesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclusteriamrolesModel = {
  [k in keyof typeof ActionModifyclusteriamrolesModel]: UnwrapSchema<
    (typeof ActionModifyclusteriamrolesModel)[k]
  >
}
