import { t, type UnwrapSchema } from 'elysia'
import { ScheduledActionFilterSchema } from '../../components/schemas'

export const ActionDescribescheduledactionsModel = {
  GET_DescribeScheduledActionsQuery: t.Object({
    ScheduledActionName: t.Optional(t.String({ maxLength: 2147483647 })),
    TargetActionType: t.Optional(
      t.UnionEnum(['ResizeCluster', 'PauseCluster', 'ResumeCluster'], { default: undefined }),
    ),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    Active: t.Optional(t.Boolean()),
    Filters: t.Optional(t.Array(t.Intersect([ScheduledActionFilterSchema, t.Unknown()]))),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeScheduledActions'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeScheduledActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeScheduledActionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeScheduledActions'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeScheduledActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribescheduledactionsModel = {
  [k in keyof typeof ActionDescribescheduledactionsModel]: UnwrapSchema<
    (typeof ActionDescribescheduledactionsModel)[k]
  >
}
