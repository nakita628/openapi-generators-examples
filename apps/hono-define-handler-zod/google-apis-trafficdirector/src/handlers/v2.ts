import { Hono } from 'hono'
import { postV2DiscoveryClientStatusHandler } from '../routes'

export const v2Handler = new Hono().post(
  '/v2/discovery:client_status',
  postV2DiscoveryClientStatusHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
