import { Hono } from 'hono'
import { getV1IndexHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/',
  getV1IndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
