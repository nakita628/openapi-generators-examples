import { t, type UnwrapSchema } from 'elysia'

export const ActionModifysnapshotscheduleModel = {
  GET_ModifySnapshotScheduleQuery: t.Object({
    ScheduleIdentifier: t.String({ maxLength: 2147483647 }),
    ScheduleDefinitions: t.Array(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('ModifySnapshotSchedule'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifySnapshotScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifySnapshotScheduleQuery: t.Object({
    Action: t.Literal('ModifySnapshotSchedule'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifySnapshotScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifysnapshotscheduleModel = {
  [k in keyof typeof ActionModifysnapshotscheduleModel]: UnwrapSchema<
    (typeof ActionModifysnapshotscheduleModel)[k]
  >
}
