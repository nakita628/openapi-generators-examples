import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesExpandWildcardSchema, IndicesShardStoresShardStoreStatusSchema } from '../components'

export const shardStoresHandler = new Hono().get(
  '/_shard_stores',
  sValidator(
    'query',
    v.object({
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(
        v.union([
          TypesExpandWildcardSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      status: v.optional(
        v.union([
          IndicesShardStoresShardStoreStatusSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(IndicesShardStoresShardStoreStatusSchema),
          ),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
