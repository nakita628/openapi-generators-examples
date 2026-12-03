import { Hono } from 'hono'
import { getMediaHandler, postMediaHandler, getMediaMediaIdHandler } from '../routes'

export const mediaHandler = new Hono()
  .get(
    '/media',
    getMediaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media',
    postMediaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media/:media_id',
    getMediaMediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
