import { t, type UnwrapSchema } from 'elysia'

export const ActionGetrolepolicyModel = {
  GET_GetRolePolicyQuery: t.Object({
    RoleName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    PolicyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('GetRolePolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetRolePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetRolePolicyQuery: t.Object({
    Action: t.Literal('GetRolePolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetRolePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetrolepolicyModel = {
  [k in keyof typeof ActionGetrolepolicyModel]: UnwrapSchema<(typeof ActionGetrolepolicyModel)[k]>
}
