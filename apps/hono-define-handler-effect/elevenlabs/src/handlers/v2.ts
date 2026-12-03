import { Hono } from 'hono'
import { getV2VoicesHandler } from '../routes'

export const v2Handler = new Hono().get(
  '/v2/voices',
  getV2VoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
