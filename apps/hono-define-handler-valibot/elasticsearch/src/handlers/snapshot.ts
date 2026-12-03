import { Hono } from 'hono'
import {
  postSnapshotRepositorySnapshotMountHandler,
  postSnapshotRepositoryCleanupHandler,
  putSnapshotRepositorySnapshotCloneTargetSnapshotHandler,
  getSnapshotRepositorySnapshotHandler,
  putSnapshotRepositorySnapshotHandler,
  postSnapshotRepositorySnapshotHandler,
  deleteSnapshotRepositorySnapshotHandler,
  getSnapshotRepositoryHandler,
  putSnapshotRepositoryHandler,
  postSnapshotRepositoryHandler,
  deleteSnapshotRepositoryHandler,
  getSnapshotHandler,
  postSnapshotRepositoryAnalyzeHandler,
  postSnapshotRepositoryVerifyIntegrityHandler,
  postSnapshotRepositorySnapshotRestoreHandler,
  getSnapshotStatusHandler,
  getSnapshotRepositoryStatusHandler,
  getSnapshotRepositorySnapshotStatusHandler,
  postSnapshotRepositoryVerifyHandler,
} from '../routes'

export const snapshotHandler = new Hono()
  .post(
    '/_snapshot/:repository/:snapshot/_mount',
    postSnapshotRepositorySnapshotMountHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_snapshot/:repository/_cleanup',
    postSnapshotRepositoryCleanupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_snapshot/:repository/:snapshot/_clone/:target_snapshot',
    putSnapshotRepositorySnapshotCloneTargetSnapshotHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/_snapshot/:repository/:snapshot',
    getSnapshotRepositorySnapshotHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_snapshot/:repository/:snapshot',
    putSnapshotRepositorySnapshotHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_snapshot/:repository/:snapshot',
    postSnapshotRepositorySnapshotHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_snapshot/:repository/:snapshot',
    deleteSnapshotRepositorySnapshotHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_snapshot/:repository',
    getSnapshotRepositoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_snapshot/:repository',
    putSnapshotRepositoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_snapshot/:repository',
    postSnapshotRepositoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_snapshot/:repository',
    deleteSnapshotRepositoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_snapshot',
    getSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_snapshot/:repository/_analyze',
    postSnapshotRepositoryAnalyzeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_snapshot/:repository/_verify_integrity',
    postSnapshotRepositoryVerifyIntegrityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_snapshot/:repository/:snapshot/_restore',
    postSnapshotRepositorySnapshotRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_snapshot/_status',
    getSnapshotStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_snapshot/:repository/_status',
    getSnapshotRepositoryStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_snapshot/:repository/:snapshot/_status',
    getSnapshotRepositorySnapshotStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_snapshot/:repository/_verify',
    postSnapshotRepositoryVerifyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
