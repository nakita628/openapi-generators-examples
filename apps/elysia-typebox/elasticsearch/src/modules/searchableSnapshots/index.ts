import { Elysia } from 'elysia'
import {
  TypesByteSizeSchema,
  SearchableSnapshotsCacheStatsNodeSchema,
  SearchableSnapshotsCacheStatsSharedSchema,
} from '../../components/schemas'
import { SearchableSnapshotsModel } from './model'

export const searchableSnapshots = new Elysia()
  .model({
    TypesByteSize: TypesByteSizeSchema,
    SearchableSnapshotsCacheStatsNode: SearchableSnapshotsCacheStatsNodeSchema,
    SearchableSnapshotsCacheStatsShared: SearchableSnapshotsCacheStatsSharedSchema,
  })
  .get('/_searchable_snapshots/cache/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: SearchableSnapshotsModel.searchableSnapshotsCacheStatsResponse200 },
    detail: {
      tags: ['searchable_snapshots'],
      summary: 'Get cache statistics',
      description:
        'Get statistics about the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'searchable-snapshots-cache-stats',
    },
  })
  .get('/_searchable_snapshots/:node_id/cache/stats', ({ params }) => { throw new Error('Not implemented') }, {
    params: SearchableSnapshotsModel.searchableSnapshotsCacheStats1Params,
    response: { 200: SearchableSnapshotsModel.searchableSnapshotsCacheStats1Response200 },
    detail: {
      tags: ['searchable_snapshots'],
      summary: 'Get cache statistics',
      description:
        'Get statistics about the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'searchable-snapshots-cache-stats-1',
    },
  })
  .post('/_searchable_snapshots/cache/clear', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchableSnapshotsModel.searchableSnapshotsClearCacheQuery,
    response: { 200: SearchableSnapshotsModel.searchableSnapshotsClearCacheResponse200 },
    detail: {
      tags: ['searchable_snapshots'],
      summary: 'Clear the searchable snapshots shared cache',
      description:
        'Clear indices and data streams from the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'searchable-snapshots-clear-cache',
    },
  })
  .post('/:alias/_searchable_snapshots/cache/clear', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchableSnapshotsModel.searchableSnapshotsClearCache1Params,
    query: SearchableSnapshotsModel.searchableSnapshotsClearCache1Query,
    response: { 200: SearchableSnapshotsModel.searchableSnapshotsClearCache1Response200 },
    detail: {
      tags: ['searchable_snapshots'],
      summary: 'Clear the searchable snapshots shared cache',
      description:
        'Clear indices and data streams from the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'searchable-snapshots-clear-cache-1',
    },
  })
  .get('/_searchable_snapshots/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchableSnapshotsModel.searchableSnapshotsStatsQuery,
    response: { 200: SearchableSnapshotsModel.searchableSnapshotsStatsResponse200 },
    detail: {
      tags: ['searchable_snapshots'],
      summary: 'Get searchable snapshot statistics',
      description:
        '\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'searchable-snapshots-stats',
    },
  })
  .get('/:alias/_searchable_snapshots/stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchableSnapshotsModel.searchableSnapshotsStats1Params,
    query: SearchableSnapshotsModel.searchableSnapshotsStats1Query,
    response: { 200: SearchableSnapshotsModel.searchableSnapshotsStats1Response200 },
    detail: {
      tags: ['searchable_snapshots'],
      summary: 'Get searchable snapshot statistics',
      description:
        '\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'searchable-snapshots-stats-1',
    },
  })
