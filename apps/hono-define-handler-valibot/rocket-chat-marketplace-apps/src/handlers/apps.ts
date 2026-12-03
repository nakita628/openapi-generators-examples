import { Hono } from 'hono'
import { getAppsCountHandler, getAppsBuildExternalAppRequestHandler } from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps/count',
    getAppsCountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/buildExternalAppRequest',
    getAppsBuildExternalAppRequestHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
