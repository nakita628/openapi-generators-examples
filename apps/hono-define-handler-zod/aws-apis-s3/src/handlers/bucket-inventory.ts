import { Hono } from 'hono'
import { getBucketInventoryHandler } from '../routes'

export const bucketInventoryHandler = new Hono().get(
  '/:Bucket#inventory',
  getBucketInventoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
