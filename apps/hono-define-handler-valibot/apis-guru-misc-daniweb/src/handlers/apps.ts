import { Hono } from 'hono'
import { getAppsHandler, getAppsIDHandler } from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps',
    getAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:ID',
    getAppsIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
