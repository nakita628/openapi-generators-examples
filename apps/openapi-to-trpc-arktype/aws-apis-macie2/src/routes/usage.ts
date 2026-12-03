import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetUsageStatisticsResponseSchema,
  GetUsageTotalsResponseSchema,
  OrderBySchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
} from '../components'

const t = initTRPC.create()

export const usageRouter = t.router({
  postUsageStatistics: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filterBy?': type(UsageStatisticsFilterSchema)
          .array()
          .describe(
            'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
          ),
        'sortBy?': type({
          'key?': type(UsageStatisticsSortKeySchema).and(
            type('unknown').describe('The field to sort the results by.'),
          ),
          'orderBy?': type(OrderBySchema).and(
            type('unknown').describe(
              'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
            ),
          ),
        }).describe(
          'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
        ),
        'timeRange?': type("'MONTH_TO_DATE' | 'PAST_30_DAYS'").describe(
          'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
        ),
      }),
    )
    .output(GetUsageStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsage: t.procedure
    .input(type({ 'timeRange?': 'string' }))
    .output(GetUsageTotalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
