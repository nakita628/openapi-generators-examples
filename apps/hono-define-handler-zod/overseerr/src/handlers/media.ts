import { Hono } from 'hono'
import {
  getMediaHandler,
  deleteMediaMediaIdHandler,
  postMediaMediaIdStatusHandler,
  getMediaMediaIdWatchDataHandler,
} from '../routes'

export const mediaHandler = new Hono()
  .get(
    '/media',
    getMediaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/media/:mediaId',
    deleteMediaMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media/:mediaId/:status',
    postMediaMediaIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media/:mediaId/watch_data',
    getMediaMediaIdWatchDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
