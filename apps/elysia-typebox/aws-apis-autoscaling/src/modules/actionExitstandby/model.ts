import { t, type UnwrapSchema } from 'elysia'

export const ActionExitstandbyModel = {
  GET_ExitStandbyQuery: t.Object({
    InstanceIds: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 19 }))),
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('ExitStandby'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_ExitStandbyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ExitStandbyQuery: t.Object({
    Action: t.Literal('ExitStandby'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_ExitStandbyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionExitstandbyModel = {
  [k in keyof typeof ActionExitstandbyModel]: UnwrapSchema<(typeof ActionExitstandbyModel)[k]>
}
