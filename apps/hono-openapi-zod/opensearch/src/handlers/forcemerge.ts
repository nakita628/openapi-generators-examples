import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { IndicesForcemerge200Response } from '../components'

export const forcemergeHandler = new Hono().post(
  '/_forcemerge',
  describeRoute({
    operationId: 'indices.forcemerge.0',
    description: 'Performs the force merge operation on one or more indexes.',
    externalDocs: { url: 'https://opensearch.org/docs/latest' },
    responses: { '200': IndicesForcemerge200Response },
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
      flush: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      max_num_segments: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      only_expunge_deletes: z.stringbool().exactOptional(),
      primary_only: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Specify whether the operation should only perform on primary shards. Defaults to false.',
        })
        .exactOptional(),
      wait_for_completion: z.stringbool().default(true).exactOptional(),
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
