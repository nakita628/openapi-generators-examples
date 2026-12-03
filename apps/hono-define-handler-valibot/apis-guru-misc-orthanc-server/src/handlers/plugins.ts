import { Hono } from 'hono'
import { getPluginsHandler, getPluginsExplorerJsHandler, getPluginsIdHandler } from '../routes'

export const pluginsHandler = new Hono()
  .get(
    '/plugins',
    getPluginsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plugins/explorer.js',
    getPluginsExplorerJsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plugins/:id',
    getPluginsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
