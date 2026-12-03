import { Hono } from 'hono'
import {
  getOrgHandler,
  patchOrgHandler,
  getOrgAgentsHandler,
  getOrgAgentsAgentIdHandler,
  deleteOrgAgentsAgentIdHandler,
  patchOrgAgentsAgentIdHandler,
  postOrgAgentsAgentIdUpdateHandler,
  getOrgAssetsHandler,
  postOrgAssetsBulkClearTagsHandler,
  patchOrgAssetsBulkTagsHandler,
  getOrgAssetsTopHwCsvHandler,
  getOrgAssetsTopOsCsvHandler,
  getOrgAssetsTopTagsCsvHandler,
  getOrgAssetsTopTypesCsvHandler,
  getOrgAssetsAssetIdHandler,
  deleteOrgAssetsAssetIdHandler,
  patchOrgAssetsAssetIdCommentsHandler,
  patchOrgAssetsAssetIdTagsHandler,
  getOrgKeyHandler,
  deleteOrgKeyHandler,
  patchOrgKeyRotateHandler,
  getOrgServicesHandler,
  getOrgServicesSubnetStatsCsvHandler,
  getOrgServicesTopProductsCsvHandler,
  getOrgServicesTopProtocolsCsvHandler,
  getOrgServicesTopTcpCsvHandler,
  getOrgServicesTopUdpCsvHandler,
  getOrgServicesServiceIdHandler,
  deleteOrgServicesServiceIdHandler,
  getOrgSitesHandler,
  putOrgSitesHandler,
  getOrgSitesSiteIdHandler,
  deleteOrgSitesSiteIdHandler,
  patchOrgSitesSiteIdHandler,
  putOrgSitesSiteIdImportHandler,
  putOrgSitesSiteIdImportNessusHandler,
  putOrgSitesSiteIdScanHandler,
  getOrgTasksHandler,
  getOrgTasksTaskIdHandler,
  patchOrgTasksTaskIdHandler,
  getOrgTasksTaskIdChangesHandler,
  getOrgTasksTaskIdDataHandler,
  postOrgTasksTaskIdHideHandler,
  getOrgTasksTaskIdLogHandler,
  postOrgTasksTaskIdStopHandler,
  getOrgWirelessHandler,
  getOrgWirelessWirelessIdHandler,
  deleteOrgWirelessWirelessIdHandler,
} from '../routes'

export const orgHandler = new Hono()
  .get(
    '/org',
    getOrgHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org',
    patchOrgHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/agents',
    getOrgAgentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/agents/:agent_id',
    getOrgAgentsAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/agents/:agent_id',
    deleteOrgAgentsAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/agents/:agent_id',
    patchOrgAgentsAgentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/agents/:agent_id/update',
    postOrgAgentsAgentIdUpdateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/assets',
    getOrgAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/assets/bulk/clearTags',
    postOrgAssetsBulkClearTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/assets/bulk/tags',
    patchOrgAssetsBulkTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/assets/top.hw.csv',
    getOrgAssetsTopHwCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/assets/top.os.csv',
    getOrgAssetsTopOsCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/assets/top.tags.csv',
    getOrgAssetsTopTagsCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/assets/top.types.csv',
    getOrgAssetsTopTypesCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/assets/:asset_id',
    getOrgAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/assets/:asset_id',
    deleteOrgAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/assets/:asset_id/comments',
    patchOrgAssetsAssetIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/assets/:asset_id/tags',
    patchOrgAssetsAssetIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/key',
    getOrgKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/key',
    deleteOrgKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/key/rotate',
    patchOrgKeyRotateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/services',
    getOrgServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/services/subnet.stats.csv',
    getOrgServicesSubnetStatsCsvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/services/top.products.csv',
    getOrgServicesTopProductsCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/services/top.protocols.csv',
    getOrgServicesTopProtocolsCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/services/top.tcp.csv',
    getOrgServicesTopTcpCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/services/top.udp.csv',
    getOrgServicesTopUdpCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/services/:service_id',
    getOrgServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/services/:service_id',
    deleteOrgServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/sites',
    getOrgSitesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/sites',
    putOrgSitesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/sites/:site_id',
    getOrgSitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/sites/:site_id',
    deleteOrgSitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/sites/:site_id',
    patchOrgSitesSiteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/sites/:site_id/import',
    putOrgSitesSiteIdImportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/sites/:site_id/import/nessus',
    putOrgSitesSiteIdImportNessusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/sites/:site_id/scan',
    putOrgSitesSiteIdScanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/tasks',
    getOrgTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/tasks/:task_id',
    getOrgTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/tasks/:task_id',
    patchOrgTasksTaskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/tasks/:task_id/changes',
    getOrgTasksTaskIdChangesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/tasks/:task_id/data',
    getOrgTasksTaskIdDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/tasks/:task_id/hide',
    postOrgTasksTaskIdHideHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/tasks/:task_id/log',
    getOrgTasksTaskIdLogHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/tasks/:task_id/stop',
    postOrgTasksTaskIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/wireless',
    getOrgWirelessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/wireless/:wireless_id',
    getOrgWirelessWirelessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/wireless/:wireless_id',
    deleteOrgWirelessWirelessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
