import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  APIKeySchema,
  APIKeyOptionsSchema,
  AgentSchema,
  CredentialSchema,
  CredentialOptionsSchema,
  EventSchema,
  GroupSchema,
  GroupMappingSchema,
  GroupPostSchema,
  GroupPutSchema,
  LicenseSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  ScanTemplateSchema,
  ScanTemplateOptionsSchema,
  SiteSchema,
  TaskSchema,
  UserSchema,
  UserInviteOptionsSchema,
  UserOptionsSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/agents',
    describeRoute({
      operationId: 'getAccountAgents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AgentSchema)) } },
          description: 'array of tasks',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all agents across all organizations',
      tags: ['Account'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/credentials',
    describeRoute({
      operationId: 'getAccountCredentials',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CredentialSchema)) } },
          description: 'array of credentials',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all account credentials',
      tags: ['Account'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/credentials',
    describeRoute({
      operationId: 'createAccountCredential',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CredentialSchema) } },
          description: 'credential details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new credential',
      tags: ['Account'],
    }),
    validator('json', CredentialOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/credentials/:credential_id',
    describeRoute({
      operationId: 'getAccountCredential',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CredentialSchema) } },
          description: 'credential details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get credential details',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        credential_id: v.pipe(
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
    '/account/credentials/:credential_id',
    describeRoute({
      operationId: 'removeAccountCredential',
      responses: {
        '204': { description: 'empty response' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove this credential',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        credential_id: v.pipe(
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
    '/account/events.json',
    describeRoute({
      operationId: 'exportEventsJSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(EventSchema)) } },
          description: 'filtered event results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'System event log as JSON',
      tags: ['Account'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/events.jsonl',
    describeRoute({
      operationId: 'exportEventsJSONL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(EventSchema)) } },
          description: 'filtered event results',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'System event log as JSON line-delimited',
      tags: ['Account'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/groups',
    describeRoute({
      operationId: 'getAccountGroups',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GroupSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all groups',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/groups',
    describeRoute({
      operationId: 'updateAccountGroup',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GroupSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update an existing group',
      tags: ['Account'],
    }),
    validator('json', GroupPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/groups',
    describeRoute({
      operationId: 'createAccountGroup',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GroupSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new group',
      tags: ['Account'],
    }),
    validator('json', GroupPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/groups/:group_id',
    describeRoute({
      operationId: 'getAccountGroup',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GroupSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get group details',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        group_id: v.pipe(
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
    '/account/groups/:group_id',
    describeRoute({
      operationId: 'removeAccountGroup',
      responses: { '204': { description: 'empty response' }, '401': UnauthorizedErrorResponse },
      security: [{ bearerAuth: [] }],
      summary: 'Remove this group',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        group_id: v.pipe(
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
    '/account/keys',
    describeRoute({
      operationId: 'getAccountKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(APIKeySchema)) } },
          description: 'array of keys',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all active API keys',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/keys',
    describeRoute({
      operationId: 'createAccountKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APIKeySchema) } },
          description: 'key details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new key',
      tags: ['Account'],
    }),
    validator('json', APIKeyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/keys/:key_id',
    describeRoute({
      operationId: 'getAccountKey',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(APIKeySchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get key details',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        key_id: v.pipe(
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
    '/account/keys/:key_id',
    describeRoute({
      operationId: 'removeAccountKey',
      responses: { '204': { description: 'empty response' }, '401': UnauthorizedErrorResponse },
      security: [{ bearerAuth: [] }],
      summary: 'Remove this key',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        key_id: v.pipe(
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
    '/account/keys/:key_id/rotate',
    describeRoute({
      operationId: 'rotateAccountKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APIKeySchema) } },
          description: 'key details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Rotates the key secret',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        key_id: v.pipe(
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
    '/account/license',
    describeRoute({
      operationId: 'getAccountLicense',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(LicenseSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get license details',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/orgs',
    describeRoute({
      operationId: 'getAccountOrganizations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(OrganizationSchema)) } },
          description: 'array of organizations',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all organization details',
      tags: ['Account'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/orgs',
    describeRoute({
      operationId: 'createAccountOrganization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'organization details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new organization',
      tags: ['Account'],
    }),
    validator('json', OrgOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/orgs/:org_id',
    describeRoute({
      operationId: 'getAccountOrganization',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(OrganizationSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get organization details',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        org_id: v.pipe(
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
    '/account/orgs/:org_id',
    describeRoute({
      operationId: 'removeAccountOrganization',
      responses: { '204': { description: 'empty response' }, '401': UnauthorizedErrorResponse },
      security: [{ bearerAuth: [] }],
      summary: 'Remove this organization',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        org_id: v.pipe(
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
    '/account/orgs/:org_id',
    describeRoute({
      operationId: 'updateAccountOrganization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'organization details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update organization details',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', OrgOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/orgs/:org_id/exportToken',
    describeRoute({
      operationId: 'deleteAccountOrganizationExportToken',
      responses: { '204': { description: 'empty response' }, '401': UnauthorizedErrorResponse },
      security: [{ bearerAuth: [] }],
      summary: 'Removes the export token from the specified organization',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        org_id: v.pipe(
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
    '/account/orgs/:org_id/exportToken/rotate',
    describeRoute({
      operationId: 'rotateAccountOrganizationExportToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'organization details',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Rotates the organization export token and returns the updated organization',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        org_id: v.pipe(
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
    '/account/sites',
    describeRoute({
      operationId: 'getAccountSites',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SiteSchema)) } },
          description: 'array of sites',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all sites details across all organizations',
      tags: ['Account'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sso/groups',
    describeRoute({
      operationId: 'getAccountGroupMappings',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GroupMappingSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all SSO group mappings',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/sso/groups',
    describeRoute({
      operationId: 'updateAccountGroupMapping',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GroupMappingSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update an existing SSO group mapping',
      tags: ['Account'],
    }),
    validator('json', GroupMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/sso/groups',
    describeRoute({
      operationId: 'createAccountGroupMapping',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GroupMappingSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new SSO group mapping',
      tags: ['Account'],
    }),
    validator('json', GroupMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/sso/groups/:group_mapping_id',
    describeRoute({
      operationId: 'getAccountGroupMapping',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GroupMappingSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get SSO group mapping details',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        group_mapping_id: v.pipe(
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
    '/account/sso/groups/:group_mapping_id',
    describeRoute({
      operationId: 'removeAccountGroupMapping',
      responses: { '204': { description: 'empty response' }, '401': UnauthorizedErrorResponse },
      security: [{ bearerAuth: [] }],
      summary: 'Remove this SSO group mapping',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        group_mapping_id: v.pipe(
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
    '/account/tasks',
    describeRoute({
      operationId: 'getAccountTasks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TaskSchema)) } },
          description: 'array of tasks',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all task details across all organizations (up to 1000)',
      tags: ['Account'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks/templates',
    describeRoute({
      operationId: 'getAccountScanTemplates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ScanTemplateSchema)) } },
          description: 'array of scan templates',
        },
        '401': UnauthorizedErrorResponse,
        '422': { description: 'failed to parse search string' },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all scan templates across all organizations (up to 1000)',
      tags: ['Account'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/tasks/templates',
    describeRoute({
      operationId: 'updateAccountScanTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScanTemplateSchema) } },
          description: 'scan template',
        },
        '400': { description: 'invalid request body' },
        '401': UnauthorizedErrorResponse,
        '404': { description: 'scan template or permissions not found' },
        '422': { description: 'invalid request body' },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update scan template',
      tags: ['Account'],
    }),
    validator('json', ScanTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/tasks/templates',
    describeRoute({
      operationId: 'createAccountScanTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScanTemplateSchema) } },
          description: 'scan template',
        },
        '400': { description: 'invalid request body' },
        '401': UnauthorizedErrorResponse,
        '422': { description: 'invalid request body' },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new scan template',
      tags: ['Account'],
    }),
    validator('json', ScanTemplateOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/tasks/templates/:scan_template_id',
    describeRoute({
      operationId: 'getAccountScanTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScanTemplateSchema) } },
          description: 'scan template',
        },
        '401': UnauthorizedErrorResponse,
        '404': { description: 'scan template not found' },
        '422': { description: 'invalid scan template id' },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get scan template details',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        scan_template_id: v.pipe(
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
    '/account/tasks/templates/:scan_template_id',
    describeRoute({
      operationId: 'removeAccountScanTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScanTemplateSchema) } },
          description: 'scan template',
        },
        '401': UnauthorizedErrorResponse,
        '404': { description: 'scan template not found' },
        '422': { description: 'invalid request' },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Remove scan template',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        scan_template_id: v.pipe(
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
    '/account/users',
    describeRoute({
      operationId: 'getAccountUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(UserSchema)) } },
          description: 'array of users',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get all users',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/users',
    describeRoute({
      operationId: 'createAccountUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'key details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new user account',
      tags: ['Account'],
    }),
    validator('json', UserOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/users/invite',
    describeRoute({
      operationId: 'createAccountUserInvite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'key details',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a new user account and send an email invite',
      tags: ['Account'],
    }),
    validator('json', UserInviteOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/users/:user_id',
    describeRoute({
      operationId: 'getAccountUser',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(UserSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get user details',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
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
    '/account/users/:user_id',
    describeRoute({
      operationId: 'removeAccountUser',
      responses: { '204': { description: 'empty response' }, '401': UnauthorizedErrorResponse },
      security: [{ bearerAuth: [] }],
      summary: 'Remove this user',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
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
    '/account/users/:user_id',
    describeRoute({
      operationId: 'updateAccountUser',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(UserSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: "Update a user's details",
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UserOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/users/:user_id/resetLockout',
    describeRoute({
      operationId: 'resetAccountUserLockout',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(UserSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: "Resets the user's lockout status",
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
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
    '/account/users/:user_id/resetMFA',
    describeRoute({
      operationId: 'resetAccountUserMFA',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(UserSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: "Resets the user's MFA tokens",
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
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
    '/account/users/:user_id/resetPassword',
    describeRoute({
      operationId: 'resetAccountUserPassword',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(UserSchema) } },
          description: 'Automatically created',
        },
        '401': UnauthorizedErrorResponse,
      },
      security: [{ bearerAuth: [] }],
      summary: 'Sends the user a password reset email',
      tags: ['Account'],
    }),
    validator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
