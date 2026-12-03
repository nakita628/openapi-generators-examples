import { Hono } from 'hono'
import {
  getVideoReleaseHandler,
  getVideoReleaseSearchHandler,
  postVideoReleaseSearchHandler,
} from '../routes'

export const videoReleaseHandler = new Hono()
  .get(
    '/videoRelease',
    getVideoReleaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videoRelease/search',
    getVideoReleaseSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videoRelease/search',
    postVideoReleaseSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
