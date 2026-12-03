import { Hono } from 'hono'
import { getNetworkNetworkIdHandler } from '../routes'

export const networkHandler = new Hono().get(
  '/network/:networkId',
  getNetworkNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
