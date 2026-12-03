import { Hono } from 'hono'
import { postS3BucketsHandler } from '../routes'

export const s3BucketsHandler = new Hono().post(
  '/s3Buckets',
  postS3BucketsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
