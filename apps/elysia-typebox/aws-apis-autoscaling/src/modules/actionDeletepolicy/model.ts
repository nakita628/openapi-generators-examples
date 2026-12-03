import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletepolicyModel = {
  GET_DeletePolicyQuery: t.Object({
    AutoScalingGroupName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    PolicyName: t.String({ minLength: 1, maxLength: 1600 }),
    Action: t.Literal('DeletePolicy'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DeletePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeletePolicyQuery: t.Object({
    Action: t.Literal('DeletePolicy'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DeletePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletepolicyModel = {
  [k in keyof typeof ActionDeletepolicyModel]: UnwrapSchema<(typeof ActionDeletepolicyModel)[k]>
}
