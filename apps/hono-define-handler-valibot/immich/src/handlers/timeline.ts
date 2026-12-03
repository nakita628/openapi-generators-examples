import { Hono } from 'hono'
import { getTimelineBucketHandler, getTimelineBucketsHandler } from '../routes'

export const timelineHandler = new Hono()
  .get(
    '/timeline/bucket',
    getTimelineBucketHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timeline/buckets',
    getTimelineBucketsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
