import { Hono } from 'hono'
import { getAppsHandler, getAppsAppIdHandler } from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps',
    getAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId',
    getAppsAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
