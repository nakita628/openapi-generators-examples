import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesExpandWildcardSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesShardStores200Response,
} from '../components'

export const shardStoresHandler = new Hono().get(
  '/_shard_stores',
  describeRoute({
    tags: ['indices'],
    summary: 'Get index shard stores',
    description:
      "Get store information about replica shards in one or more indices.\nFor data streams, the API retrieves store information for the stream's backing indices.\n\nThe index shard stores API returns the following information:\n\n* The node on which each replica shard exists.\n* The allocation ID for each replica shard.\n* A unique ID for each replica shard.\n* Any errors encountered while opening the shard index or from an earlier failure.\n\nBy default, the API returns store information only for primary shards that are unassigned or have one or more unassigned replica shards.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
    operationId: 'indices-shard-stores',
    responses: { '200': IndicesShardStores200Response },
  }),
  validator(
    'query',
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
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
      status: z
        .union([
          IndicesShardStoresShardStoreStatusSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IndicesShardStoresShardStoreStatusSchema),
          ),
        ])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
