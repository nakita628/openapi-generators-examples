import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CommonQueryDslOperatorSchema, CommonQueryDslQueryContainerSchema } from '../components'

export const validateHandler = new Hono()
  .get(
    '/_validate/query',
    sValidator(
      'query',
      z.object({
        all_shards: z.stringbool().exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ query: CommonQueryDslQueryContainerSchema.exactOptional() })
        .meta({ description: 'The query definition specified with the Query DSL' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_validate/query',
    sValidator(
      'query',
      z.object({
        all_shards: z.stringbool().exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ query: CommonQueryDslQueryContainerSchema.exactOptional() })
        .meta({ description: 'The query definition specified with the Query DSL' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
