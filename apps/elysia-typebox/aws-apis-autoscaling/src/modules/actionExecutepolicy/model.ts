import { t, type UnwrapSchema } from 'elysia'

export const ActionExecutepolicyModel = {
  GET_ExecutePolicyQuery: t.Object({
    AutoScalingGroupName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    PolicyName: t.String({ minLength: 1, maxLength: 1600 }),
    HonorCooldown: t.Optional(t.Boolean()),
    MetricValue: t.Optional(t.Number({ format: 'double' })),
    BreachThreshold: t.Optional(t.Number({ format: 'double' })),
    Action: t.Literal('ExecutePolicy'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_ExecutePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ExecutePolicyQuery: t.Object({
    Action: t.Literal('ExecutePolicy'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_ExecutePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionExecutepolicyModel = {
  [k in keyof typeof ActionExecutepolicyModel]: UnwrapSchema<(typeof ActionExecutepolicyModel)[k]>
}
