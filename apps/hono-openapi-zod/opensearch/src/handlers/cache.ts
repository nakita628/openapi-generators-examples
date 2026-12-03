import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { CommonFieldSchema, IndicesClearCache200Response } from '../components'

export const cacheHandler = new Hono().post(
  '/_cache/clear',
  describeRoute({
    operationId: 'indices.clear_cache.0',
    description: 'Clears all or specific caches for one or more indexes.',
    externalDocs: {
      url: 'https://opensearch.org/docs/latest/api-reference/index-apis/clear-index-cache/',
    },
    responses: { '200': IndicesClearCache200Response },
  }),
  validator(
    'query',
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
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
      fielddata: z.stringbool().exactOptional(),
      fields: z
        .union([
          CommonFieldSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonFieldSchema),
          ),
        ])
        .meta({
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        })
        .exactOptional(),
      file: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
        })
        .exactOptional(),
      query: z.stringbool().exactOptional(),
      request: z.stringbool().exactOptional(),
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
  (c) => { throw new Error('Not implemented') },
)
