import { Hono } from 'hono'
import { getPluginsHandler } from '../routes'

export const pluginsHandler = new Hono().get(
  '/plugins',
  getPluginsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
