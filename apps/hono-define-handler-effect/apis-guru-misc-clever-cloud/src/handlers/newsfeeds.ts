import { Hono } from 'hono'
import { getNewsfeedsBlogHandler, getNewsfeedsEngineeringHandler } from '../routes'

export const newsfeedsHandler = new Hono()
  .get(
    '/newsfeeds/blog',
    getNewsfeedsBlogHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/newsfeeds/engineering',
    getNewsfeedsEngineeringHandler(async (c) => { throw new Error('Not implemented') }),
  )
