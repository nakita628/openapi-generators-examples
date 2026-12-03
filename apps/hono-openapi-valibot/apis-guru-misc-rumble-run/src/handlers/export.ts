import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AssetSchema,
  AssetServiceNowSchema,
  AssetsWithCheckpointSchema,
  ServiceSchema,
  SiteSchema,
  WirelessSchema,
  UnauthorizedErrorResponse,
} from '../components'

export const exportHandler = new Hono()
  .get(
    '/export/org/assets.cisco.csv',
    describeRoute({
      operationId: 'exportAssetsCiscoCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Cisco serial number and model name export for Cisco Smart Net Total Care Service.',
      tags: ['Cisco SNTC'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.csv',
    describeRoute({
      operationId: 'exportAssetsCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Asset inventory as CSV',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.json',
    describeRoute({
      operationId: 'exportAssetsJSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssetSchema)) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Exports the asset inventory',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.jsonl',
    describeRoute({
      operationId: 'exportAssetsJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.file()) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Asset inventory as JSON line-delimited',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.nmap.xml',
    describeRoute({
      operationId: 'exportAssetsNmapXML',
      responses: {
        '200': {
          content: { 'text/xml': { schema: resolver(v.file()) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Asset inventory as Nmap-style XML',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.servicenow.csv',
    describeRoute({
      operationId: 'snowExportAssetsCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'asset export',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Export an asset inventory as CSV for ServiceNow integration',
      tags: ['ServiceNow'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.servicenow.json',
    describeRoute({
      operationId: 'snowExportAssetsJSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssetServiceNowSchema)) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Exports the asset inventory as JSON',
      tags: ['ServiceNow'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets/sync/created/assets.json',
    describeRoute({
      operationId: 'splunkAssetSyncCreatedJSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetsWithCheckpointSchema) } },
          description: 'filtered asset results with a checkpoint wrapper',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary:
        'Exports the asset inventory in a sync-friendly manner using created_at as a checkpoint. Requires the Splunk entitlement.',
      tags: ['Splunk'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          fields: v.string(),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets/sync/updated/assets.json',
    describeRoute({
      operationId: 'splunkAssetSyncUpdatedJSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetsWithCheckpointSchema) } },
          description: 'filtered asset results with a checkpoint wrapper',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary:
        'Exports the asset inventory in a sync-friendly manner using updated_at as a checkpoint. Requires the Splunk entitlement.',
      tags: ['Splunk'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          fields: v.string(),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.csv',
    describeRoute({
      operationId: 'exportServicesCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'filtered service results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Service inventory as CSV',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.json',
    describeRoute({
      operationId: 'exportServicesJSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ServiceSchema)) } },
          description: 'filtered service results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Service inventory as JSON',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.jsonl',
    describeRoute({
      operationId: 'exportServicesJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.file()) } },
          description: 'filtered service results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Service inventory as JSON line-delimited',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.servicenow.csv',
    describeRoute({
      operationId: 'snowExportServicesCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'services export',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Export a service inventory as CSV for ServiceNow integration',
      tags: ['ServiceNow'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/sites.csv',
    describeRoute({
      operationId: 'exportSitesCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'all sites',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Site list as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/sites.json',
    describeRoute({
      operationId: 'exportSitesJSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SiteSchema)) } },
          description: 'all sites',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Export all sites',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/sites.jsonl',
    describeRoute({
      operationId: 'exportSitesJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.file()) } },
          description: 'all sites',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Site list as JSON line-delimited',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.csv',
    describeRoute({
      operationId: 'exportWirelessCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'filtered wireless results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Wireless inventory as CSV',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.json',
    describeRoute({
      operationId: 'exportWirelessJSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(WirelessSchema)) } },
          description: 'filtered wireless results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Wireless inventory as JSON',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.jsonl',
    describeRoute({
      operationId: 'exportWirelessJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.file()) } },
          description: 'filtered wireless results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Wireless inventory as JSON line-delimited',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
