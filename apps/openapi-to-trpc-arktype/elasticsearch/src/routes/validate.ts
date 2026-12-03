import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesValidateQueryIndicesValidationExplanationSchema,
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateQuery: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'all_shards?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'rewrite?': 'boolean',
        'q?': 'string',
        'routing?': TypesRoutingSchema,
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Query in the Lucene query string syntax.',
        ),
      }),
    )
    .output(
      type({
        'explanations?': type(IndicesValidateQueryIndicesValidationExplanationSchema).array(),
        '_shards?': TypesShardStatisticsSchema,
        valid: 'boolean',
        'error?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postValidateQuery: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'all_shards?': 'boolean',
        'analyzer?': 'string',
        'analyze_wildcard?': 'boolean',
        'default_operator?': TypesQueryDslOperatorSchema,
        'df?': 'string',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'explain?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'lenient?': 'boolean',
        'rewrite?': 'boolean',
        'q?': 'string',
        'routing?': TypesRoutingSchema,
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'Query in the Lucene query string syntax.',
        ),
      }),
    )
    .output(
      type({
        'explanations?': type(IndicesValidateQueryIndicesValidationExplanationSchema).array(),
        '_shards?': TypesShardStatisticsSchema,
        valid: 'boolean',
        'error?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
