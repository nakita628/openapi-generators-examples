import { Hono } from 'hono'
import {
  getPluginsHandler,
  getPluginsMethodsHandler,
  getPluginsTemplatesHandler,
  getPluginsIdHandler,
} from '../routes'

export const pluginsHandler = new Hono()
  .get(
    '/plugins',
    getPluginsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plugins/methods',
    getPluginsMethodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plugins/templates',
    getPluginsTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plugins/:id',
    getPluginsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
