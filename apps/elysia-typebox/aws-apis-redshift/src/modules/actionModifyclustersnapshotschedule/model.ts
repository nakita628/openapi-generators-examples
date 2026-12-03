import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyclustersnapshotscheduleModel = {
  GET_ModifyClusterSnapshotScheduleQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    ScheduleIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    DisassociateSchedule: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyClusterSnapshotSchedule'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyClusterSnapshotScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClusterSnapshotScheduleQuery: t.Object({
    Action: t.Literal('ModifyClusterSnapshotSchedule'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyClusterSnapshotScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclustersnapshotscheduleModel = {
  [k in keyof typeof ActionModifyclustersnapshotscheduleModel]: UnwrapSchema<
    (typeof ActionModifyclustersnapshotscheduleModel)[k]
  >
}
