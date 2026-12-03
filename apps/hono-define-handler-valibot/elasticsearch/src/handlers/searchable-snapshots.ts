import { Hono } from 'hono'
import {
  getSearchableSnapshotsCacheStatsHandler,
  getSearchableSnapshotsNodeIdCacheStatsHandler,
  postSearchableSnapshotsCacheClearHandler,
  getSearchableSnapshotsStatsHandler,
} from '../routes'

export const searchableSnapshotsHandler = new Hono()
  .get(
    '/_searchable_snapshots/cache/stats',
    getSearchableSnapshotsCacheStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_searchable_snapshots/:node_id/cache/stats',
    getSearchableSnapshotsNodeIdCacheStatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_searchable_snapshots/cache/clear',
    postSearchableSnapshotsCacheClearHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_searchable_snapshots/stats',
    getSearchableSnapshotsStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
