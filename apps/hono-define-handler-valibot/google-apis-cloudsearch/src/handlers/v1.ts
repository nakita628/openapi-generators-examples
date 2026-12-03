import { Hono } from 'hono'
import {
  postV1DebugNameItemsSearchByViewUrlHandler,
  postV1DebugNameCheckAccessHandler,
  getV1DebugParentItemsForunmappedidentityHandler,
  getV1DebugParentUnmappedidsHandler,
  getV1IndexingNameHandler,
  deleteV1IndexingNameHandler,
  getV1IndexingNameItemsHandler,
  postV1IndexingNameItemsDeleteQueueItemsHandler,
  postV1IndexingNameItemsPollHandler,
  postV1IndexingNameItemsUnreserveHandler,
  getV1IndexingNameSchemaHandler,
  putV1IndexingNameSchemaHandler,
  deleteV1IndexingNameSchemaHandler,
  postV1IndexingNameIndexHandler,
  postV1IndexingNamePushHandler,
  postV1IndexingNameUploadHandler,
  postV1MediaResourceNameHandler,
  postV1QuerySearchHandler,
  getV1QuerySourcesHandler,
  postV1QuerySuggestHandler,
  getV1SettingsCustomerHandler,
  patchV1SettingsCustomerHandler,
  getV1SettingsDatasourcesHandler,
  postV1SettingsDatasourcesHandler,
  getV1SettingsSearchapplicationsHandler,
  postV1SettingsSearchapplicationsHandler,
  getV1SettingsNameHandler,
  putV1SettingsNameHandler,
  deleteV1SettingsNameHandler,
  patchV1SettingsNameHandler,
  postV1SettingsNameResetHandler,
  getV1StatsIndexHandler,
  getV1StatsIndexNameHandler,
  getV1StatsQueryHandler,
  getV1StatsQueryNameHandler,
  getV1StatsSearchapplicationHandler,
  getV1StatsSessionHandler,
  getV1StatsSessionNameHandler,
  getV1StatsUserHandler,
  getV1StatsUserNameHandler,
  getV1NameHandler,
  getV1NameLroHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/debug/:name/items:searchByViewUrl',
    postV1DebugNameItemsSearchByViewUrlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/debug/:name:checkAccess',
    postV1DebugNameCheckAccessHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/debug/:parent/items:forunmappedidentity',
    getV1DebugParentItemsForunmappedidentityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/debug/:parent/unmappedids',
    getV1DebugParentUnmappedidsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indexing/:name',
    getV1IndexingNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/indexing/:name',
    deleteV1IndexingNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indexing/:name/items',
    getV1IndexingNameItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/indexing/:name/items:deleteQueueItems',
    postV1IndexingNameItemsDeleteQueueItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/indexing/:name/items:poll',
    postV1IndexingNameItemsPollHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/indexing/:name/items:unreserve',
    postV1IndexingNameItemsUnreserveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indexing/:name/schema',
    getV1IndexingNameSchemaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/indexing/:name/schema',
    putV1IndexingNameSchemaHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/indexing/:name/schema',
    deleteV1IndexingNameSchemaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/indexing/:name:index',
    postV1IndexingNameIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/indexing/:name:push',
    postV1IndexingNamePushHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/indexing/:name:upload',
    postV1IndexingNameUploadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/media/:resourceName',
    postV1MediaResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/query/search',
    postV1QuerySearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/query/sources',
    getV1QuerySourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/query/suggest',
    postV1QuerySuggestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/settings/customer',
    getV1SettingsCustomerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/settings/customer',
    patchV1SettingsCustomerHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/settings/datasources',
    getV1SettingsDatasourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/settings/datasources',
    postV1SettingsDatasourcesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/settings/searchapplications',
    getV1SettingsSearchapplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/settings/searchapplications',
    postV1SettingsSearchapplicationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/settings/:name',
    getV1SettingsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/settings/:name',
    putV1SettingsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/settings/:name',
    deleteV1SettingsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/settings/:name',
    patchV1SettingsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/settings/:name:reset',
    postV1SettingsNameResetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/index',
    getV1StatsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/index/:name',
    getV1StatsIndexNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/query',
    getV1StatsQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/query/:name',
    getV1StatsQueryNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/searchapplication',
    getV1StatsSearchapplicationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/session',
    getV1StatsSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/session/:name',
    getV1StatsSessionNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/user',
    getV1StatsUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/user/:name',
    getV1StatsUserNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/lro',
    getV1NameLroHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
