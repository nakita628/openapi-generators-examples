import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  FilterSchema,
  IntegerSchema,
  OccurrenceDayRequestSetSchema,
  StringSchema,
} from '../../components/schemas'

export const ActionDescribescheduledinstanceavailabilityModel = {
  GET_DescribeScheduledInstanceAvailabilityQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    FirstSlotStartTimeRange: t.ObjectString(
      {
        EarliestTime: t.Intersect([DateTimeSchema, t.Unknown()]),
        LatestTime: t.Intersect([DateTimeSchema, t.Unknown()]),
      },
      {
        description:
          'Describes the time period for a Scheduled Instance to start its first schedule. The time period must span less than one day.',
      },
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 300 })),
    MaxSlotDurationInHours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MinSlotDurationInHours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Recurrence: t.ObjectString(
      {
        Frequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Interval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        OccurrenceDays: t.Optional(t.Intersect([OccurrenceDayRequestSetSchema, t.Unknown()])),
        OccurrenceRelativeToEnd: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        OccurrenceUnit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'Describes the recurring schedule for a Scheduled Instance.' },
    ),
    Action: t.Literal('DescribeScheduledInstanceAvailability'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeScheduledInstanceAvailabilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeScheduledInstanceAvailabilityQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeScheduledInstanceAvailability'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeScheduledInstanceAvailabilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribescheduledinstanceavailabilityModel = {
  [k in keyof typeof ActionDescribescheduledinstanceavailabilityModel]: UnwrapSchema<
    (typeof ActionDescribescheduledinstanceavailabilityModel)[k]
  >
}
