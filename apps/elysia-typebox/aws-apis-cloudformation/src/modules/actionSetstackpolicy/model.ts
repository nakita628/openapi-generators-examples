import { t, type UnwrapSchema } from 'elysia'

export const ActionSetstackpolicyModel = {
  GET_SetStackPolicyQuery: t.Object({
    StackName: t.String(),
    StackPolicyBody: t.Optional(t.String({ minLength: 1, maxLength: 16384 })),
    StackPolicyURL: t.Optional(t.String({ minLength: 1, maxLength: 1350 })),
    Action: t.Literal('SetStackPolicy'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_SetStackPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetStackPolicyQuery: t.Object({
    Action: t.Literal('SetStackPolicy'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_SetStackPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetstackpolicyModel = {
  [k in keyof typeof ActionSetstackpolicyModel]: UnwrapSchema<(typeof ActionSetstackpolicyModel)[k]>
}
