import { t, type UnwrapSchema } from 'elysia'

export const ActionGetuserpolicyModel = {
  GET_GetUserPolicyQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    PolicyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('GetUserPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetUserPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetUserPolicyQuery: t.Object({
    Action: t.Literal('GetUserPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetUserPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetuserpolicyModel = {
  [k in keyof typeof ActionGetuserpolicyModel]: UnwrapSchema<(typeof ActionGetuserpolicyModel)[k]>
}
