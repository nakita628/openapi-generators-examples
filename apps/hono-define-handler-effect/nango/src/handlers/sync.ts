import { Hono } from 'hono'
import {
  postSyncTriggerHandler,
  postSyncStartHandler,
  postSyncPauseHandler,
  getSyncStatusHandler,
  postSyncNameVariantVariantHandler,
  deleteSyncNameVariantVariantHandler,
  putSyncUpdateConnectionFrequencyHandler,
} from '../routes'

export const syncHandler = new Hono()
  .post(
    '/sync/trigger',
    postSyncTriggerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/start',
    postSyncStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/pause',
    postSyncPauseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/status',
    getSyncStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/:name/variant/:variant',
    postSyncNameVariantVariantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sync/:name/variant/:variant',
    deleteSyncNameVariantVariantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sync/update-connection-frequency',
    putSyncUpdateConnectionFrequencyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
