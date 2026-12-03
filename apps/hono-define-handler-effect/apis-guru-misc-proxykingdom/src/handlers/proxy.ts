import { Hono } from 'hono'
import { getProxyHandler } from '../routes'

export const proxyHandler = new Hono().get(
  '/proxy',
  getProxyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
