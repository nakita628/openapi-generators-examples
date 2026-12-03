import { Hono } from 'hono'
import { getPluginsSlugHandler } from '../routes'

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  getPluginsSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
