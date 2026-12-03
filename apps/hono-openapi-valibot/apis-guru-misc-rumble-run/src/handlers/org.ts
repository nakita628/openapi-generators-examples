import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  URLSchema,
  WirelessSchema,
  LicenseExpiredErrorResponse,
  NotFoundErrorResponse,
  ProcessingErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const orgHandler = new Hono()
  .get(
    '/org',
    describeRoute({
      operationId: 'getOrganization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'organization details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get organization details',
      tags: ['Organization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org',
    describeRoute({
      operationId: 'updateOrganization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'organization details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update organization details',
      tags: ['Organization'],
    }),
    validator('json', OrgOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/agents',
    describeRoute({
      operationId: 'getAgents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AgentSchema)) } },
          description: 'array of agents',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all agents',
      tags: ['Organization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/agents/:agent_id',
    describeRoute({
      operationId: 'getAgent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AgentSchema) } },
          description: 'agent details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get details for a single agent',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/agents/:agent_id',
    describeRoute({
      operationId: 'removeAgent',
      responses: {
        '204': { description: 'empty response' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove and uninstall an agent',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/agents/:agent_id',
    describeRoute({
      operationId: 'updateAgentSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AgentSchema) } },
          description: 'agent details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update the site associated with agent',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', AgentSiteIDSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/agents/:agent_id/update',
    describeRoute({
      operationId: 'upgradeAgent',
      responses: {
        '204': { description: 'empty response' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Force an agent to update and restart',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/assets',
    describeRoute({
      operationId: 'getAssets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssetSchema)) } },
          description: 'array of assets',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all assets',
      tags: ['Organization'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/assets/bulk/clearTags',
    describeRoute({
      operationId: 'clearBulkAssetTags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: { $ref: '#/components/responses/StatusMessage' } },
          },
          description: 'status message',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Clear all tags across multiple assets based on a search query',
      tags: ['Organization'],
    }),
    validator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/bulk/tags',
    describeRoute({
      operationId: 'updateBulkAssetTags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: { $ref: '#/components/responses/StatusMessage' } },
          },
          description: 'status message',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update tags across multiple assets based on a search query',
      tags: ['Organization'],
    }),
    validator('json', AssetTagsWithSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/assets/top.hw.csv',
    describeRoute({
      operationId: 'exportAssetTopHWCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'top asset hardware platforms and counts as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Top asset hardware products as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/assets/top.os.csv',
    describeRoute({
      operationId: 'exportAssetTopOSCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'top operating systems and counts as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Top asset operating systems as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/assets/top.tags.csv',
    describeRoute({
      operationId: 'exportAssetTopTagsCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'top asset tags and counts as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Top asset tags as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/assets/top.types.csv',
    describeRoute({
      operationId: 'exportAssetTopTypesCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'top asset types and counts as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Top asset types as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/assets/:asset_id',
    describeRoute({
      operationId: 'getAsset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetSchema) } },
          description: 'asset details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get asset details',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/assets/:asset_id',
    describeRoute({
      operationId: 'removeAsset',
      responses: {
        '204': { description: 'empty response' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove an asset',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/comments',
    describeRoute({
      operationId: 'updateAssetComments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetSchema) } },
          description: 'asset details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update asset comments',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', AssetCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/assets/:asset_id/tags',
    describeRoute({
      operationId: 'updateAssetTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetSchema) } },
          description: 'asset details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update asset tags',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', AssetTagsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/key',
    describeRoute({
      operationId: 'getKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APIKeySchema) } },
          description: 'api key details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get API key details',
      tags: ['Organization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/key',
    describeRoute({
      operationId: 'removeKey',
      responses: { '204': { description: 'empty response' }, '401': UnauthorizedErrorResponse },
      security: [{ bearerAuth: [] }],
      summary: 'Remove the current API key',
      tags: ['Organization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/key/rotate',
    describeRoute({
      operationId: 'rotateKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APIKeySchema) } },
          description: 'api key details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Rotate the API key secret and return the updated key',
      tags: ['Organization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services',
    describeRoute({
      operationId: 'getServices',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ServiceSchema)) } },
          description: 'array of services',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all services',
      tags: ['Organization'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services/subnet.stats.csv',
    describeRoute({
      operationId: 'exportSubnetUtilizationStatsCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'subnet utilization stats as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Subnet utilization statistics as as CSV',
      tags: ['Export'],
    }),
    validator('query', v.partial(v.object({ mask: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services/top.products.csv',
    describeRoute({
      operationId: 'exportServicesTopProductsCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'top service products and counts as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Top service products as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services/top.protocols.csv',
    describeRoute({
      operationId: 'exportServicesTopProtocolsCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'top service protocols and counts as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Top service protocols as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services/top.tcp.csv',
    describeRoute({
      operationId: 'exportServicesTopTCPCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'top TCP services and counts as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Top TCP services as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services/top.udp.csv',
    describeRoute({
      operationId: 'exportServicesTopUDPCSV',
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(v.file()) } },
          description: 'top UDP services and counts as csv',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Top UDP services as CSV',
      tags: ['Export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/services/:service_id',
    describeRoute({
      operationId: 'getService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: 'service details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get service details',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        service_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/services/:service_id',
    describeRoute({
      operationId: 'removeService',
      responses: {
        '204': { description: 'empty response' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove a service',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        service_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/sites',
    describeRoute({
      operationId: 'getSites',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SiteSchema)) } },
          description: 'array of sites',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all sites',
      tags: ['Organization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites',
    describeRoute({
      operationId: 'createSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: 'site details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new site',
      tags: ['Organization'],
    }),
    validator('json', SiteOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/sites/:site_id',
    describeRoute({
      operationId: 'getSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: 'site details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get site details',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/sites/:site_id',
    describeRoute({
      operationId: 'removeSite',
      responses: {
        '204': { description: 'empty response' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove a site and associated assets',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/sites/:site_id',
    describeRoute({
      operationId: 'updateSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: 'site details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update a site definition',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', SiteOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import',
    describeRoute({
      operationId: 'importScanData',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'import task',
        },
        '401': UnauthorizedErrorResponse,
        '403': LicenseExpiredErrorResponse,
        '404': NotFoundErrorResponse,
        '500': ProcessingErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Import a scan data file into a site',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/import/nessus',
    describeRoute({
      operationId: 'importNessusScanData',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'import task',
        },
        '401': UnauthorizedErrorResponse,
        '403': LicenseExpiredErrorResponse,
        '404': NotFoundErrorResponse,
        '500': ProcessingErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Import a Nessus scan data file into a site',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/sites/:site_id/scan',
    describeRoute({
      operationId: 'createScan',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'a created scan task',
        },
        '401': UnauthorizedErrorResponse,
        '403': LicenseExpiredErrorResponse,
        '404': NotFoundErrorResponse,
        '500': ProcessingErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a scan task for a given site',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks',
    describeRoute({
      operationId: 'getTasks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TaskSchema)) } },
          description: 'array of tasks',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all tasks (last 1000)',
      tags: ['Organization'],
    }),
    validator('query', v.partial(v.object({ status: v.string(), search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id',
    describeRoute({
      operationId: 'getTask',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'task details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get task details',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/tasks/:task_id',
    describeRoute({
      operationId: 'updateTask',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'task details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update task parameters',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/changes',
    describeRoute({
      operationId: 'getTaskChangeReport',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(URLSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Returns a temporary task change report data url',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/data',
    describeRoute({
      operationId: 'getTaskScanData',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(URLSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Returns a temporary task scan data url',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/tasks/:task_id/hide',
    describeRoute({
      operationId: 'hideTask',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(TaskSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Signal that a completed task should be hidden',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/tasks/:task_id/log',
    describeRoute({
      operationId: 'getTaskLog',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(URLSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Returns a temporary task log data url',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/tasks/:task_id/stop',
    describeRoute({
      operationId: 'stopTask',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(TaskSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary:
        'Signal that a task should be stopped or canceledThis will also remove recurring and scheduled tasks',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/wireless',
    describeRoute({
      operationId: 'getWirelessLANs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(WirelessSchema)) } },
          description: 'array of wireless LANs',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all wireless LANs',
      tags: ['Organization'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/wireless/:wireless_id',
    describeRoute({
      operationId: 'getWirelessLAN',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessSchema) } },
          description: 'wireless details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get wireless LAN details',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        wireless_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/wireless/:wireless_id',
    describeRoute({
      operationId: 'removeWirelessLAN',
      responses: {
        '204': { description: 'empty response' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove a wireless LAN',
      tags: ['Organization'],
    }),
    validator(
      'param',
      v.object({
        wireless_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
