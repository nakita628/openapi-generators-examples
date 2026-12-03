import { Hono } from 'hono'
import { postXHeadersHandler, patchXHeadersHandler } from '../routes'

export const xHeadersHandler = new Hono()
  .post(
    '/x-headers',
    postXHeadersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/x-headers',
    patchXHeadersHandler(async (c) => { throw new Error('Not implemented') }),
  )
