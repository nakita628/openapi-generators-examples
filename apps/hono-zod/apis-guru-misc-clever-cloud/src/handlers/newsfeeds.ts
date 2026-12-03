import { Hono } from 'hono'

export const newsfeedsHandler = new Hono()
  .get('/newsfeeds/blog', (c) => { throw new Error('Not implemented') })
  .get('/newsfeeds/engineering', (c) => { throw new Error('Not implemented') })
