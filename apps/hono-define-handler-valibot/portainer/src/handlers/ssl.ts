import { Hono } from 'hono'
import { getSslHandler, putSslHandler } from '../routes'

export const sslHandler = new Hono()
  .get(
    '/ssl',
    getSslHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ssl',
    putSslHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
