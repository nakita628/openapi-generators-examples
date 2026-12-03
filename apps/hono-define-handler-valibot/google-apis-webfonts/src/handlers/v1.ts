import { Hono } from 'hono'
import { getV1WebfontsHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/webfonts',
  getV1WebfontsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
