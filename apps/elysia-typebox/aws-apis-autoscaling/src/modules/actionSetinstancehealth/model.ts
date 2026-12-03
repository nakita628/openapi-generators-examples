import { t, type UnwrapSchema } from 'elysia'

export const ActionSetinstancehealthModel = {
  GET_SetInstanceHealthQuery: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 19 }),
    HealthStatus: t.String({ minLength: 1, maxLength: 32 }),
    ShouldRespectGracePeriod: t.Optional(t.Boolean()),
    Action: t.Literal('SetInstanceHealth'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_SetInstanceHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetInstanceHealthQuery: t.Object({
    Action: t.Literal('SetInstanceHealth'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_SetInstanceHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetinstancehealthModel = {
  [k in keyof typeof ActionSetinstancehealthModel]: UnwrapSchema<
    (typeof ActionSetinstancehealthModel)[k]
  >
}
