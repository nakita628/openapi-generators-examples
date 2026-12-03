import { Hono } from 'hono'
import { getNetworkHandler, getNetworkErasHandler } from '../routes'

export const networkHandler = new Hono()
  .get(
    '/network',
    getNetworkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network/eras',
    getNetworkErasHandler(async (c) => { throw new Error('Not implemented') }),
  )
