import { Hono } from 'hono'
import { getClipsHandler, postClipsHandler, getClipsDownloadsHandler } from '../routes'

export const clipsHandler = new Hono()
  .get(
    '/clips',
    getClipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/clips',
    postClipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clips/downloads',
    getClipsDownloadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
