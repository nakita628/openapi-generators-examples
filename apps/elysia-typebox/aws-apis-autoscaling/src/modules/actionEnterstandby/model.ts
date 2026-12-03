import { t, type UnwrapSchema } from 'elysia'

export const ActionEnterstandbyModel = {
  GET_EnterStandbyQuery: t.Object({
    InstanceIds: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 19 }))),
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    ShouldDecrementDesiredCapacity: t.Boolean(),
    Action: t.Literal('EnterStandby'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_EnterStandbyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnterStandbyQuery: t.Object({
    Action: t.Literal('EnterStandby'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_EnterStandbyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnterstandbyModel = {
  [k in keyof typeof ActionEnterstandbyModel]: UnwrapSchema<(typeof ActionEnterstandbyModel)[k]>
}
