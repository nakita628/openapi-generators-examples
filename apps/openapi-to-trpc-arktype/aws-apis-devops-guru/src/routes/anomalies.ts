import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeAnomalyResponseSchema,
  ListAnomaliesForInsightResponseSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const anomaliesRouter = t.router({
  getAnomaliesId: t.procedure
    .input(
      type({
        Id: type('string')
          .and(/^[\w~.-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'AccountId?': type('string')
          .and(/^\d{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(DescribeAnomalyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnomaliesInsightInsightId: t.procedure
    .input(
      type({
        InsightId: type('string')
          .and(/^[\w-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'StartTimeRange?': type({
          'FromTime?': type(TimestampSchema).and(
            type('unknown').describe(' The start time of the time range. '),
          ),
          'ToTime?': type(TimestampSchema).and(
            type('unknown').describe(' The end time of the time range. '),
          ),
        }).describe(
          ' A time range used to specify when the behavior of an insight or anomaly started. ',
        ),
        'AccountId?': type('string')
          .and(/^\d{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe('The ID of the Amazon Web Services account. '),
        'Filters?': type({ 'ServiceCollection?': ServiceCollectionSchema }).describe(
          ' Specifies one or more service names that are used to list anomalies. ',
        ),
      }),
    )
    .output(ListAnomaliesForInsightResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
