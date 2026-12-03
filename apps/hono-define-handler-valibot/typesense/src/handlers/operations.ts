import { Hono } from 'hono'
import {
  getOperationsSchemaChangesHandler,
  postOperationsSnapshotHandler,
  postOperationsVoteHandler,
  postOperationsCacheClearHandler,
  postOperationsDbCompactHandler,
} from '../routes'

export const operationsHandler = new Hono()
  .get(
    '/operations/schema_changes',
    getOperationsSchemaChangesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/operations/snapshot',
    postOperationsSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/operations/vote',
    postOperationsVoteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/operations/cache/clear',
    postOperationsCacheClearHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/operations/db/compact',
    postOperationsDbCompactHandler(async (c) => { throw new Error('Not implemented') }),
  )
