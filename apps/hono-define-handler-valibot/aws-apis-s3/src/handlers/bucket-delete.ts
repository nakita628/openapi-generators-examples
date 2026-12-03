import { Hono } from 'hono'
import { postBucketDeleteHandler } from '../routes'

export const bucketDeleteHandler = new Hono().post(
  '/:Bucket#delete',
  postBucketDeleteHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
