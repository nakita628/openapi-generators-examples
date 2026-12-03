import { t, type UnwrapSchema } from 'elysia'

export const ActionRecordlifecycleactionheartbeatModel = {
  GET_RecordLifecycleActionHeartbeatQuery: t.Object({
    LifecycleHookName: t.String({ pattern: '[A-Za-z0-9\\-_\\/]+', minLength: 1, maxLength: 255 }),
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 1600 }),
    LifecycleActionToken: t.Optional(t.String({ minLength: 36, maxLength: 36 })),
    InstanceId: t.Optional(t.String({ minLength: 1, maxLength: 19 })),
    Action: t.Literal('RecordLifecycleActionHeartbeat'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_RecordLifecycleActionHeartbeatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RecordLifecycleActionHeartbeatQuery: t.Object({
    Action: t.Literal('RecordLifecycleActionHeartbeat'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_RecordLifecycleActionHeartbeatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRecordlifecycleactionheartbeatModel = {
  [k in keyof typeof ActionRecordlifecycleactionheartbeatModel]: UnwrapSchema<
    (typeof ActionRecordlifecycleactionheartbeatModel)[k]
  >
}
