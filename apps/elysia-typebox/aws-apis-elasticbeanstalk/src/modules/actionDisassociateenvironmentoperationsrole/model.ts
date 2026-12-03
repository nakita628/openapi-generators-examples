import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociateenvironmentoperationsroleModel = {
  GET_DisassociateEnvironmentOperationsRoleQuery: t.Object({
    EnvironmentName: t.String({ minLength: 4, maxLength: 40 }),
    Action: t.Literal('DisassociateEnvironmentOperationsRole'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DisassociateEnvironmentOperationsRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateEnvironmentOperationsRoleQuery: t.Object({
    Action: t.Literal('DisassociateEnvironmentOperationsRole'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DisassociateEnvironmentOperationsRoleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociateenvironmentoperationsroleModel = {
  [k in keyof typeof ActionDisassociateenvironmentoperationsroleModel]: UnwrapSchema<
    (typeof ActionDisassociateenvironmentoperationsroleModel)[k]
  >
}
