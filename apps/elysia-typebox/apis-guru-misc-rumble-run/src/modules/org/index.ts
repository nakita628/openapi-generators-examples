import { Elysia, t } from 'elysia'
import {
  APIKeySchema,
  AgentSchema,
  AgentSiteIDSchema,
  AssetSchema,
  AssetCommentsSchema,
  AssetTagsSchema,
  AssetTagsWithSearchSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  SearchSchema,
  ServiceSchema,
  SiteSchema,
  SiteOptionsSchema,
  TaskSchema,
  WirelessSchema,
} from '../../components/schemas'
import { OrgModel } from './model'

export const org = new Elysia()
  .model({
    APIKey: APIKeySchema,
    Agent: AgentSchema,
    AgentSiteID: AgentSiteIDSchema,
    Asset: AssetSchema,
    AssetComments: AssetCommentsSchema,
    AssetTags: AssetTagsSchema,
    AssetTagsWithSearch: AssetTagsWithSearchSchema,
    OrgOptions: OrgOptionsSchema,
    Organization: OrganizationSchema,
    Search: SearchSchema,
    Service: ServiceSchema,
    Site: SiteSchema,
    SiteOptions: SiteOptionsSchema,
    Task: TaskSchema,
    Wireless: WirelessSchema,
  })
  .get('/org', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Organization', 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get organization details',
      operationId: 'getOrganization',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/org', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrgOptions',
    response: { 200: 'Organization', 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Update organization details',
      operationId: 'updateOrganization',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/agents', () => { throw new Error('Not implemented') }, {
    response: { 200: OrgModel.getAgentsResponse200, 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get all agents',
      operationId: 'getAgents',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/agents/:agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getAgentParams,
    response: { 200: 'Agent', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get details for a single agent',
      operationId: 'getAgent',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/org/agents/:agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.removeAgentParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Remove and uninstall an agent',
      operationId: 'removeAgent',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/org/agents/:agent_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.updateAgentSiteParams,
    body: 'AgentSiteID',
    response: { 200: 'Agent', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Update the site associated with agent',
      operationId: 'updateAgentSite',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/org/agents/:agent_id/update', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.upgradeAgentParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Force an agent to update and restart',
      operationId: 'upgradeAgent',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrgModel.getAssetsQuery,
    response: { 200: OrgModel.getAssetsResponse200, 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get all assets',
      operationId: 'getAssets',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/org/assets/bulk/clearTags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Search',
    response: { 200: OrgModel.clearBulkAssetTagsResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Clear all tags across multiple assets based on a search query',
      operationId: 'clearBulkAssetTags',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/org/assets/bulk/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetTagsWithSearch',
    response: { 200: OrgModel.updateBulkAssetTagsResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Update tags across multiple assets based on a search query',
      operationId: 'updateBulkAssetTags',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/assets/top.hw.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Top asset hardware products as CSV',
      operationId: 'exportAssetTopHWCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/assets/top.os.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Top asset operating systems as CSV',
      operationId: 'exportAssetTopOSCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/assets/top.tags.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Top asset tags as CSV',
      operationId: 'exportAssetTopTagsCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/assets/top.types.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Top asset types as CSV',
      operationId: 'exportAssetTopTypesCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getAssetParams,
    response: { 200: 'Asset', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get asset details',
      operationId: 'getAsset',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/org/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.removeAssetParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Remove an asset',
      operationId: 'removeAsset',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/org/assets/:asset_id/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.updateAssetCommentsParams,
    body: 'AssetComments',
    response: { 200: 'Asset', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Update asset comments',
      operationId: 'updateAssetComments',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/org/assets/:asset_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.updateAssetTagsParams,
    body: 'AssetTags',
    response: { 200: 'Asset', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Update asset tags',
      operationId: 'updateAssetTags',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIKey', 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get API key details',
      operationId: 'getKey',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/org/key', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Remove the current API key',
      operationId: 'removeKey',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/org/key/rotate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIKey', 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Rotate the API key secret and return the updated key',
      operationId: 'rotateKey',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrgModel.getServicesQuery,
    response: { 200: OrgModel.getServicesResponse200, 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get all services',
      operationId: 'getServices',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/services/subnet.stats.csv', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrgModel.exportSubnetUtilizationStatsCSVQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Subnet utilization statistics as as CSV',
      operationId: 'exportSubnetUtilizationStatsCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/services/top.products.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Top service products as CSV',
      operationId: 'exportServicesTopProductsCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/services/top.protocols.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Top service protocols as CSV',
      operationId: 'exportServicesTopProtocolsCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/services/top.tcp.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Top TCP services as CSV',
      operationId: 'exportServicesTopTCPCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/services/top.udp.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Top UDP services as CSV',
      operationId: 'exportServicesTopUDPCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/services/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getServiceParams,
    response: { 200: 'Service', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get service details',
      operationId: 'getService',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/org/services/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.removeServiceParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Remove a service',
      operationId: 'removeService',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/sites', () => { throw new Error('Not implemented') }, {
    response: { 200: OrgModel.getSitesResponse200, 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get all sites',
      operationId: 'getSites',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/org/sites', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SiteOptions',
    response: { 200: 'Site', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Create a new site',
      operationId: 'createSite',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/sites/:site_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getSiteParams,
    response: { 200: 'Site', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get site details',
      operationId: 'getSite',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/org/sites/:site_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.removeSiteParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Remove a site and associated assets',
      operationId: 'removeSite',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/org/sites/:site_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.updateSiteParams,
    body: 'SiteOptions',
    response: { 200: 'Site', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Update a site definition',
      operationId: 'updateSite',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/org/sites/:site_id/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.importScanDataParams,
    body: OrgModel.importScanDataBody,
    response: { 200: 'Task', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Import a scan data file into a site',
      operationId: 'importScanData',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/org/sites/:site_id/import/nessus', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.importNessusScanDataParams,
    body: OrgModel.importNessusScanDataBody,
    response: { 200: 'Task', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Import a Nessus scan data file into a site',
      operationId: 'importNessusScanData',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/org/sites/:site_id/scan', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.createScanParams,
    response: { 200: 'Task', 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Create a scan task for a given site',
      operationId: 'createScan',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrgModel.getTasksQuery,
    response: { 200: OrgModel.getTasksResponse200, 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get all tasks (last 1000)',
      operationId: 'getTasks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getTaskParams,
    response: { 200: 'Task', 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get task details',
      operationId: 'getTask',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/org/tasks/:task_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.updateTaskParams,
    body: 'Task',
    response: { 200: 'Task', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Update task parameters',
      operationId: 'updateTask',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/tasks/:task_id/changes', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getTaskChangeReportParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Returns a temporary task change report data url',
      operationId: 'getTaskChangeReport',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/tasks/:task_id/data', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getTaskScanDataParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Returns a temporary task scan data url',
      operationId: 'getTaskScanData',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/org/tasks/:task_id/hide', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.hideTaskParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Signal that a completed task should be hidden',
      operationId: 'hideTask',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/tasks/:task_id/log', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getTaskLogParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Returns a temporary task log data url',
      operationId: 'getTaskLog',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/org/tasks/:task_id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.stopTaskParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary:
        'Signal that a task should be stopped or canceledThis will also remove recurring and scheduled tasks',
      operationId: 'stopTask',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/wireless', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrgModel.getWirelessLANsQuery,
    response: { 200: OrgModel.getWirelessLANsResponse200, 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get all wireless LANs',
      operationId: 'getWirelessLANs',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/org/wireless/:wireless_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getWirelessLANParams,
    response: { 200: 'Wireless', 401: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Get wireless LAN details',
      operationId: 'getWirelessLAN',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/org/wireless/:wireless_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.removeWirelessLANParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organization'],
      summary: 'Remove a wireless LAN',
      operationId: 'removeWirelessLAN',
      security: [{ bearerAuth: [] }],
    },
  })
