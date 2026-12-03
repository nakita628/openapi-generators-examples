import { Hono } from 'hono'
import { getQrHandler, postQrHandler } from '../routes'

export const qrHandler = new Hono()
  .get(
    '/qr',
    getQrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qr',
    postQrHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
