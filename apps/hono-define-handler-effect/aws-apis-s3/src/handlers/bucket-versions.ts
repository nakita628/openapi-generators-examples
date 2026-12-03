import { Hono } from 'hono'
import { getBucketVersionsHandler } from '../routes'

export const bucketVersionsHandler = new Hono().get(
  '/:Bucket#versions',
  getBucketVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
