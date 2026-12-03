import { Hono } from 'hono'
import {
  postMediaSyncHandler,
  getMediaSyncCurrentHandler,
  getMediaSyncStatusJobIdHandler,
} from '../routes'

export const mediaHandler = new Hono()
  .post(
    '/media/sync',
    postMediaSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media/sync/current',
    getMediaSyncCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media/sync/status/:job_id',
    getMediaSyncStatusJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
