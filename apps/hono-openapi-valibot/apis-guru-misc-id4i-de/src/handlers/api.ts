import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddApiKeyPrivilegeRequestSchema,
  AddPartnerRequestSchema,
  ApiErrorSchema,
  ApiKeyChangeRequestSchema,
  ApiKeyCreationRequestSchema,
  ApiKeyPresentationSchema,
  AppInfoPresentationSchema,
  BillingPositionSchema,
  ChangeRoleRequestSchema,
  CreateCollectionRequestSchema,
  CreateGuidRequestSchema,
  DocumentSchema,
  DocumentUpdateSchema,
  GuidSchema,
  GuidAliasSchema,
  GuidCollectionSchema,
  HistoryItemSchema,
  HistoryItemUpdateSchema,
  Id4nSchema,
  Id4nPresentationSchema,
  ImportGS1CodesRequestSchema,
  ListOfId4nPropertiesSchema,
  ListOfId4nsSchema,
  OrganizationSchema,
  OrganizationAddressSchema,
  OrganizationUpdateSchema,
  OrganizationUserInvitationListRequestSchema,
  PaginatedResponseOfApiKeyPresentationSchema,
  PaginatedResponseOfApiKeyPrivilegeSchema,
  PaginatedResponseOfApiKeyPrivilegeInfoSchema,
  PaginatedResponseOfChangeLogEntrySchema,
  PaginatedResponseOfCountrySchema,
  PaginatedResponseOfDocumentSchema,
  PaginatedResponseOfGuidSchema,
  PaginatedResponseOfGuidCollectionSchema,
  PaginatedResponseOfHistoryItemSchema,
  PaginatedResponseOfId4nPresentationSchema,
  PaginatedResponseOfOrganizationSchema,
  PaginatedResponseOfPartnerOrganizationSchema,
  PaginatedResponseOfRoleSchema,
  PaginatedResponseOfUserPresentationSchema,
  PaginatedResponseOfUserRolesSchema,
  PaginatedResponseOfstringSchema,
  PublicImagePresentationSchema,
  QueuePresentationSchema,
  QueueUpdateRequestSchema,
  RemoveApiKeyPrivilegeRequestSchema,
  RemovePartnerRequestSchema,
  RouteSchema,
  RoutingFileSchema,
  RoutingFileRequestSchema,
  SendCustomMessageSchema,
  ServiceCostsSchema,
  TransferReceiveInfoSchema,
  TransferSendInfoSchema,
  UserPresentationSchema,
  VisibilitySchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/apikeys',
    describeRoute({
      description:
        'Finding all API key assigned to the specified organization in a paginated manner.',
      operationId: 'listAllApiKeysOfOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfApiKeyPresentationSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfApiKeyPresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find API key by organization',
      tags: ['Api Keys'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          organizationId: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apikeys',
    describeRoute({
      description: 'Creation of a new API key.',
      operationId: 'createNewApiKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiKeyPresentationSchema) },
            'application/xml': { schema: resolver(ApiKeyPresentationSchema) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create API key',
      tags: ['Api Keys'],
    }),
    validator('json', ApiKeyCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/privileges',
    describeRoute({
      description: 'Listing all possible API key privileges.',
      operationId: 'listAllApiKeyPrivileges',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfApiKeyPrivilegeInfoSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfApiKeyPrivilegeInfoSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List all privileges',
      tags: ['Api Keys'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id4nConcerning: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/:key',
    describeRoute({
      description: 'Showing the details of an API key.',
      operationId: 'getApiKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiKeyPresentationSchema) },
            'application/xml': { schema: resolver(ApiKeyPresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Show API key',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apikeys/:key',
    describeRoute({
      description:
        'API keys can be updated with new labels, and be activated and deactivated. The secret or UUID cannot be changed.',
      operationId: 'updateApiKey',
      responses: {
        '200': { description: 'OK' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update API keys',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('json', ApiKeyChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apikeys/:key',
    describeRoute({
      description: 'Deletion of an API key.',
      operationId: 'deleteApiKey',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete API key',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/:key/privileges',
    describeRoute({
      operationId: 'listApiKeyPrivileges',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfApiKeyPrivilegeSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfApiKeyPrivilegeSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List privileges',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apikeys/:key/privileges',
    describeRoute({
      operationId: 'addApiKeyPrivilege',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add privilege',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('json', AddApiKeyPrivilegeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apikeys/:key/privileges',
    describeRoute({
      operationId: 'removeApiKeyPrivilege',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove privilege',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string() })),
    validator('json', RemoveApiKeyPrivilegeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    describeRoute({
      description: 'Listing ID4ns of a id4n concerning privilege',
      operationId: 'listId4ns',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfId4nPresentationSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfId4nPresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'ID4ns of a privilege',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string(), privilege: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    describeRoute({
      operationId: 'addApiKeyPrivilegeForId4ns',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add ID4ns of a privilege',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string(), privilege: v.string() })),
    validator('json', ListOfId4nsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    describeRoute({
      operationId: 'removeApiKeyPrivilegeForId4ns',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove id4ns of a privilege',
      tags: ['Api Keys'],
    }),
    validator('param', v.object({ key: v.string(), privilege: v.string() })),
    validator('json', ListOfId4nsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/:organizationId',
    describeRoute({
      operationId: 'getSumForOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceCostsSchema) },
            'application/xml': { schema: resolver(ServiceCostsSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get billing amount of services for a given organization',
      tags: ['Billing'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fromDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/:organizationId/positions',
    describeRoute({
      operationId: 'getPositionsForOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(BillingPositionSchema)) },
            'application/xml': { schema: resolver(v.array(BillingPositionSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get billing positions for a given organization',
      tags: ['Billing'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fromDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/changelog/organization/:organizationId/',
    describeRoute({
      description: 'Listing change log entries of the specified organization id.',
      operationId: 'listOrganizationChangeLog',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfChangeLogEntrySchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfChangeLogEntrySchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List change log entries of an organization',
      tags: ['Auditing'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator(
      'query',
      v.object({
        messageMimeType: v.optional(v.string(), 'text/mustache'),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/collections',
    describeRoute({
      operationId: 'createCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Id4nSchema) },
            'application/xml': { schema: resolver(Id4nSchema) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create collection',
      tags: ['Collections'],
    }),
    validator('json', CreateCollectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id4n',
    describeRoute({
      operationId: 'findCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GuidCollectionSchema) },
            'application/xml': { schema: resolver(GuidCollectionSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/collections/:id4n',
    describeRoute({
      operationId: 'deleteCollection',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/collections/:id4n',
    describeRoute({
      description: 'Update collection changing only the given values',
      operationId: 'updateCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.object({})) },
            'application/xml': { schema: resolver(v.object({})) },
          },
          description: 'OK',
        },
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ Authorization: [] }],
      summary: 'Update collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('json', GuidCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id4n/elements',
    describeRoute({
      operationId: 'listElementsOfCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfGuidSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfGuidSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List contents of the collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          organizationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/collections/:id4n/elements',
    describeRoute({
      operationId: 'addElementsToCollection',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add elements to collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('json', ListOfId4nsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/collections/:id4n/elements',
    describeRoute({
      operationId: 'removeElementsFromCollection',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove elements from collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('json', ListOfId4nsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/countries',
    describeRoute({
      operationId: 'listCountries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfCountrySchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfCountrySchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List countries',
      tags: ['Organizations'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n',
    describeRoute({
      description: 'Listing all documents of an id4n',
      operationId: 'listAllDocuments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfDocumentSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfDocumentSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List documents',
      tags: ['Storage'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          owner: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId',
    describeRoute({
      description: 'Listing documents of an id4n seen by a specified organization',
      operationId: 'listDocuments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfDocumentSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfDocumentSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List organization specific documents',
      tags: ['Storage'],
    }),
    validator('param', v.object({ organizationId: v.string(), id4n: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          owner: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/documents/:id4n/:organizationId',
    describeRoute({
      description: 'Creating or overwriting an existing document ',
      operationId: 'putDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DocumentSchema) },
            'application/xml': { schema: resolver(DocumentSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Put an document for an id4n',
      tags: ['Storage'],
    }),
    validator('param', v.object({ organizationId: v.string(), id4n: v.string() })),
    validator('form', v.object({ content: v.pipe(v.file(), v.description('content')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/:id4n/:organizationId',
    describeRoute({
      description:
        "The documents' mime type is suggested on octet-stream data. Otherwise the specified content mime type is used.",
      operationId: 'createDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DocumentSchema) },
            'application/xml': { schema: resolver(DocumentSchema) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create an document for an id4n',
      tags: ['Storage'],
    }),
    validator('param', v.object({ organizationId: v.string(), id4n: v.string() })),
    validator('form', v.object({ content: v.pipe(v.file(), v.description('content')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    describeRoute({
      operationId: 'readDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Read document contents',
      tags: ['Storage'],
    }),
    validator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    describeRoute({
      operationId: 'deleteDocument',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a document',
      tags: ['Storage'],
    }),
    validator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName/metadata',
    describeRoute({
      operationId: 'getDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DocumentSchema) },
            'application/xml': { schema: resolver(DocumentSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a document (meta-data only, no content)',
      tags: ['Storage'],
    }),
    validator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/documents/:id4n/:organizationId/:fileName/metadata',
    describeRoute({
      operationId: 'updateDocumentMetadata',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DocumentSchema) },
            'application/xml': { schema: resolver(DocumentSchema) },
          },
          description: 'OK',
        },
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a document',
      tags: ['Storage'],
    }),
    validator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    validator('json', DocumentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/guids',
    describeRoute({
      description: 'Creating one or more GUIDs with a specified length.',
      operationId: 'createGuid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListOfId4nsSchema) },
            'application/xml': { schema: resolver(ListOfId4nsSchema) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create GUID(s)',
      tags: ['Guids'],
    }),
    validator('json', CreateGuidRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/guids/withoutCollection',
    describeRoute({
      operationId: 'getGuidsWithoutCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfGuidSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfGuidSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve GUIDs not in any collection',
      tags: ['Guids'],
    }),
    validator(
      'query',
      v.object({
        organizationId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/guids/:id4n',
    describeRoute({
      operationId: 'getGuid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GuidSchema) },
            'application/xml': { schema: resolver(GuidSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve GUID information',
      tags: ['Guids'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('query', v.partial(v.object({ organizationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/guids/:id4n',
    describeRoute({
      description: 'Allows ownership transfer.',
      operationId: 'updateGuid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.object({})) },
            'application/xml': { schema: resolver(v.object({})) },
          },
          description: 'OK',
        },
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ Authorization: [] }],
      summary: 'Change GUID information.',
      tags: ['Guids'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('json', GuidSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n',
    describeRoute({
      description: 'Lists the history of a GUID',
      operationId: 'filteredList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfHistoryItemSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfHistoryItemSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List history',
      tags: ['History'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator(
      'query',
      v.object({
        includePrivate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        organization: v.optional(v.string()),
        type: v.optional(
          v.union([
            v.literal('CREATED'),
            v.literal('DESTROYED'),
            v.literal('RECYCLED'),
            v.literal('SHIPMENT_PREPARED'),
            v.literal('STORED'),
            v.literal('RETRIEVED_FROM_STORAGE'),
            v.literal('PACKAGED'),
            v.literal('DISPATCHED'),
            v.literal('RECEIVED'),
            v.literal('DELIVERY_REFUSED'),
            v.literal('REPROCESSING_STARTED'),
            v.literal('REPROCESSING_STEP_STARTED'),
            v.literal('REPROCESSING_STEP_CANCELLED'),
            v.literal('REPROCESSING_STEP_FINISHED'),
            v.literal('REPROCESSING_CANCELLED'),
            v.literal('REPROCESSING_FINISHED'),
            v.literal('DISASSEMBLED'),
            v.literal('MAINTENANCE_STARTED'),
            v.literal('MAINTENANCE_STEP_STARTED'),
            v.literal('MAINTENANCE_STEP_CANCELLED'),
            v.literal('MAINTENANCE_STEP_FINISHED'),
            v.literal('MAINTENANCE_CANCELLED'),
            v.literal('MAINTENANCE_FINISHED'),
            v.literal('PRODUCTION_STARTED'),
            v.literal('PRODUCTION_CANCELLED'),
            v.literal('PRODUCTION_FINISHED'),
            v.literal('PRODUCTION_STEP_STARTED'),
            v.literal('PRODUCTION_STEP_CANCELLED'),
            v.literal('PRODUCTION_STEP_FINISHED'),
            v.literal('QUALITY_CHECK_PERFORMED'),
          ]),
        ),
        qualifier: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/history/:id4n',
    describeRoute({
      description: 'Add a new history item',
      operationId: 'addItem',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add history item',
      tags: ['History'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('json', HistoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n/:organizationId',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED - please use filteredList with organization parameter to achieve the same functionality',
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfHistoryItemSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfHistoryItemSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'DEPRECATED - List history',
      tags: ['History'],
    }),
    validator('param', v.object({ id4n: v.string(), organizationId: v.string() })),
    validator(
      'query',
      v.object({
        includePrivate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    describeRoute({
      operationId: 'retrieveItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(HistoryItemSchema) },
            'application/xml': { schema: resolver(HistoryItemSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get history item',
      tags: ['History'],
    }),
    validator(
      'param',
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    describeRoute({
      operationId: 'updateItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(HistoryItemSchema) },
            'application/xml': { schema: resolver(HistoryItemSchema) },
          },
          description: 'OK',
        },
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ Authorization: [] }],
      summary: 'Update history item',
      tags: ['History'],
    }),
    validator(
      'param',
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', HistoryItemUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/history/:id4n/:organizationId/:sequenceId/visibility',
    describeRoute({
      operationId: 'updateItemVisibility',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(HistoryItemSchema) },
            'application/xml': { schema: resolver(HistoryItemSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Set history item visibility',
      tags: ['History'],
    }),
    validator(
      'param',
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', VisibilitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n',
    describeRoute({
      description: 'Retrieving basic information about an ID like the type and the creation time.',
      operationId: 'getId4n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Id4nPresentationSchema) },
            'application/xml': { schema: resolver(Id4nPresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve ID4n information',
      tags: ['Guids'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('query', v.partial(v.object({ organizationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n/alias',
    describeRoute({
      description:
        'Looks up the alias for each alias type (group and single) and returns a map of all aliases found.',
      operationId: 'getGuidAliases',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.record(v.string(), v.string())) },
            'application/xml': { schema: resolver(v.record(v.string(), v.string())) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get all aliases for the given GUID or Collection.',
      tags: ['Alias', 'Guids'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/id4ns/:id4n/alias/:aliasType',
    describeRoute({
      description:
        'Adds or replaces aliases for single ID4ns (alias type item and mapp) or groups of ID4ns (alias types gtin, ean and article)',
      operationId: 'addGuidAlias',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add alias for GUID or Collection',
      tags: ['Alias', 'Guids'],
    }),
    validator(
      'param',
      v.object({
        id4n: v.string(),
        aliasType: v.picklist([
          'gtin',
          'article',
          'mapp',
          'item',
          'rfid',
          'tracking',
          'eclass',
          'unspsc',
          'product',
          'material',
          'reference',
        ]),
      }),
    ),
    validator('json', GuidAliasSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/id4ns/:id4n/alias/:aliasType',
    describeRoute({
      description: 'Remove the alias of the given type',
      operationId: 'removeGuidAlias',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove aliases from GUID or Collection',
      tags: ['Alias', 'Guids'],
    }),
    validator(
      'param',
      v.object({
        id4n: v.string(),
        aliasType: v.picklist([
          'gtin',
          'article',
          'mapp',
          'item',
          'rfid',
          'tracking',
          'eclass',
          'unspsc',
          'product',
          'material',
          'reference',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n/collections',
    describeRoute({
      description: 'Retrieving all owned or holding collections the specified id4n is assigned to.',
      operationId: 'getCollections',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfGuidCollectionSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfGuidCollectionSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve collections of an ID',
      tags: ['Guids'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          organizationId: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n/properties',
    describeRoute({
      description: 'List all properties of an id4n.',
      operationId: 'getProperties',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.record(v.string(), v.string())) },
            'application/xml': { schema: resolver(v.record(v.string(), v.string())) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve ID4n properties',
      tags: ['Collections', 'Guids'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('query', v.partial(v.object({ organizationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/id4ns/:id4n/properties',
    describeRoute({
      description:
        'Partial deletion of id4n properties. If the property does not exist, it will be ignored.',
      operationId: 'deleteProperties',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete ID4n properties',
      tags: ['Collections', 'Guids'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('query', v.object({ organizationId: v.string() })),
    validator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/id4ns/:id4n/properties',
    describeRoute({
      description:
        'Partial updating of id4n properties. If a property contains a null value the property will be deleted other values will be saved and overwritten if they already exist.',
      operationId: 'patchProperties',
      responses: {
        '200': { description: 'OK' },
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ Authorization: [] }],
      summary: 'Patch ID4n properties',
      tags: ['Collections', 'Guids'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('query', v.object({ organizationId: v.string() })),
    validator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import/gs1',
    describeRoute({
      description: 'Importing GS1/MAPP codes that contain unique components.',
      operationId: 'importGS1Codes',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Import GS1/MAPP codes',
      tags: ['Guids'],
    }),
    validator('json', ImportGS1CodesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/info',
    describeRoute({
      description: 'Retrieving version information about ID4i.',
      operationId: 'applicationInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppInfoPresentationSchema) },
            'application/xml': { schema: resolver(AppInfoPresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve version information about ID4i',
      tags: ['Meta Information'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/microstorage/:id4n/:organization',
    describeRoute({
      operationId: 'readFromMicrostorage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Read data from microstorage',
      tags: ['Storage'],
    }),
    validator('param', v.object({ organization: v.string(), id4n: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/microstorage/:id4n/:organization',
    describeRoute({
      operationId: 'writeToMicrostorage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.object({})) },
            'application/xml': { schema: resolver(v.object({})) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Write data to microstorage',
      tags: ['Storage'],
    }),
    validator('param', v.object({ organization: v.string(), id4n: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.string(),
          'content-length': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/multiple/id4ns/properties',
    describeRoute({
      description: 'Get a list of ID4n properties for the specified ID4ns.',
      operationId: 'getMultipleProperties',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListOfId4nPropertiesSchema) },
            'application/xml': { schema: resolver(ListOfId4nPropertiesSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get multiple ID4n properties',
      tags: ['Collections', 'Guids'],
    }),
    validator(
      'query',
      v.object({
        id4ns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        organizationId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations',
    describeRoute({
      description: 'Creating a new organization.',
      operationId: 'createOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrganizationSchema) },
            'application/xml': { schema: resolver(OrganizationSchema) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create organization',
      tags: ['Organizations'],
    }),
    validator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId',
    describeRoute({
      description: 'Returns a single organization.',
      operationId: 'findOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrganizationSchema) },
            'application/xml': { schema: resolver(OrganizationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find organization by id/namespace',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId',
    describeRoute({
      operationId: 'updateOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrganizationSchema) },
            'application/xml': { schema: resolver(OrganizationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator('json', OrganizationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId',
    describeRoute({
      operationId: 'deleteOrganization',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/billing',
    describeRoute({
      operationId: 'findOrganizationBillingAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrganizationAddressSchema) },
            'application/xml': { schema: resolver(OrganizationAddressSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve billing address',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/billing',
    describeRoute({
      operationId: 'updateOrganizationBillingAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrganizationAddressSchema) },
            'application/xml': { schema: resolver(OrganizationAddressSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Store billing address',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator('json', OrganizationAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/addresses/billing',
    describeRoute({
      operationId: 'deleteOrganizationBillingAddress',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove billing address',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/default',
    describeRoute({
      operationId: 'findOrganizationAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrganizationAddressSchema) },
            'application/xml': { schema: resolver(OrganizationAddressSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve address',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/default',
    describeRoute({
      operationId: 'updateOrganizationAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrganizationAddressSchema) },
            'application/xml': { schema: resolver(OrganizationAddressSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Store address',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator('json', OrganizationAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/collections',
    describeRoute({
      description:
        'Retrieving all collections of an organization in a paginated manner. You may filter the results by specifying id4n properties with filter operations (eq, in, ne) in the query parameters. e.g. `com.yourcompany.orderId.eq=1234`  ',
      operationId: 'getAllCollectionsOfOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfGuidCollectionSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfGuidCollectionSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get collections of organization',
      tags: ['Collections', 'Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          type: v.picklist(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
          label: v.string(),
          labelPrefix: v.string(),
          property: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/logo',
    describeRoute({
      description: 'Updating an organization logo using a multipart file upload.',
      operationId: 'setOrganizationLogo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PublicImagePresentationSchema) },
            'application/xml': { schema: resolver(PublicImagePresentationSchema) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update organization logo',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('An image containing the new logo.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/logo',
    describeRoute({
      operationId: 'deleteOrganizationLogo',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete organization logo',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/messaging',
    describeRoute({
      operationId: 'getDefaultQueue',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QueuePresentationSchema) },
            'application/xml': { schema: resolver(QueuePresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      tags: ['Messaging'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/organizations/:organizationId/messaging',
    describeRoute({
      operationId: 'patchDefaultQueue',
      responses: {
        '200': { description: 'OK' },
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ Authorization: [] }],
      tags: ['Messaging'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator('json', QueueUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/messaging/enqueueCustomMessage',
    describeRoute({
      description: 'Enqueue a custom organisation message with custom data.',
      operationId: 'enqueueCustomMessage',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Enqueue a custom message',
      tags: ['Messaging'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator('json', SendCustomMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/partner',
    describeRoute({
      description: 'Listing partners in a paginated manner.',
      operationId: 'getPartnerOrganizations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfPartnerOrganizationSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfPartnerOrganizationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get partners of an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/partner',
    describeRoute({
      description:
        'Adding a partner organization. If the given organization is already a partner the result will be state 200 too.',
      operationId: 'addPartnerOrganization',
      responses: {
        '200': { description: 'OK' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add partner',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator('json', AddPartnerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/partner',
    describeRoute({
      description: 'Removing a partner organization',
      operationId: 'removePartnerOrganization',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove partner',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator('json', RemovePartnerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/privileges',
    describeRoute({
      description:
        'Listing all privileges of the current user/APIKey of the specified organization.',
      operationId: 'getOrganizationPrivileges',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List my privileges',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/roles',
    describeRoute({
      description: 'Listing users and their roles in a paginated manner.',
      operationId: 'getAllOrganizationRoles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfUserRolesSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfUserRolesSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List users and their roles',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/users',
    describeRoute({
      description: 'Finding users in the specified organization in a paginated manner.',
      operationId: 'getUsersOfOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfUserPresentationSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfUserPresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find users in organization',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/users/invite',
    describeRoute({
      operationId: 'inviteUsers',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Invite Users',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    validator('json', OrganizationUserInvitationListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    describeRoute({
      operationId: 'getUserRoles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfstringSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfstringSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get user roles by username',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string(), username: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    describeRoute({
      operationId: 'addUserRoles',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add role(s) to user',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string(), username: v.string() })),
    validator('json', ChangeRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    describeRoute({
      operationId: 'removeUserRoles',
      responses: {
        '200': { description: 'OK' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove role(s) from user',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', v.object({ organizationId: v.string(), username: v.string() })),
    validator('json', ChangeRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n',
    describeRoute({
      description: 'Listing all public documents of an id4n',
      operationId: 'listAllPublicDocuments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfDocumentSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfDocumentSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List public documents',
      tags: ['Public Services', 'Storage'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          organizationId: v.string(),
          owner: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n/:organizationId/:fileName',
    describeRoute({
      operationId: 'readPublicDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Read public document contents',
      tags: ['Public Services', 'Storage'],
    }),
    validator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n/:organizationId/:fileName/metadata',
    describeRoute({
      operationId: 'getPublicDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DocumentSchema) },
            'application/xml': { schema: resolver(DocumentSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a public document (meta-data only, no content)',
      tags: ['Public Services', 'Storage'],
    }),
    validator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/history/:id4n',
    describeRoute({
      description: 'Only contains public history items',
      operationId: 'listPublicHistory',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfHistoryItemSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfHistoryItemSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Shows the public history of the given GUID',
      tags: ['Public Services'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/image/:imageID',
    describeRoute({
      operationId: 'resolveImageUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Resolve image',
      tags: ['Images', 'Public Services'],
    }),
    validator('param', v.object({ imageID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/organizations/:organizationId',
    describeRoute({
      operationId: 'readOrganizationInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrganizationSchema) },
            'application/xml': { schema: resolver(OrganizationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Read public organization information',
      tags: ['Public Services'],
    }),
    validator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/routes/:id4n',
    describeRoute({
      operationId: 'getRoutes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(RouteSchema)) },
            'application/xml': { schema: resolver(v.array(RouteSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all public routes for a GUID',
      tags: ['Public Services'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator(
      'query',
      v.object({
        type: v.optional(v.string(), 'web'),
        interpolate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles',
    describeRoute({
      description: 'Listing of roles.',
      operationId: 'listAllRoles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfRoleSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfRoleSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List roles',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          privilege: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n',
    describeRoute({
      operationId: 'getRoutingFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RoutingFileSchema) },
            'application/xml': { schema: resolver(RoutingFileSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve routing file',
      tags: ['Routing'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('query', v.partial(v.object({ organizationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/routingfiles/:id4n',
    describeRoute({
      operationId: 'updateRoutingFile',
      responses: {
        '200': { description: 'OK' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Store routing file',
      tags: ['Routing'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('json', RoutingFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n/route/:type',
    describeRoute({
      operationId: 'getRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RouteSchema) },
            'application/xml': { schema: resolver(RouteSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve current route of a GUID (or ID4N)',
      tags: ['Routing'],
    }),
    validator('param', v.object({ id4n: v.string(), type: v.string() })),
    validator(
      'query',
      v.object({
        privateRoutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        publicRoutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        interpolate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n/routes/:type',
    describeRoute({
      operationId: 'getAllRoutes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(RouteSchema)) },
            'application/xml': { schema: resolver(v.array(RouteSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all routes of a GUID (or ID4N)',
      tags: ['Routing'],
    }),
    validator('param', v.object({ id4n: v.string(), type: v.string() })),
    validator(
      'query',
      v.object({
        organizationId: v.optional(v.string()),
        interpolate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/guids',
    describeRoute({
      operationId: 'searchByAlias',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfGuidSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfGuidSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Search for GUIDs by alias',
      tags: ['Alias'],
    }),
    validator(
      'query',
      v.object({
        alias: v.string(),
        aliasType: v.picklist([
          'gtin',
          'article',
          'mapp',
          'item',
          'rfid',
          'tracking',
          'eclass',
          'unspsc',
          'product',
          'material',
          'reference',
        ]),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/guids/aliases/types',
    describeRoute({
      description:
        'Retrieve this list to find out all alias types to use with alias search and change operations',
      operationId: 'getGuidAliasTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.picklist([
                    'gtin',
                    'article',
                    'mapp',
                    'item',
                    'rfid',
                    'tracking',
                    'eclass',
                    'unspsc',
                    'product',
                    'material',
                    'reference',
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.array(
                  v.picklist([
                    'gtin',
                    'article',
                    'mapp',
                    'item',
                    'rfid',
                    'tracking',
                    'eclass',
                    'unspsc',
                    'product',
                    'material',
                    'reference',
                  ]),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List all supported alias types',
      tags: ['Alias'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/transfers/:id4n/receiveInfo',
    describeRoute({
      description:
        'Taking ownership can be forbidden by a previous owner. See methods prepare and getInfo',
      operationId: 'receive',
      responses: {
        '200': { description: 'OK' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary:
        'Transfer a GUID or collection, obtaining it (i.e. becoming the holder) and if allowed also taking ownership',
      tags: ['Transfer'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('json', TransferReceiveInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/transfers/:id4n/sendInfo',
    describeRoute({
      operationId: 'getSendInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TransferSendInfoSchema) },
            'application/xml': { schema: resolver(TransferSendInfoSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Show transfer preparation information',
      tags: ['Transfer'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/transfers/:id4n/sendInfo',
    describeRoute({
      operationId: 'prepare',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.object({})) },
            'application/xml': { schema: resolver(v.object({})) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Prepare an object for transfer',
      tags: ['Transfer'],
    }),
    validator('param', v.object({ id4n: v.string() })),
    validator('json', TransferSendInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/user/organizations',
    describeRoute({
      operationId: 'getOrganizationsOfUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfOrganizationSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfOrganizationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve organizations of user',
      tags: ['Accounts', 'Organizations'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    describeRoute({
      operationId: 'findUsers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedResponseOfUserPresentationSchema) },
            'application/xml': { schema: resolver(PaginatedResponseOfUserPresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find users',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          usernamePrefix: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:username',
    describeRoute({
      operationId: 'findUserByUsername',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserPresentationSchema) },
            'application/xml': { schema: resolver(UserPresentationSchema) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ApiErrorSchema) },
            'application/xml': { schema: resolver(ApiErrorSchema) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find by username',
      tags: ['Accounts'],
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
