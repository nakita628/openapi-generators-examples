import { Elysia, t } from 'elysia'
import {
  AssetSchema,
  AssetServiceNowSchema,
  AssetsWithCheckpointSchema,
  ServiceSchema,
  SiteSchema,
  WirelessSchema,
} from '../../components/schemas'
import { ExportModel } from './model'

export const exportModule = new Elysia()
  .model({
    Asset: AssetSchema,
    AssetServiceNow: AssetServiceNowSchema,
    AssetsWithCheckpoint: AssetsWithCheckpointSchema,
    Service: ServiceSchema,
    Site: SiteSchema,
    Wireless: WirelessSchema,
  })
  .get('/export/org/assets.cisco.csv', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportAssetsCiscoCSVQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Cisco SNTC'],
      summary: 'Cisco serial number and model name export for Cisco Smart Net Total Care Service.',
      operationId: 'exportAssetsCiscoCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/assets.csv', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportAssetsCSVQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Asset inventory as CSV',
      operationId: 'exportAssetsCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/assets.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportAssetsJSONQuery,
    response: { 200: ExportModel.exportAssetsJSONResponse200, 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Exports the asset inventory',
      operationId: 'exportAssetsJSON',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/assets.jsonl', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportAssetsJSONLQuery,
    response: { 200: ExportModel.exportAssetsJSONLResponse200, 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Asset inventory as JSON line-delimited',
      operationId: 'exportAssetsJSONL',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/assets.nmap.xml', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportAssetsNmapXMLQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Asset inventory as Nmap-style XML',
      operationId: 'exportAssetsNmapXML',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/assets.servicenow.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['ServiceNow'],
      summary: 'Export an asset inventory as CSV for ServiceNow integration',
      operationId: 'snowExportAssetsCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/assets.servicenow.json', () => { throw new Error('Not implemented') }, {
    response: { 200: ExportModel.snowExportAssetsJSONResponse200, 401: t.Void() },
    detail: {
      tags: ['ServiceNow'],
      summary: 'Exports the asset inventory as JSON',
      operationId: 'snowExportAssetsJSON',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/assets/sync/created/assets.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.splunkAssetSyncCreatedJSONQuery,
    response: { 200: 'AssetsWithCheckpoint', 401: t.Void() },
    detail: {
      tags: ['Splunk'],
      summary:
        'Exports the asset inventory in a sync-friendly manner using created_at as a checkpoint. Requires the Splunk entitlement.',
      operationId: 'splunkAssetSyncCreatedJSON',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/assets/sync/updated/assets.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.splunkAssetSyncUpdatedJSONQuery,
    response: { 200: 'AssetsWithCheckpoint', 401: t.Void() },
    detail: {
      tags: ['Splunk'],
      summary:
        'Exports the asset inventory in a sync-friendly manner using updated_at as a checkpoint. Requires the Splunk entitlement.',
      operationId: 'splunkAssetSyncUpdatedJSON',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/services.csv', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportServicesCSVQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Service inventory as CSV',
      operationId: 'exportServicesCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/services.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportServicesJSONQuery,
    response: { 200: ExportModel.exportServicesJSONResponse200, 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Service inventory as JSON',
      operationId: 'exportServicesJSON',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/services.jsonl', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportServicesJSONLQuery,
    response: { 200: ExportModel.exportServicesJSONLResponse200, 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Service inventory as JSON line-delimited',
      operationId: 'exportServicesJSONL',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/services.servicenow.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['ServiceNow'],
      summary: 'Export a service inventory as CSV for ServiceNow integration',
      operationId: 'snowExportServicesCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/sites.csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Site list as CSV',
      operationId: 'exportSitesCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/sites.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportSitesJSONQuery,
    response: { 200: ExportModel.exportSitesJSONResponse200, 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Export all sites',
      operationId: 'exportSitesJSON',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/sites.jsonl', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportSitesJSONLQuery,
    response: { 200: ExportModel.exportSitesJSONLResponse200, 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Site list as JSON line-delimited',
      operationId: 'exportSitesJSONL',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/wireless.csv', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportWirelessCSVQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Wireless inventory as CSV',
      operationId: 'exportWirelessCSV',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/wireless.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportWirelessJSONQuery,
    response: { 200: ExportModel.exportWirelessJSONResponse200, 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Wireless inventory as JSON',
      operationId: 'exportWirelessJSON',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/export/org/wireless.jsonl', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportModel.exportWirelessJSONLQuery,
    response: { 200: ExportModel.exportWirelessJSONLResponse200, 401: t.Void() },
    detail: {
      tags: ['Export'],
      summary: 'Wireless inventory as JSON line-delimited',
      operationId: 'exportWirelessJSONL',
      security: [{ bearerAuth: [] }],
    },
  })
