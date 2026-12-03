import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesnapshotscheduleModel = {
  GET_DeleteSnapshotScheduleQuery: t.Object({
    ScheduleIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeleteSnapshotSchedule'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteSnapshotScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSnapshotScheduleQuery: t.Object({
    Action: t.Literal('DeleteSnapshotSchedule'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteSnapshotScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesnapshotscheduleModel = {
  [k in keyof typeof ActionDeletesnapshotscheduleModel]: UnwrapSchema<
    (typeof ActionDeletesnapshotscheduleModel)[k]
  >
}
