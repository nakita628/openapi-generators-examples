import { t, type UnwrapSchema } from 'elysia'

export const ActionSetdesiredcapacityModel = {
  GET_SetDesiredCapacityQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    DesiredCapacity: t.Integer({ maximum: 9007199254740991 }),
    HonorCooldown: t.Optional(t.Boolean()),
    Action: t.Literal('SetDesiredCapacity'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_SetDesiredCapacityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetDesiredCapacityQuery: t.Object({
    Action: t.Literal('SetDesiredCapacity'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_SetDesiredCapacityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetdesiredcapacityModel = {
  [k in keyof typeof ActionSetdesiredcapacityModel]: UnwrapSchema<
    (typeof ActionSetdesiredcapacityModel)[k]
  >
}
