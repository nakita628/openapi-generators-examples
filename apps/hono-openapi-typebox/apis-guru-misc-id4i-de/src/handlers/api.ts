import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfApiKeyPresentationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfApiKeyPresentationSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
  .post(
    '/api/v1/apikeys',
    describeRoute({
      description: 'Creation of a new API key.',
      operationId: 'createNewApiKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiKeyPresentationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiKeyPresentationSchema)) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create API key',
      tags: ['Api Keys'],
    }),
    validator('json', toStandardSchemaV1(ApiKeyCreationRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfApiKeyPrivilegeInfoSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfApiKeyPrivilegeInfoSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id4nConcerning: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/apikeys/:key',
    describeRoute({
      description: 'Showing the details of an API key.',
      operationId: 'getApiKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiKeyPresentationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiKeyPresentationSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Show API key',
      tags: ['Api Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update API keys',
      tags: ['Api Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator('json', toStandardSchemaV1(ApiKeyChangeRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete API key',
      tags: ['Api Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/:key/privileges',
    describeRoute({
      operationId: 'listApiKeyPrivileges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfApiKeyPrivilegeSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfApiKeyPrivilegeSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List privileges',
      tags: ['Api Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add privilege',
      tags: ['Api Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator('json', toStandardSchemaV1(AddApiKeyPrivilegeRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove privilege',
      tags: ['Api Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator('json', toStandardSchemaV1(RemoveApiKeyPrivilegeRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfId4nPresentationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfId4nPresentationSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'ID4ns of a privilege',
      tags: ['Api Keys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String(), privilege: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add ID4ns of a privilege',
      tags: ['Api Keys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String(), privilege: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListOfId4nsSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove id4ns of a privilege',
      tags: ['Api Keys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String(), privilege: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListOfId4nsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/:organizationId',
    describeRoute({
      operationId: 'getSumForOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceCostsSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ServiceCostsSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get billing amount of services for a given organization',
      tags: ['Billing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromDate: Type.Optional(Type.String({ format: 'date-time' })),
          toDate: Type.Optional(Type.String({ format: 'date-time' })),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BillingPositionSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BillingPositionSchema))),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get billing positions for a given organization',
      tags: ['Billing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromDate: Type.Optional(Type.String({ format: 'date-time' })),
          toDate: Type.Optional(Type.String({ format: 'date-time' })),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfChangeLogEntrySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfChangeLogEntrySchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List change log entries of an organization',
      tags: ['Auditing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          messageMimeType: Type.Optional(Type.String({ default: 'text/mustache' })),
          fromDate: Type.Optional(Type.String({ format: 'date-time' })),
          toDate: Type.Optional(Type.String({ format: 'date-time' })),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
  .post(
    '/api/v1/collections',
    describeRoute({
      operationId: 'createCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Id4nSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Id4nSchema)) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create collection',
      tags: ['Collections'],
    }),
    validator('json', toStandardSchemaV1(CreateCollectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id4n',
    describeRoute({
      operationId: 'findCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GuidCollectionSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(GuidCollectionSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find collection',
      tags: ['Collections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete collection',
      tags: ['Collections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('json', toStandardSchemaV1(GuidCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id4n/elements',
    describeRoute({
      operationId: 'listElementsOfCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List contents of the collection',
      tags: ['Collections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
          organizationId: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add elements to collection',
      tags: ['Collections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('json', toStandardSchemaV1(ListOfId4nsSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove elements from collection',
      tags: ['Collections'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('json', toStandardSchemaV1(ListOfId4nsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/countries',
    describeRoute({
      operationId: 'listCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfCountrySchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfCountrySchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/documents/:id4n',
    describeRoute({
      description: 'Listing all documents of an id4n',
      operationId: 'listAllDocuments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfDocumentSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfDocumentSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List documents',
      tags: ['Storage'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          owner: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/documents/:id4n/:organizationId',
    describeRoute({
      description: 'Listing documents of an id4n seen by a specified organization',
      operationId: 'listDocuments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfDocumentSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfDocumentSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List organization specific documents',
      tags: ['Storage'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), id4n: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          owner: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
  .put(
    '/api/v1/documents/:id4n/:organizationId',
    describeRoute({
      description: 'Creating or overwriting an existing document ',
      operationId: 'putDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Put an document for an id4n',
      tags: ['Storage'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), id4n: Type.String() })),
    ),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ content: Type.String({ description: 'content' }) })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create an document for an id4n',
      tags: ['Storage'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), id4n: Type.String() })),
    ),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ content: Type.String({ description: 'content' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    describeRoute({
      operationId: 'readDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          id4n: Type.String(),
          fileName: Type.String(),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          id4n: Type.String(),
          fileName: Type.String(),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          id4n: Type.String(),
          fileName: Type.String(),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          id4n: Type.String(),
          fileName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DocumentUpdateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ListOfId4nsSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ListOfId4nsSchema)) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create GUID(s)',
      tags: ['Guids'],
    }),
    validator('json', toStandardSchemaV1(CreateGuidRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/guids/withoutCollection',
    describeRoute({
      operationId: 'getGuidsWithoutCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/guids/:id4n',
    describeRoute({
      operationId: 'getGuid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GuidSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(GuidSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve GUID information',
      tags: ['Guids'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ organizationId: Type.Optional(Type.String()) })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('json', toStandardSchemaV1(GuidSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List history',
      tags: ['History'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includePrivate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          organization: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('CREATED'),
              Type.Literal('DESTROYED'),
              Type.Literal('RECYCLED'),
              Type.Literal('SHIPMENT_PREPARED'),
              Type.Literal('STORED'),
              Type.Literal('RETRIEVED_FROM_STORAGE'),
              Type.Literal('PACKAGED'),
              Type.Literal('DISPATCHED'),
              Type.Literal('RECEIVED'),
              Type.Literal('DELIVERY_REFUSED'),
              Type.Literal('REPROCESSING_STARTED'),
              Type.Literal('REPROCESSING_STEP_STARTED'),
              Type.Literal('REPROCESSING_STEP_CANCELLED'),
              Type.Literal('REPROCESSING_STEP_FINISHED'),
              Type.Literal('REPROCESSING_CANCELLED'),
              Type.Literal('REPROCESSING_FINISHED'),
              Type.Literal('DISASSEMBLED'),
              Type.Literal('MAINTENANCE_STARTED'),
              Type.Literal('MAINTENANCE_STEP_STARTED'),
              Type.Literal('MAINTENANCE_STEP_CANCELLED'),
              Type.Literal('MAINTENANCE_STEP_FINISHED'),
              Type.Literal('MAINTENANCE_CANCELLED'),
              Type.Literal('MAINTENANCE_FINISHED'),
              Type.Literal('PRODUCTION_STARTED'),
              Type.Literal('PRODUCTION_CANCELLED'),
              Type.Literal('PRODUCTION_FINISHED'),
              Type.Literal('PRODUCTION_STEP_STARTED'),
              Type.Literal('PRODUCTION_STEP_CANCELLED'),
              Type.Literal('PRODUCTION_STEP_FINISHED'),
              Type.Literal('QUALITY_CHECK_PERFORMED'),
            ]),
          ),
          qualifier: Type.Optional(Type.Array(Type.String())),
          fromDate: Type.Optional(Type.String({ format: 'date-time' })),
          toDate: Type.Optional(Type.String({ format: 'date-time' })),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add history item',
      tags: ['History'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('json', toStandardSchemaV1(HistoryItemSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'DEPRECATED - List history',
      tags: ['History'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id4n: Type.String(), organizationId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includePrivate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    describeRoute({
      operationId: 'retrieveItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HistoryItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HistoryItemSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id4n: Type.String(),
          organizationId: Type.String(),
          sequenceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(HistoryItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HistoryItemSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id4n: Type.String(),
          organizationId: Type.String(),
          sequenceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(HistoryItemUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/history/:id4n/:organizationId/:sequenceId/visibility',
    describeRoute({
      operationId: 'updateItemVisibility',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HistoryItemSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(HistoryItemSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id4n: Type.String(),
          organizationId: Type.String(),
          sequenceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VisibilitySchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Id4nPresentationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Id4nPresentationSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve ID4n information',
      tags: ['Guids'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ organizationId: Type.Optional(Type.String()) })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get all aliases for the given GUID or Collection.',
      tags: ['Alias', 'Guids'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id4n: Type.String(),
          aliasType: Type.Union([
            Type.Literal('gtin'),
            Type.Literal('article'),
            Type.Literal('mapp'),
            Type.Literal('item'),
            Type.Literal('rfid'),
            Type.Literal('tracking'),
            Type.Literal('eclass'),
            Type.Literal('unspsc'),
            Type.Literal('product'),
            Type.Literal('material'),
            Type.Literal('reference'),
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GuidAliasSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id4n: Type.String(),
          aliasType: Type.Union([
            Type.Literal('gtin'),
            Type.Literal('article'),
            Type.Literal('mapp'),
            Type.Literal('item'),
            Type.Literal('rfid'),
            Type.Literal('tracking'),
            Type.Literal('eclass'),
            Type.Literal('unspsc'),
            Type.Literal('product'),
            Type.Literal('material'),
            Type.Literal('reference'),
          ]),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidCollectionSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidCollectionSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve collections of an ID',
      tags: ['Guids'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/id4ns/:id4n/properties',
    describeRoute({
      description: 'List all properties of an id4n.',
      operationId: 'getProperties',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve ID4n properties',
      tags: ['Collections', 'Guids'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ organizationId: Type.Optional(Type.String()) })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete ID4n properties',
      tags: ['Collections', 'Guids'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Import GS1/MAPP codes',
      tags: ['Guids'],
    }),
    validator('json', toStandardSchemaV1(ImportGS1CodesRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AppInfoPresentationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(AppInfoPresentationSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Read data from microstorage',
      tags: ['Storage'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organization: Type.String(), id4n: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/microstorage/:id4n/:organization',
    describeRoute({
      operationId: 'writeToMicrostorage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Write data to microstorage',
      tags: ['Storage'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organization: Type.String(), id4n: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String()),
          'content-length': Type.Optional(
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
    '/api/v1/multiple/id4ns/properties',
    describeRoute({
      description: 'Get a list of ID4n properties for the specified ID4ns.',
      operationId: 'getMultipleProperties',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListOfId4nPropertiesSchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(ListOfId4nPropertiesSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id4ns: Type.Array(Type.String()),
          organizationId: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create organization',
      tags: ['Organizations'],
    }),
    validator('json', toStandardSchemaV1(OrganizationSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find organization by id/namespace',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId',
    describeRoute({
      operationId: 'updateOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrganizationUpdateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/billing',
    describeRoute({
      operationId: 'findOrganizationBillingAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationAddressSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrganizationAddressSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve billing address',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/billing',
    describeRoute({
      operationId: 'updateOrganizationBillingAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationAddressSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrganizationAddressSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Store billing address',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrganizationAddressSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove billing address',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/default',
    describeRoute({
      operationId: 'findOrganizationAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationAddressSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrganizationAddressSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve address',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/default',
    describeRoute({
      operationId: 'updateOrganizationAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationAddressSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrganizationAddressSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Store address',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrganizationAddressSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidCollectionSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidCollectionSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get collections of organization',
      tags: ['Collections', 'Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
          type: Type.Optional(
            Type.Union([
              Type.Literal('ROUTING_COLLECTION'),
              Type.Literal('LOGISTIC_COLLECTION'),
              Type.Literal('LABELLED_COLLECTION'),
            ]),
          ),
          label: Type.Optional(Type.String()),
          labelPrefix: Type.Optional(Type.String()),
          property: Type.Optional(Type.Array(Type.String())),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicImagePresentationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PublicImagePresentationSchema)),
            },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update organization logo',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ file: Type.String({ description: 'An image containing the new logo.' }) }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete organization logo',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/messaging',
    describeRoute({
      operationId: 'getDefaultQueue',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QueuePresentationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(QueuePresentationSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      tags: ['Messaging'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(QueueUpdateRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Enqueue a custom message',
      tags: ['Messaging'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(SendCustomMessageSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfPartnerOrganizationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfPartnerOrganizationSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get partners of an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add partner',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(AddPartnerRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove partner',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(RemovePartnerRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List my privileges',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfUserRolesSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfUserRolesSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List users and their roles',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/organizations/:organizationId/users',
    describeRoute({
      description: 'Finding users in the specified organization in a paginated manner.',
      operationId: 'getUsersOfOrganization',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfUserPresentationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfUserPresentationSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find users in organization',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Invite Users',
      tags: ['Accounts', 'Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(OrganizationUserInvitationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    describeRoute({
      operationId: 'getUserRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfstringSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfstringSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get user roles by username',
      tags: ['Accounts', 'Organizations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), username: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add role(s) to user',
      tags: ['Accounts', 'Organizations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), username: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ChangeRoleRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove role(s) from user',
      tags: ['Accounts', 'Organizations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), username: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ChangeRoleRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfDocumentSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfDocumentSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'List public documents',
      tags: ['Public Services', 'Storage'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.Optional(Type.String()),
          owner: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/public/documents/:id4n/:organizationId/:fileName',
    describeRoute({
      operationId: 'readPublicDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          id4n: Type.String(),
          fileName: Type.String(),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          id4n: Type.String(),
          fileName: Type.String(),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Shows the public history of the given GUID',
      tags: ['Public Services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/public/image/:imageID',
    describeRoute({
      operationId: 'resolveImageUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Resolve image',
      tags: ['Images', 'Public Services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ imageID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/organizations/:organizationId',
    describeRoute({
      operationId: 'readOrganizationInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Read public organization information',
      tags: ['Public Services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/routes/:id4n',
    describeRoute({
      operationId: 'getRoutes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RouteSchema))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(RouteSchema))) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all public routes for a GUID',
      tags: ['Public Services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String({ default: 'web' })),
          interpolate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfRoleSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfRoleSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          privilege: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/routingfiles/:id4n',
    describeRoute({
      operationId: 'getRoutingFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RoutingFileSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(RoutingFileSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve routing file',
      tags: ['Routing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ organizationId: Type.Optional(Type.String()) })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Store routing file',
      tags: ['Routing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('json', toStandardSchemaV1(RoutingFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n/route/:type',
    describeRoute({
      operationId: 'getRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(RouteSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve current route of a GUID (or ID4N)',
      tags: ['Routing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id4n: Type.String(), type: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          privateRoutes: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          publicRoutes: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          interpolate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RouteSchema))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(RouteSchema))) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all routes of a GUID (or ID4N)',
      tags: ['Routing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id4n: Type.String(), type: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.Optional(Type.String()),
          interpolate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfGuidSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          alias: Type.String(),
          aliasType: Type.Union([
            Type.Literal('gtin'),
            Type.Literal('article'),
            Type.Literal('mapp'),
            Type.Literal('item'),
            Type.Literal('rfid'),
            Type.Literal('tracking'),
            Type.Literal('eclass'),
            Type.Literal('unspsc'),
            Type.Literal('product'),
            Type.Literal('material'),
            Type.Literal('reference'),
          ]),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Union([
                      Type.Literal('gtin'),
                      Type.Literal('article'),
                      Type.Literal('mapp'),
                      Type.Literal('item'),
                      Type.Literal('rfid'),
                      Type.Literal('tracking'),
                      Type.Literal('eclass'),
                      Type.Literal('unspsc'),
                      Type.Literal('product'),
                      Type.Literal('material'),
                      Type.Literal('reference'),
                    ]),
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Union([
                      Type.Literal('gtin'),
                      Type.Literal('article'),
                      Type.Literal('mapp'),
                      Type.Literal('item'),
                      Type.Literal('rfid'),
                      Type.Literal('tracking'),
                      Type.Literal('eclass'),
                      Type.Literal('unspsc'),
                      Type.Literal('product'),
                      Type.Literal('material'),
                      Type.Literal('reference'),
                    ]),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary:
        'Transfer a GUID or collection, obtaining it (i.e. becoming the holder) and if allowed also taking ownership',
      tags: ['Transfer'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('json', toStandardSchemaV1(TransferReceiveInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/transfers/:id4n/sendInfo',
    describeRoute({
      operationId: 'getSendInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransferSendInfoSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(TransferSendInfoSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Show transfer preparation information',
      tags: ['Transfer'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/transfers/:id4n/sendInfo',
    describeRoute({
      operationId: 'prepare',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Prepare an object for transfer',
      tags: ['Transfer'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id4n: Type.String() }))),
    validator('json', toStandardSchemaV1(TransferSendInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/user/organizations',
    describeRoute({
      operationId: 'getOrganizationsOfUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfOrganizationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfOrganizationSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          role: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/users',
    describeRoute({
      operationId: 'findUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfUserPresentationSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseOfUserPresentationSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          usernamePrefix: Type.Optional(Type.String()),
          offset: Type.Optional(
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
          limit: Type.Optional(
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
    '/api/v1/users/:username',
    describeRoute({
      operationId: 'findUserByUsername',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserPresentationSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(UserPresentationSchema)) },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Find by username',
      tags: ['Accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
