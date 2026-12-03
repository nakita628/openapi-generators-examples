import { Hono } from 'hono'
import {
  postApiAppsPublicAppIdIncomingHandler,
  postApiAppsPublicAppIdTemplateMessageHandler,
  postApiAppsHandler,
  getApiAppsLogsHandler,
  postApiV1VideoConferenceJitsiUpdateTimeoutHandler,
  getApiAppsMarketplaceHandler,
  getApiAppsCategoriesHandler,
  getApiAppsInstalledHandler,
  getApiAppsAppIdHandler,
  deleteApiAppsAppIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/apps/public/:app-id/incoming',
    postApiAppsPublicAppIdIncomingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    postApiAppsPublicAppIdTemplateMessageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/apps',
    postApiAppsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/apps/logs',
    getApiAppsLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    postApiV1VideoConferenceJitsiUpdateTimeoutHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/apps/marketplace',
    getApiAppsMarketplaceHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/apps/categories',
    getApiAppsCategoriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/apps/installed',
    getApiAppsInstalledHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/apps/:appId',
    getApiAppsAppIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/apps/:appId',
    deleteApiAppsAppIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
