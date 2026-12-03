import { Hono } from 'hono'
import { postV2ActivityQueryHandler } from '../routes'

export const v2Handler = new Hono().post(
  '/v2/activity:query',
  postV2ActivityQueryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
