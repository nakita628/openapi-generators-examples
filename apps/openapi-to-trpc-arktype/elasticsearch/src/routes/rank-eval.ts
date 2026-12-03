import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalRankEvalRankEvalMetricDetailSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  TypesExpandWildcardsSchema,
  TypesSearchTypeSchema,
} from '../components'

const t = initTRPC.create()

export const rankEvalRouter = t.router({
  getRankEval: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'search_type?': TypesSearchTypeSchema,
        requests: type(GlobalRankEvalRankEvalRequestItemSchema)
          .array()
          .describe('A set of typical search requests, together with their provided ratings.'),
        'metric?': GlobalRankEvalRankEvalMetricSchema.describe(
          'Definition of the evaluation metric to calculate.',
        ),
        'templates?': type(GlobalRankEvalRankEvalTemplateSchema)
          .array()
          .describe(
            "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          ),
      }),
    )
    .output(
      type({
        metric_score: type('number').describe(
          'The overall evaluation quality calculated by the defined metric',
        ),
        details: type({ '[string]': GlobalRankEvalRankEvalMetricDetailSchema }).describe(
          'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        ),
        failures: type({ '[string]': type({}) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRankEval: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'search_type?': TypesSearchTypeSchema,
        requests: type(GlobalRankEvalRankEvalRequestItemSchema)
          .array()
          .describe('A set of typical search requests, together with their provided ratings.'),
        'metric?': GlobalRankEvalRankEvalMetricSchema.describe(
          'Definition of the evaluation metric to calculate.',
        ),
        'templates?': type(GlobalRankEvalRankEvalTemplateSchema)
          .array()
          .describe(
            "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          ),
      }),
    )
    .output(
      type({
        metric_score: type('number').describe(
          'The overall evaluation quality calculated by the defined metric',
        ),
        details: type({ '[string]': GlobalRankEvalRankEvalMetricDetailSchema }).describe(
          'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        ),
        failures: type({ '[string]': type({}) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
