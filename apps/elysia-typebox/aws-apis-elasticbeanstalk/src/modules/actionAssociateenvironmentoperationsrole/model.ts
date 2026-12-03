import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociateenvironmentoperationsroleModel = {
  GET_AssociateEnvironmentOperationsRoleQuery: t.Object({
    EnvironmentName: t.String({ minLength: 4, maxLength: 40 }),
    OperationsRole: t.String({ minLength: 1, maxLength: 256 }),
    Action: t.Literal('AssociateEnvironmentOperationsRole'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_AssociateEnvironmentOperationsRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateEnvironmentOperationsRoleQuery: t.Object({
    Action: t.Literal('AssociateEnvironmentOperationsRole'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_AssociateEnvironmentOperationsRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociateenvironmentoperationsroleModel = {
  [k in keyof typeof ActionAssociateenvironmentoperationsroleModel]: UnwrapSchema<
    (typeof ActionAssociateenvironmentoperationsroleModel)[k]
  >
}
