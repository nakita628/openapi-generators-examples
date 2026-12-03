import { Hono } from 'hono'
import {
  getV2TeamsTeamIdFoldersHandler,
  getV2FoldersFolderIdFoldersHandler,
  getV2FoldersFolderIdFilesHandler,
  getV2FoldersFolderIdMetaHandler,
  getV2WebhooksHandler,
  postV2WebhooksHandler,
  getV2WebhooksWebhookIdHandler,
  putV2WebhooksWebhookIdHandler,
  deleteV2WebhooksWebhookIdHandler,
  getV2TeamsTeamIdWebhooksHandler,
  getV2WebhooksWebhookIdRequestsHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/teams/:team_id/folders',
    getV2TeamsTeamIdFoldersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/folders/:folder_id/folders',
    getV2FoldersFolderIdFoldersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/folders/:folder_id/files',
    getV2FoldersFolderIdFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/folders/:folder_id/meta',
    getV2FoldersFolderIdMetaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks',
    getV2WebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/webhooks',
    postV2WebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks/:webhook_id',
    getV2WebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/webhooks/:webhook_id',
    putV2WebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/webhooks/:webhook_id',
    deleteV2WebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/teams/:team_id/webhooks',
    getV2TeamsTeamIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks/:webhook_id/requests',
    getV2WebhooksWebhookIdRequestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
