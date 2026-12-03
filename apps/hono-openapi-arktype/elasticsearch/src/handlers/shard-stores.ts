import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          IndicesShardStoresShardStoreStatusSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(IndicesShardStoresShardStoreStatusSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
