import { Hono } from 'hono'
import {
  getVaultAuthorizeServiceIdApplicationIdHandler,
  getVaultCallbackHandler,
  getVaultConnectionsHandler,
  getVaultConnectionsUnifiedApiServiceIdHandler,
  postVaultConnectionsUnifiedApiServiceIdHandler,
  deleteVaultConnectionsUnifiedApiServiceIdHandler,
  patchVaultConnectionsUnifiedApiServiceIdHandler,
  postVaultConnectionsUnifiedApiServiceIdImportHandler,
  postVaultConnectionsUnifiedApiServiceIdTokenHandler,
  getVaultConnectionsUnifiedApiServiceIdResourceConfigHandler,
  patchVaultConnectionsUnifiedApiServiceIdResourceConfigHandler,
  getVaultConsumersHandler,
  postVaultConsumersHandler,
  getVaultConsumersConsumerIdHandler,
  deleteVaultConsumersConsumerIdHandler,
  patchVaultConsumersConsumerIdHandler,
  getVaultConsumersConsumerIdStatsHandler,
  getVaultLogsHandler,
  getVaultRevokeServiceIdApplicationIdHandler,
  postVaultSessionsHandler,
} from '../routes'

export const vaultHandler = new Hono()
  .get(
    '/vault/authorize/:service_id/:application_id',
    getVaultAuthorizeServiceIdApplicationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vault/callback',
    getVaultCallbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vault/connections',
    getVaultConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vault/connections/:unified_api/:service_id',
    getVaultConnectionsUnifiedApiServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vault/connections/:unified_api/:service_id',
    postVaultConnectionsUnifiedApiServiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vault/connections/:unified_api/:service_id',
    deleteVaultConnectionsUnifiedApiServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/vault/connections/:unified_api/:service_id',
    patchVaultConnectionsUnifiedApiServiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vault/connections/:unified_api/:service_id/import',
    postVaultConnectionsUnifiedApiServiceIdImportHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vault/connections/:unified_api/:service_id/token',
    postVaultConnectionsUnifiedApiServiceIdTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    getVaultConnectionsUnifiedApiServiceIdResourceConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    patchVaultConnectionsUnifiedApiServiceIdResourceConfigHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/vault/consumers',
    getVaultConsumersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vault/consumers',
    postVaultConsumersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vault/consumers/:consumer_id',
    getVaultConsumersConsumerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vault/consumers/:consumer_id',
    deleteVaultConsumersConsumerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/vault/consumers/:consumer_id',
    patchVaultConsumersConsumerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vault/consumers/:consumer_id/stats',
    getVaultConsumersConsumerIdStatsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vault/logs',
    getVaultLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vault/revoke/:service_id/:application_id',
    getVaultRevokeServiceIdApplicationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vault/sessions',
    postVaultSessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
