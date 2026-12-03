import { Hono } from 'hono'
import { getNetworkHandler, patchNetworkHandler } from '../routes'

export const networkHandler = new Hono()
  .get(
    '/network',
    getNetworkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/network',
    patchNetworkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
