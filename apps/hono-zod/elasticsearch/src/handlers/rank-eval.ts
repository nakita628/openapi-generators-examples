import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalTemplateSchema,
} from '../components'

export const rankEvalHandler = new Hono()
  .get(
    '/_rank_eval',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
