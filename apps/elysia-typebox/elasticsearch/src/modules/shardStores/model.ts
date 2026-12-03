import { t, type UnwrapSchema } from 'elysia'
import { IndicesShardStoresIndicesShardStoresSchema } from '../../components/schemas'

export const ShardStoresModel = {
  indicesShardStoresQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['green', 'yellow', 'red', 'all'], { default: undefined }),
        t.Array(t.UnionEnum(['green', 'yellow', 'red', 'all'], { default: undefined })),
      ]),
    ),
  }),
  indicesShardStoresResponse200: t.Object({
    indices: t.Record(t.String(), IndicesShardStoresIndicesShardStoresSchema),
  }),
  indicesShardStores1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesShardStores1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['green', 'yellow', 'red', 'all'], { default: undefined }),
        t.Array(t.UnionEnum(['green', 'yellow', 'red', 'all'], { default: undefined })),
      ]),
    ),
  }),
  indicesShardStores1Response200: t.Object({
    indices: t.Record(t.String(), IndicesShardStoresIndicesShardStoresSchema),
  }),
} as const

export type ShardStoresModel = {
  [k in keyof typeof ShardStoresModel]: UnwrapSchema<(typeof ShardStoresModel)[k]>
}
