import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const countRouter = t.router({
  getCount: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'min_score?': 'number',
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
        'stats?': 'string[] | string',
        'terminate_after?': 'number',
        'q?': 'string',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        ),
      }),
    )
    .output(type({ count: 'number', _shards: TypesShardStatisticsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCount: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'min_score?': 'number',
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
        'stats?': 'string[] | string',
        'terminate_after?': 'number',
        'q?': 'string',
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
        ),
      }),
    )
    .output(type({ count: 'number', _shards: TypesShardStatisticsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
