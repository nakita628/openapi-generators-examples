import { t, type UnwrapSchema } from 'elysia'

export const ActionSuspendprocessesModel = {
  GET_SuspendProcessesQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    ScalingProcesses: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }))),
    Action: t.Literal('SuspendProcesses'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_SuspendProcessesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SuspendProcessesQuery: t.Object({
    Action: t.Literal('SuspendProcesses'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_SuspendProcessesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSuspendprocessesModel = {
  [k in keyof typeof ActionSuspendprocessesModel]: UnwrapSchema<
    (typeof ActionSuspendprocessesModel)[k]
  >
}
