import { t, type UnwrapSchema } from 'elysia'

export const ActionGetstackpolicyModel = {
  GET_GetStackPolicyQuery: t.Object({
    StackName: t.String(),
    Action: t.Literal('GetStackPolicy'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_GetStackPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetStackPolicyQuery: t.Object({
    Action: t.Literal('GetStackPolicy'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_GetStackPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetstackpolicyModel = {
  [k in keyof typeof ActionGetstackpolicyModel]: UnwrapSchema<(typeof ActionGetstackpolicyModel)[k]>
}
