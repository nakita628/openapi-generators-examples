import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteInsightResponseSchema,
  DescribeInsightResponseSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
  ListInsightsAnyStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsResponseSchema,
  ResourceCollectionSchema,
  SearchInsightsResponseSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const insightsRouter = t.router({
  getInsightsId: t.procedure
    .input(
      type({
        Id: type('string')
          .and(/^[\w-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'AccountId?': type('string')
          .and(/^\d{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(DescribeInsightResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInsightsId: t.procedure
    .input(
      type({
        Id: type('string')
          .and(/^[\w-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DeleteInsightResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInsights: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        StatusFilter: type({
          'Ongoing?': type(ListInsightsOngoingStatusFilterSchema).and(
            type('unknown').describe(
              ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
          'Closed?': type(ListInsightsClosedStatusFilterSchema).and(
            type('unknown').describe(
              ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
          'Any?': type(ListInsightsAnyStatusFilterSchema).and(
            type('unknown').describe(
              ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
        }).describe(
          ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
        ),
      }),
    )
    .output(ListInsightsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInsightsSearch: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        StartTimeRange: type({
          'FromTime?': type(TimestampSchema).and(
            type('unknown').describe(' The start time of the time range. '),
          ),
          'ToTime?': type(TimestampSchema).and(
            type('unknown').describe(' The end time of the time range. '),
          ),
        }).describe(
          ' A time range used to specify when the behavior of an insight or anomaly started. ',
        ),
        'Filters?': type({
          'Severities?': type(InsightSeveritiesSchema).and(
            type('unknown').describe(' An array of severity values used to search for insights. '),
          ),
          'Statuses?': type(InsightStatusesSchema).and(
            type('unknown').describe(' An array of status values used to search for insights. '),
          ),
          'ResourceCollection?': ResourceCollectionSchema,
          'ServiceCollection?': type(ServiceCollectionSchema).and(
            type('unknown').describe('A collection of the names of Amazon Web Services services.'),
          ),
        }).describe(
          'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
        ),
        Type: type("'REACTIVE' | 'PROACTIVE'").describe(
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
        ),
      }),
    )
    .output(SearchInsightsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
