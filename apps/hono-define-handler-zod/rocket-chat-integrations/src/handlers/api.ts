import { Hono } from 'hono'
import {
  postApiV1IntegrationsCreateHandler,
  getApiV1IntegrationsGetHandler,
  getApiV1IntegrationsHistoryHandler,
  postApiV1IntegrationsClearHistoryHandler,
  postApiV1IntegrationsReplayOutgoingHandler,
  getApiV1IntegrationsListHandler,
  putApiV1IntegrationsUpdateHandler,
  postApiV1IntegrationsRemoveHandler,
  postApiV1OauthAppsCreateHandler,
  postApiV1OauthAppsUpdateHandler,
  getApiV1OauthAppsListHandler,
  getApiV1OauthAppsGetHandler,
  postApiV1OauthAppsDeleteHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/v1/integrations.create',
    postApiV1IntegrationsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/integrations.get',
    getApiV1IntegrationsGetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/integrations.history',
    getApiV1IntegrationsHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/integrations.clearHistory',
    postApiV1IntegrationsClearHistoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/integrations.replayOutgoing',
    postApiV1IntegrationsReplayOutgoingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/integrations.list',
    getApiV1IntegrationsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/integrations.update',
    putApiV1IntegrationsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/integrations.remove',
    postApiV1IntegrationsRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/oauth-apps.create',
    postApiV1OauthAppsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/oauth-apps.update',
    postApiV1OauthAppsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/oauth-apps.list',
    getApiV1OauthAppsListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/oauth-apps.get',
    getApiV1OauthAppsGetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/oauth-apps.delete',
    postApiV1OauthAppsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
