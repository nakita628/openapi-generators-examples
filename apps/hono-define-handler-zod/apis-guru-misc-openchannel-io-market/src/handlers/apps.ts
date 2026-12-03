import { Hono } from 'hono'
import {
  getAppsHandler,
  postAppsHandler,
  getAppsBySafeNameSafeNameHandler,
  getAppsTextSearchHandler,
  getAppsVersionsHandler,
  getAppsAppIdHandler,
  deleteAppsAppIdHandler,
  postAppsAppIdLiveHandler,
  postAppsAppIdPublishHandler,
  getAppsAppIdVersionsVersionHandler,
  postAppsAppIdVersionsVersionHandler,
  deleteAppsAppIdVersionsVersionHandler,
  patchAppsAppIdVersionsVersionHandler,
  postAppsAppIdVersionsVersionStatusHandler,
} from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps',
    getAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps',
    postAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/bySafeName/:safeName',
    getAppsBySafeNameSafeNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/textSearch',
    getAppsTextSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/versions',
    getAppsVersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId',
    getAppsAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId',
    deleteAppsAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/live',
    postAppsAppIdLiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/publish',
    postAppsAppIdPublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/versions/:version',
    getAppsAppIdVersionsVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/versions/:version',
    postAppsAppIdVersionsVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/versions/:version',
    deleteAppsAppIdVersionsVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apps/:appId/versions/:version',
    patchAppsAppIdVersionsVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/versions/:version/status',
    postAppsAppIdVersionsVersionStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
