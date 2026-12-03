import { t, type UnwrapSchema } from 'elysia'
import { DateTimeSchema, FilterSchema } from '../../components/schemas'

export const ActionDescribescheduledinstancesModel = {
  GET_DescribeScheduledInstancesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    ScheduledInstanceId: t.Optional(t.Array(t.String())),
    SlotStartTimeRange: t.Optional(
      t.ObjectString(
        {
          EarliestTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
          LatestTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
        },
        {
          description:
            'Describes the time period for a Scheduled Instance to start its first schedule.',
        },
      ),
    ),
    Action: t.Literal('DescribeScheduledInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeScheduledInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeScheduledInstancesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeScheduledInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeScheduledInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribescheduledinstancesModel = {
  [k in keyof typeof ActionDescribescheduledinstancesModel]: UnwrapSchema<
    (typeof ActionDescribescheduledinstancesModel)[k]
  >
}
