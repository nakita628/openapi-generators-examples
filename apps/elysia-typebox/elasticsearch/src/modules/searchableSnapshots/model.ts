import { t, type UnwrapSchema } from 'elysia'
import { SearchableSnapshotsCacheStatsNodeSchema } from '../../components/schemas'

export const SearchableSnapshotsModel = {
  searchableSnapshotsCacheStatsResponse200: t.Object({
    nodes: t.Record(t.String(), SearchableSnapshotsCacheStatsNodeSchema),
  }),
  searchableSnapshotsCacheStats1Params: t.Object({
    node_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  searchableSnapshotsCacheStats1Response200: t.Object({
    nodes: t.Record(t.String(), SearchableSnapshotsCacheStatsNodeSchema),
  }),
  searchableSnapshotsClearCacheQuery: t.Object({
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    allow_no_indices: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
  }),
  searchableSnapshotsClearCacheResponse200: t.Object({}),
  searchableSnapshotsClearCache1Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())]),
  }),
  searchableSnapshotsClearCache1Query: t.Object({
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    allow_no_indices: t.Optional(t.Boolean()),
    ignore_unavailable: t.Optional(t.Boolean()),
  }),
  searchableSnapshotsClearCache1Response200: t.Object({}),
  searchableSnapshotsStatsQuery: t.Object({
    level: t.Optional(t.UnionEnum(['cluster', 'indices', 'shards'], { default: undefined })),
  }),
  searchableSnapshotsStatsResponse200: t.Object({ stats: t.Object({}), total: t.Object({}) }),
  searchableSnapshotsStats1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  searchableSnapshotsStats1Query: t.Object({
    level: t.Optional(t.UnionEnum(['cluster', 'indices', 'shards'], { default: undefined })),
  }),
  searchableSnapshotsStats1Response200: t.Object({ stats: t.Object({}), total: t.Object({}) }),
} as const

export type SearchableSnapshotsModel = {
  [k in keyof typeof SearchableSnapshotsModel]: UnwrapSchema<(typeof SearchableSnapshotsModel)[k]>
}
