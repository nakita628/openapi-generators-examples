import { Hono } from 'hono'
import { getAppsHubListHandler, getAppsHubGetIdHandler, getAppsHubGetRawIdHandler } from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps/hub/list',
    getAppsHubListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/hub/get/:id',
    getAppsHubGetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/hub/get_raw/:id',
    getAppsHubGetRawIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
