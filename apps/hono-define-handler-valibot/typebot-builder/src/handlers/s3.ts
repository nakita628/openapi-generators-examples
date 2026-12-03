import { Hono } from 'hono'
import { getS3PrivateRestHandler } from '../routes'

export const s3Handler = new Hono().get(
  '/s3/private/:rest',
  getS3PrivateRestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
