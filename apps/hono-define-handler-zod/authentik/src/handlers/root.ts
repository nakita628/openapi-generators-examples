import { Hono } from 'hono'
import { getRootConfigIndexHandler } from '../routes'

export const rootHandler = new Hono().get(
  '/root/config/',
  getRootConfigIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
