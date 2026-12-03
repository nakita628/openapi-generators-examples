import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletegrouppolicyModel = {
  GET_DeleteGroupPolicyQuery: t.Object({
    GroupName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    PolicyName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Action: t.Literal('DeleteGroupPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteGroupPolicyQuery: t.Object({
    Action: t.Literal('DeleteGroupPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletegrouppolicyModel = {
  [k in keyof typeof ActionDeletegrouppolicyModel]: UnwrapSchema<
    (typeof ActionDeletegrouppolicyModel)[k]
  >
}
