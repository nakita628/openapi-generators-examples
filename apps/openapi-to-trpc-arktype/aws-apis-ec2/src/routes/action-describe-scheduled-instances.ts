import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DateTimeSchema, FilterSchema, ScheduledInstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScheduledInstancesRouter = t.router({
  getActionDescribeScheduledInstances: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        'ScheduledInstanceId?': type(type(ScheduledInstanceIdSchema).and('unknown')).array(),
        'SlotStartTimeRange?': type({
          'EarliestTime?': type(DateTimeSchema).and(
            type('unknown').describe(
              'The earliest date and time, in UTC, for the Scheduled Instance to start.',
            ),
          ),
          'LatestTime?': type(DateTimeSchema).and(
            type('unknown').describe(
              'The latest date and time, in UTC, for the Scheduled Instance to start.',
            ),
          ),
        }).describe(
          'Describes the time period for a Scheduled Instance to start its first schedule.',
        ),
        Action: "'DescribeScheduledInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScheduledInstances: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeScheduledInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
