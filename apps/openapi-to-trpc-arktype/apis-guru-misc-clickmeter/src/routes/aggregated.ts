import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
} from '../components'

const t = initTRPC.create()

export const aggregatedRouter = t.router({
  getAggregated: t.procedure
    .input(
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'hourly?': 'boolean',
        'onlyFavorites?': 'string',
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedList: t.procedure
    .input(
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'groupBy?': "'week' | 'month'",
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryConversions: t.procedure
    .input(
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'status?': "'deleted' | 'active'",
        'sortBy?': 'string',
        'sortDirection?': "'asc' | 'desc'",
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'textSearch?': 'string',
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryDatapoints: t.procedure
    .input(
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        type: "'tp' | 'tl'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'status?': "'deleted' | 'active' | 'paused' | 'spam'",
        'tag?': 'string',
        'favourite?': 'boolean',
        'sortBy?': 'string',
        'sortDirection?': "'asc' | 'desc'",
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'groupId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'textSearch?': 'string',
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryGroups: t.procedure
    .input(
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'status?': "'deleted' | 'active'",
        'tag?': 'string',
        'favourite?': 'boolean',
        'sortBy?': 'string',
        'sortDirection?': "'asc' | 'desc'",
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'textSearch?': 'string',
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
