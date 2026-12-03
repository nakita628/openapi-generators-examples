import { Hono } from 'hono'
import { getBucketUploadsHandler } from '../routes'

export const bucketUploadsHandler = new Hono().get(
  '/:Bucket#uploads',
  getBucketUploadsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
