import { t, type UnwrapSchema } from 'elysia'

export const ActionGetgrouppolicyModel = {
  GET_GetGroupPolicyQuery: t.Object({
    GroupName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    PolicyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('GetGroupPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetGroupPolicyQuery: t.Object({
    Action: t.Literal('GetGroupPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetgrouppolicyModel = {
  [k in keyof typeof ActionGetgrouppolicyModel]: UnwrapSchema<(typeof ActionGetgrouppolicyModel)[k]>
}
