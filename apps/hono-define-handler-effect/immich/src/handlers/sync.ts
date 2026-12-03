import { Hono } from 'hono'
import {
  getSyncAckHandler,
  postSyncAckHandler,
  deleteSyncAckHandler,
  postSyncStreamHandler,
} from '../routes'

export const syncHandler = new Hono()
  .get(
    '/sync/ack',
    getSyncAckHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/ack',
    postSyncAckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sync/ack',
    deleteSyncAckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/stream',
    postSyncStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
