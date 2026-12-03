import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  RankEval200Response,
} from '../components'

export const rankEvalHandler = new Hono()
  .get(
    '/_rank_eval',
    describeRoute({
      tags: ['search'],
      summary: 'Evaluate ranked search results',
      description:
        'Evaluate the quality of ranked search results over a set of typical search queries.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      externalDocs: {
        description: 'More about ranking evaluation',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/search-rank-eval.html',
      },
      operationId: 'rank-eval',
      responses: { '200': RankEval200Response },
    }),
    validator(
      'query',
      type({
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search_type?': TypesSearchTypeSchema,
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_rank_eval',
    describeRoute({
      tags: ['search'],
      summary: 'Evaluate ranked search results',
      description:
        'Evaluate the quality of ranked search results over a set of typical search queries.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      externalDocs: {
        description: 'More about ranking evaluation',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/search-rank-eval.html',
      },
      operationId: 'rank-eval-1',
      responses: { '200': RankEval200Response },
    }),
    validator(
      'query',
      type({
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search_type?': TypesSearchTypeSchema,
      }),
    ),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
