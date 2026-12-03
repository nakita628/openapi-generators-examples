import { Hono } from 'hono'
import { postVideosClipsHandler, getVideosHandler, deleteVideosHandler } from '../routes'

export const videosHandler = new Hono()
  .post(
    '/videos/clips',
    postVideosClipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos',
    getVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos',
    deleteVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
