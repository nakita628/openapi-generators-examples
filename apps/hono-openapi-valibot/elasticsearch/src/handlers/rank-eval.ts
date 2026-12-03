import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_type: v.optional(TypesSearchTypeSchema),
      }),
    ),
    validator(
      'json',
      v.object({
        requests: v.pipe(
          v.array(GlobalRankEvalRankEvalRequestItemSchema),
          v.description('A set of typical search requests, together with their provided ratings.'),
        ),
        metric: v.optional(
          v.pipe(
            GlobalRankEvalRankEvalMetricSchema,
            v.description('Definition of the evaluation metric to calculate.'),
          ),
        ),
        templates: v.optional(
          v.pipe(
            v.array(GlobalRankEvalRankEvalTemplateSchema),
            v.description(
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            ),
          ),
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
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.union([
            TypesExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(TypesExpandWildcardSchema),
            ),
          ]),
          'open',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_type: v.optional(TypesSearchTypeSchema),
      }),
    ),
    validator(
      'json',
      v.object({
        requests: v.pipe(
          v.array(GlobalRankEvalRankEvalRequestItemSchema),
          v.description('A set of typical search requests, together with their provided ratings.'),
        ),
        metric: v.optional(
          v.pipe(
            GlobalRankEvalRankEvalMetricSchema,
            v.description('Definition of the evaluation metric to calculate.'),
          ),
        ),
        templates: v.optional(
          v.pipe(
            v.array(GlobalRankEvalRankEvalTemplateSchema),
            v.description(
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
