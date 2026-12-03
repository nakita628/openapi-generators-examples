import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  DateTimeSchema,
  FilterSchema,
  IntegerSchema,
  OccurrenceDayRequestSetSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDescribeScheduledInstanceAvailabilityRouter = t.router({
  getActionDescribeScheduledInstanceAvailability: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        FirstSlotStartTimeRange: type({
          EarliestTime: type(DateTimeSchema).and(
            type('unknown').describe(
              'The earliest date and time, in UTC, for the Scheduled Instance to start.',
            ),
          ),
          LatestTime: type(DateTimeSchema).and(
            type('unknown').describe(
              'The latest date and time, in UTC, for the Scheduled Instance to start. This value must be later than or equal to the earliest date and at most three months in the future.',
            ),
          ),
        }).describe(
          'Describes the time period for a Scheduled Instance to start its first schedule. The time period must span less than one day.',
        ),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 300',
        'MaxSlotDurationInHours?': 'number.integer',
        'MinSlotDurationInHours?': 'number.integer',
        'NextToken?': 'string',
        Recurrence: type({
          'Frequency?': type(StringSchema).and(
            type('unknown').describe(
              'The frequency (<code>Daily</code>, <code>Weekly</code>, or <code>Monthly</code>).',
            ),
          ),
          'Interval?': type(IntegerSchema).and(
            type('unknown').describe(
              'The interval quantity. The interval unit depends on the value of <code>Frequency</code>. For example, every 2 weeks or every 2 months.',
            ),
          ),
          'OccurrenceDays?': type(OccurrenceDayRequestSetSchema).and(
            type('unknown').describe(
              "The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly schedule, this is one or more days of the week (1-7, where 1 is Sunday). You can't specify this value with a daily schedule. If the occurrence is relative to the end of the month, you can specify only a single day.",
            ),
          ),
          'OccurrenceRelativeToEnd?': type(BooleanSchema).and(
            type('unknown').describe(
              "Indicates whether the occurrence is relative to the end of the specified week or month. You can't specify this value with a daily schedule.",
            ),
          ),
          'OccurrenceUnit?': type(StringSchema).and(
            type('unknown').describe(
              "The unit for <code>OccurrenceDays</code> (<code>DayOfWeek</code> or <code>DayOfMonth</code>). This value is required for a monthly schedule. You can't specify <code>DayOfWeek</code> with a weekly schedule. You can't specify this value with a daily schedule.",
            ),
          ),
        }).describe('Describes the recurring schedule for a Scheduled Instance.'),
        Action: "'DescribeScheduledInstanceAvailability'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScheduledInstanceAvailability: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeScheduledInstanceAvailability'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
