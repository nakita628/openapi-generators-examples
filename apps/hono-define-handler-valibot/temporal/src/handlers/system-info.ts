import { Hono } from 'hono'
import { getSystemInfoHandler } from '../routes'

export const systemInfoHandler = new Hono().get(
  '/system-info',
  getSystemInfoHandler(async (c) => { throw new Error('Not implemented') }),
)
