import { Hono } from 'hono'
import { postProxyChecksHandler } from '../routes'

export const proxyChecksHandler = new Hono().post(
  '/proxy_checks',
  postProxyChecksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
