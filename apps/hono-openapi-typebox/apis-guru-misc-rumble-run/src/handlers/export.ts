import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssetSchema,
  AssetServiceNowSchema,
  AssetsWithCheckpointSchema,
  ServiceSchema,
  SiteSchema,
  WirelessSchema,
  UnauthorizedErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const exportHandler = new Hono()
  .get(
    '/export/org/assets.cisco.csv',
    describeRoute({
      operationId: 'exportAssetsCiscoCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Cisco serial number and model name export for Cisco Smart Net Total Care Service.',
      tags: ['Cisco SNTC'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.csv',
    describeRoute({
      operationId: 'exportAssetsCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Asset inventory as CSV',
      tags: ['Export'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.json',
    describeRoute({
      operationId: 'exportAssetsJSON',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AssetSchema))) },
          },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Exports the asset inventory',
      tags: ['Export'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.jsonl',
    describeRoute({
      operationId: 'exportAssetsJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Asset inventory as JSON line-delimited',
      tags: ['Export'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.nmap.xml',
    describeRoute({
      operationId: 'exportAssetsNmapXML',
      responses: {
        '200': {
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'filtered asset results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Asset inventory as Nmap-style XML',
      tags: ['Export'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/assets.servicenow.csv',
    describeRoute({
      operationId: 'snowExportAssetsCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetServiceNowSchema))),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetsWithCheckpointSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetsWithCheckpointSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'filtered service results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Service inventory as CSV',
      tags: ['Export'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.json',
    describeRoute({
      operationId: 'exportServicesJSON',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ServiceSchema))) },
          },
          description: 'filtered service results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Service inventory as JSON',
      tags: ['Export'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.jsonl',
    describeRoute({
      operationId: 'exportServicesJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'filtered service results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Service inventory as JSON line-delimited',
      tags: ['Export'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/services.servicenow.csv',
    describeRoute({
      operationId: 'snowExportServicesCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SiteSchema))) },
          },
          description: 'all sites',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Export all sites',
      tags: ['Export'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/sites.jsonl',
    describeRoute({
      operationId: 'exportSitesJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'all sites',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Site list as JSON line-delimited',
      tags: ['Export'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.csv',
    describeRoute({
      operationId: 'exportWirelessCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'filtered wireless results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Wireless inventory as CSV',
      tags: ['Export'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.json',
    describeRoute({
      operationId: 'exportWirelessJSON',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WirelessSchema))),
            },
          },
          description: 'filtered wireless results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Wireless inventory as JSON',
      tags: ['Export'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/org/wireless.jsonl',
    describeRoute({
      operationId: 'exportWirelessJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'filtered wireless results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Wireless inventory as JSON line-delimited',
      tags: ['Export'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ search: Type.Optional(Type.String()), fields: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
