import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatesnapshotscheduleModel = {
  GET_CreateSnapshotScheduleQuery: t.Object({
    ScheduleDefinitions: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    ScheduleIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    ScheduleDescription: t.Optional(t.String({ maxLength: 2147483647 })),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    NextInvocations: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('CreateSnapshotSchedule'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateSnapshotScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSnapshotScheduleQuery: t.Object({
    Action: t.Literal('CreateSnapshotSchedule'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateSnapshotScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesnapshotscheduleModel = {
  [k in keyof typeof ActionCreatesnapshotscheduleModel]: UnwrapSchema<
    (typeof ActionCreatesnapshotscheduleModel)[k]
  >
}
