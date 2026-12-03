import { Hono } from 'hono'
import { postXProxyEnabledHandler, patchXProxyEnabledHandler } from '../routes'

export const xProxyEnabledHandler = new Hono()
  .post(
    '/x-proxy-enabled',
    postXProxyEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/x-proxy-enabled',
    patchXProxyEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
