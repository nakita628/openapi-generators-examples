import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesExpandWildcardSchema, IndicesShardStoresShardStoreStatusSchema } from '../components'

export const shardStoresHandler = new Hono().get(
  '/_shard_stores',
  sValidator(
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
