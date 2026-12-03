import { t, type UnwrapSchema } from 'elysia'
import { IndicesShardStoresIndicesShardStoresSchema } from '../../components/schemas'

export const ShardStoresModel = {
  indicesShardStores0Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: false })),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          default: 'open',
        },
      ),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    status: t.Optional(
      t.Union(
        [
          t.Union(
            [
              t.Literal('all', { description: 'Return all shards, regardless of health status.' }),
              t.Literal('green', {
                description: 'The primary shard and all replica shards are assigned.',
              }),
              t.Literal('red', { description: 'The primary shard is unassigned.' }),
              t.Literal('yellow', { description: 'One or more replica shards are unassigned.' }),
            ],
            { description: 'The status of shard stores.' },
          ),
          t.Array(
            t.Union(
              [
                t.Literal('all', {
                  description: 'Return all shards, regardless of health status.',
                }),
                t.Literal('green', {
                  description: 'The primary shard and all replica shards are assigned.',
                }),
                t.Literal('red', { description: 'The primary shard is unassigned.' }),
                t.Literal('yellow', { description: 'One or more replica shards are unassigned.' }),
              ],
              { description: 'The status of shard stores.' },
            ),
          ),
        ],
        { default: ['yellow', 'red'] },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesShardStores0Response200: t.Object({
    indices: t.Record(t.String(), IndicesShardStoresIndicesShardStoresSchema),
  }),
  indicesShardStores1Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  indicesShardStores1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: false })),
    expand_wildcards: t.Optional(
      t.Union(
        [
          t.Union([
            t.Literal('all', { description: 'Match any index, including hidden ones.' }),
            t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
            t.Literal('hidden', {
              description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
            }),
            t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
            t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
          ]),
          t.Array(
            t.Union([
              t.Literal('all', { description: 'Match any index, including hidden ones.' }),
              t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
              t.Literal('hidden', {
                description:
                  'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
              }),
              t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
              t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
            ]),
          ),
        ],
        {
          description:
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          default: 'open',
        },
      ),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    status: t.Optional(
      t.Union(
        [
          t.Union(
            [
              t.Literal('all', { description: 'Return all shards, regardless of health status.' }),
              t.Literal('green', {
                description: 'The primary shard and all replica shards are assigned.',
              }),
              t.Literal('red', { description: 'The primary shard is unassigned.' }),
              t.Literal('yellow', { description: 'One or more replica shards are unassigned.' }),
            ],
            { description: 'The status of shard stores.' },
          ),
          t.Array(
            t.Union(
              [
                t.Literal('all', {
                  description: 'Return all shards, regardless of health status.',
                }),
                t.Literal('green', {
                  description: 'The primary shard and all replica shards are assigned.',
                }),
                t.Literal('red', { description: 'The primary shard is unassigned.' }),
                t.Literal('yellow', { description: 'One or more replica shards are unassigned.' }),
              ],
              { description: 'The status of shard stores.' },
            ),
          ),
        ],
        { default: ['yellow', 'red'] },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesShardStores1Response200: t.Object({
    indices: t.Record(t.String(), IndicesShardStoresIndicesShardStoresSchema),
  }),
} as const

export type ShardStoresModel = {
  [k in keyof typeof ShardStoresModel]: UnwrapSchema<(typeof ShardStoresModel)[k]>
}
