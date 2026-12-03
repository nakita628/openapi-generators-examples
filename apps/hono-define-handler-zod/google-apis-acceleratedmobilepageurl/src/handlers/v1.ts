import { Hono } from 'hono'
import { postV1AmpUrlsBatchGetHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/ampUrls:batchGet',
  postV1AmpUrlsBatchGetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
