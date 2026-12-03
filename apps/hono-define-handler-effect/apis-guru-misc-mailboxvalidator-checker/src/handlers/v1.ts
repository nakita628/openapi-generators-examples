import { Hono } from 'hono'
import { getV1EmailFreeHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/email/free',
  getV1EmailFreeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
