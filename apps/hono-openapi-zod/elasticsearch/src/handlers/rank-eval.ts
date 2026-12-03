import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        requests: z
          .array(GlobalRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: GlobalRankEvalRankEvalMetricSchema.meta({
          description: 'Definition of the evaluation metric to calculate.',
        }).exactOptional(),
        templates: z
          .array(GlobalRankEvalRankEvalTemplateSchema)
          .meta({
            description:
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          })
          .exactOptional(),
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
      z.object({
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        requests: z
          .array(GlobalRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: GlobalRankEvalRankEvalMetricSchema.meta({
          description: 'Definition of the evaluation metric to calculate.',
        }).exactOptional(),
        templates: z
          .array(GlobalRankEvalRankEvalTemplateSchema)
          .meta({
            description:
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
