import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { IndicesShardStores200Response } from '../components'

export const shardStoresHandler = new Hono().get(
  '/_shard_stores',
  describeRoute({
    operationId: 'indices.shard_stores.0',
    description: 'Provides store information for shard copies of indexes.',
    externalDocs: { url: 'https://opensearch.org/docs/latest' },
    responses: { '200': IndicesShardStores200Response },
  }),
  validator(
    'query',
    z.object({
      allow_no_indices: z.stringbool().default(false).exactOptional(),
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
        .default('open')
        .meta({
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
        })
        .exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      status: z
        .union([
          z
            .union([
              z
                .literal('all')
                .meta({ description: 'Return all shards, regardless of health status.' }),
              z
                .literal('green')
                .meta({ description: 'The primary shard and all replica shards are assigned.' }),
              z.literal('red').meta({ description: 'The primary shard is unassigned.' }),
              z
                .literal('yellow')
                .meta({ description: 'One or more replica shards are unassigned.' }),
            ])
            .meta({ description: 'The status of shard stores.' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([
                  z
                    .literal('all')
                    .meta({ description: 'Return all shards, regardless of health status.' }),
                  z
                    .literal('green')
                    .meta({
                      description: 'The primary shard and all replica shards are assigned.',
                    }),
                  z.literal('red').meta({ description: 'The primary shard is unassigned.' }),
                  z
                    .literal('yellow')
                    .meta({ description: 'One or more replica shards are unassigned.' }),
                ])
                .meta({ description: 'The status of shard stores.' }),
            ),
          ),
        ])
        .default(['yellow', 'red'])
        .exactOptional(),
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
