import { Hono } from 'hono'
import { getSosBucketPresignedUrlHandler } from '../routes'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  getSosBucketPresignedUrlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
