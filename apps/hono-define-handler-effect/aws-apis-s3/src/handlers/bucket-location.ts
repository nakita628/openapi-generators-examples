import { Hono } from 'hono'
import { getBucketLocationHandler } from '../routes'

export const bucketLocationHandler = new Hono().get(
  '/:Bucket#location',
  getBucketLocationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
