import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIAllCertificateBasicsSchema,
  APIAllCertificatesSchema,
  APICertificateStatusMessageSchema,
  APIDefinitionSchema,
  ApiAllKeysSchema,
  ApiModifyKeySuccessSchema,
  ApiStatusMessageSchema,
  CertsCertificateMetaSchema,
  NewClientRequestSchema,
  OASSchemaResponseSchema,
  OAuthClientTokenSchema,
  PaginatedOAuthClientTokensSchema,
  PolicySchema,
  PolicyUpdateObjSchema,
  SessionStateSchema,
  TraceRequestSchema,
  TraceResponseSchema,
  VersionMetasSchema,
  TykVendorExtensionSchema,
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

export const tykHandler = new Hono()
  .get(
    '/tyk/apis',
    describeRoute({
      description: 'List APIs from Tyk Gateway',
      operationId: 'listApis',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  api_id: 'b84fe1a04e5648927971c0557971565c',
                  auth: { auth_header_name: 'authorization' },
                  definition: { key: 'version', location: 'header' },
                  name: 'Tyk Test API',
                  org_id: '664a14650619d40001f1f00f',
                  proxy: {
                    listen_path: '/tyk-api-test/',
                    strip_listen_path: true,
                    target_url: 'https://httpbin.org',
                  },
                  use_oauth2: true,
                  version_data: { not_versioned: true, versions: { Default: { name: 'Default' } } },
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(APIDefinitionSchema))),
            },
          },
          description: 'List of API definitions.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Get list of apis',
      tags: ['APIs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/apis',
    describeRoute({
      description:
        'Create API. A single Tyk node can have its API Definitions queried, deleted and updated remotely. This functionality enables you to remotely update your Tyk definitions without having to manage the files manually.',
      operationId: 'createApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'added', key: 'b84fe1a04e5648927971c0557971565c', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'API created.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'file object creation failed, write error', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Create an API',
      tags: ['APIs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          base_api_id: Type.Optional(Type.String()),
          base_api_version_name: Type.Optional(Type.String()),
          new_version_name: Type.Optional(Type.String()),
          set_default: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(APIDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/:apiID',
    describeRoute({
      description: 'Get API definition from Tyk Gateway.',
      operationId: 'getApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api_id: 'b84fe1a04e5648927971c0557971565c',
                auth: { auth_header_name: 'authorization' },
                definition: { key: 'version', location: 'header' },
                name: 'Tyk Test API',
                org_id: '664a14650619d40001f1f00f',
                proxy: {
                  listen_path: '/tyk-api-test/',
                  strip_listen_path: true,
                  target_url: 'https://httpbin.org',
                },
                use_oauth2: true,
                version_data: { not_versioned: true, versions: { Default: { name: 'Default' } } },
              },
              schema: resolver(toStandardSchemaV1(APIDefinitionSchema)),
            },
          },
          description: 'API definition.',
          headers: {
            'x-tyk-base-api-id': {
              description: 'ID of the base API if the requested API is a version.',
              schema: { type: 'string' },
              style: 'simple',
            },
          },
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found.', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found.',
        },
      },
      summary: "Get API definition with it's ID.",
      tags: ['APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/apis/:apiID',
    describeRoute({
      description:
        'Updating an API definition uses the same signature and object as a `POST`, however it will first ensure that the API ID that is being updated is the same as the one in the object being `PUT`.\n\nUpdating will completely replace the file descriptor and will not change an API Definition that has already been loaded, the hot-reload endpoint will need to be called to push the new definition to live.',
      operationId: 'updateApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'modified',
                key: '1bd5c61b0e694082902cf15ddcc9e6a7',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'API updated.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'File object creation failed, write error.', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Updating an API definition with its ID.',
      tags: ['APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator('json', toStandardSchemaV1(APIDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/apis/:apiID',
    describeRoute({
      description:
        'Deleting an API definition will remove the file from the file store, the API definition will NOT be unloaded, a separate reload request will need to be made to disable the API endpoint.',
      operationId: 'deleteApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'deleted', key: '1bd5c61b0e694082902cf15ddcc9e6a7', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'API deleted.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Delete failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Deleting an API definition with ID.',
      tags: ['APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/:apiID/versions',
    describeRoute({
      description: 'Listing versions of an API.',
      operationId: 'listApiVersions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                apis: [
                  {
                    expirationDate: '',
                    id: 'keyless',
                    internal: false,
                    isDefaultVersion: false,
                    name: 'Tyk Test Keyless API',
                    versionName: '',
                  },
                  {
                    expirationDate: '',
                    id: '1f20d5d2731d47ac9c79fddf826eda00',
                    internal: false,
                    isDefaultVersion: true,
                    name: 'Version three Api',
                    versionName: 'v2',
                  },
                ],
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(VersionMetasSchema)),
            },
          },
          description: 'API version metas.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found.',
        },
      },
      summary: 'Listing versions of an API.',
      tags: ['APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          searchText: Type.Optional(Type.String()),
          accessType: Type.Optional(
            Type.Union([Type.Literal('internal'), Type.Literal('external')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas',
    describeRoute({
      description: 'List all APIs in Tyk OAS API format, from Tyk Gateway.',
      operationId: 'listApisOAS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { oasExampleList: { $ref: '#/components/examples/oasExampleList' } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Intersect([
                      Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
                      TykVendorExtensionSchema,
                    ]),
                  ),
                ),
              ),
            },
          },
          description: 'List of API definitions in Tyk OAS format.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'List all APIs in Tyk OAS API format.',
      tags: ['Tyk OAS APIs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ mode: Type.Optional(Type.Literal('public')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/apis/oas',
    describeRoute({
      description: 'Create an API with Tyk OAS API format on the Tyk Gateway.',
      operationId: 'createApiOAS',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'added', key: 'e30bee13ad4248c3b529a4c58bb7be4e', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'API created.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'the payload should contain x-tyk-api-gateway', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'file object creation failed, write error', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Create an API with Tyk OAS format.',
      tags: ['Tyk OAS APIs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          base_api_id: Type.Optional(Type.String()),
          base_api_version_name: Type.Optional(Type.String()),
          new_version_name: Type.Optional(Type.String()),
          set_default: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas/:apiID',
    describeRoute({
      description: 'Get Tyk OAS API definition using an API ID.',
      operationId: 'getOASApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { oasExample: { $ref: '#/components/examples/oasExample' } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
                    TykVendorExtensionSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'x-tyk-base-api-id': {
              description: 'ID of the base API if the requested API is a version.',
              schema: { type: 'string' },
              style: 'simple',
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                message:
                  'the requested API definition is in Tyk classic format, please use old API endpoint',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found.',
        },
      },
      summary: 'Get a Tyk OAS API definition.',
      tags: ['Tyk OAS APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ mode: Type.Optional(Type.Literal('public')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/apis/oas/:apiID',
    describeRoute({
      description:
        'Updating an API definition uses the same signature an object as a `POST`, however it will first ensure that the API ID that is being updated is the same as the one in the object being `PUT`.\n\n\n      Updating will completely replace the file descriptor and will not change an API Definition that has already been loaded, the hot-reload endpoint will need to be called to push the new definition to live.',
      operationId: 'updateApiOAS',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'modified',
                key: 'e30bee13ad4248c3b529a4c58bb7be4e',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'API updated',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                message:
                  'Request APIID does not match that in Definition! For Update operations these must match.',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'file object creation failed, write error', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Update a Tyk OAS API definition.',
      tags: ['Tyk OAS APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/apis/oas/:apiID',
    describeRoute({
      description:
        'Deleting an API definition will remove the file from the file store, the API definition will not be unloaded, a separate reload request will need to be made to disable the API endpoint.',
      operationId: 'deleteOASApi',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'deleted', key: '1bd5c61b0e694082902cf15ddcc9e6a7', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'API deleted',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Must specify an apiID to delete', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Delete failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Deleting a Tyk OAS API.',
      tags: ['Tyk OAS APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tyk/apis/oas/:apiID',
    describeRoute({
      description:
        'You can use this endpoint to update Tyk OAS part of the Tyk API definition.\nThis endpoint allows you to configure Tyk OAS extension based on query params provided(similar to import).',
      operationId: 'patchApiOAS',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)) },
          },
          description: 'API patched.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Must specify an apiID to patch', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'file object creation failed, write error', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Patch API in Tyk OAS format.',
      tags: ['Tyk OAS APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          upstreamURL: Type.Optional(Type.String()),
          listenPath: Type.Optional(Type.String()),
          customDomain: Type.Optional(Type.String()),
          allowList: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          validateRequest: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mockResponse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          authentication: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas/:apiID/export',
    describeRoute({
      description:
        'Use the mode query parameter to specify if you want the x-tyk-api-gateway stripped out.',
      operationId: 'downloadApiOASPublic',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Exported API definition file',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                message: 'requesting API definition that is in Tyk classic format',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Unexpected error', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Download a Tyk OAS format API.',
      tags: ['Tyk OAS APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ mode: Type.Optional(Type.Literal('public')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas/:apiID/versions',
    describeRoute({
      description: 'Listing versions of a Tyk OAS API.',
      operationId: 'listOASApiVersions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                apis: [
                  {
                    expirationDate: '',
                    id: 'keyless',
                    internal: false,
                    isDefaultVersion: false,
                    name: 'Tyk Test Keyless API',
                    versionName: '',
                  },
                  {
                    expirationDate: '',
                    id: '1f20d5d2731d47ac9c79fddf826eda00',
                    internal: false,
                    isDefaultVersion: true,
                    name: 'Version three Api',
                    versionName: 'v2',
                  },
                ],
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(VersionMetasSchema)),
            },
          },
          description: 'API version metas.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API not found.', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'API not found',
        },
      },
      summary: 'Listing versions of a Tyk OAS API.',
      tags: ['Tyk OAS APIs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          searchText: Type.Optional(Type.String()),
          accessType: Type.Optional(
            Type.Union([Type.Literal('internal'), Type.Literal('external')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas/export',
    describeRoute({
      description: 'Download all Tyk OAS format APIs, from the Gateway.',
      operationId: 'downloadApisOASPublic',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Get a list of Tyk OAS APIs definitions.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Unexpected error', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Download all Tyk OAS format APIs.',
      tags: ['Tyk OAS APIs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ mode: Type.Optional(Type.Literal('public')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/apis/oas/import',
    describeRoute({
      description:
        'Import an Tyk OAS format API without x-tyk-gateway.\n For use with an existing Tyk OAS API that you want to expose via your Tyk Gateway.',
      operationId: 'importOAS',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'added', key: 'e30bee13ad4248c3b529a4c58bb7be4e', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'API imported.',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                message: 'the import payload should not contain x-tyk-api-gateway',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'file object creation failed, write error', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Import an API in Tyk OAS format.',
      tags: ['Tyk OAS APIs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          upstreamURL: Type.Optional(Type.String()),
          listenPath: Type.Optional(Type.String()),
          customDomain: Type.Optional(Type.String()),
          allowList: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          validateRequest: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mockResponse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          authentication: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          base_api_id: Type.Optional(Type.String()),
          base_api_version_name: Type.Optional(Type.String()),
          new_version_name: Type.Optional(Type.String()),
          set_default: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Cyclic(
          {
            APIKeySecurityScheme: Type.Object(
              {
                type: Type.Literal('apiKey'),
                name: Type.String(),
                in: Type.Union([
                  Type.Literal('header'),
                  Type.Literal('query'),
                  Type.Literal('cookie'),
                ]),
                description: Type.Optional(Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            AuthorizationCodeOAuthFlow: Type.Object(
              {
                authorizationUrl: Type.String(),
                tokenUrl: Type.String(),
                refreshUrl: Type.Optional(Type.String()),
                scopes: Type.Record(Type.String(), Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            ExternalDocumentation: Type.Object(
              { description: Type.Optional(Type.String()), url: Type.String() },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Example: Type.Object(
              {
                summary: Type.Optional(Type.String()),
                description: Type.Optional(Type.String()),
                value: Type.Optional(Type.Any()),
                externalValue: Type.Optional(Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            ExampleXORExamples: Type.Any({
              description: 'Example and examples are mutually exclusive',
            }),
            Reference: Type.Object(
              {},
              { patternProperties: { '^\\$ref$': Type.String() }, required: ['$ref'] },
            ),
            Discriminator: Type.Object({
              propertyName: Type.String(),
              mapping: Type.Optional(Type.Record(Type.String(), Type.String())),
            }),
            XML: Type.Object(
              {
                name: Type.Optional(Type.String()),
                namespace: Type.Optional(Type.String({ format: 'uri' })),
                prefix: Type.Optional(Type.String()),
                attribute: Type.Optional(Type.Boolean({ default: false })),
                wrapped: Type.Optional(Type.Boolean({ default: false })),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            SchemaXORContent: Type.Union(
              [
                Type.Any(),
                Type.Intersect([Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()], {
                  description: 'Some properties are not allowed if content is present',
                }),
              ],
              {
                description: 'Schema and content are mutually exclusive, at least one is required',
              },
            ),
            Header: Type.Intersect([Type.Ref('ExampleXORExamples'), Type.Ref('SchemaXORContent')], {
              patternProperties: { '^x-': Type.Any() },
            }),
            Encoding: Type.Object(
              {
                contentType: Type.Optional(Type.String()),
                headers: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([Type.Ref('Header'), Type.Ref('Reference')]),
                  ),
                ),
                style: Type.Optional(
                  Type.Union([
                    Type.Literal('form'),
                    Type.Literal('spaceDelimited'),
                    Type.Literal('pipeDelimited'),
                    Type.Literal('deepObject'),
                  ]),
                ),
                explode: Type.Optional(Type.Boolean()),
                allowReserved: Type.Optional(Type.Boolean({ default: false })),
              },
              { additionalProperties: false },
            ),
            MediaType: Type.Intersect([Type.Ref('ExampleXORExamples')], {
              patternProperties: { '^x-': Type.Any() },
            }),
            ParameterLocation: Type.Union(
              [
                Type.Object(
                  {
                    in: Type.Optional(Type.Literal('path')),
                    style: Type.Optional(
                      Type.Union(
                        [Type.Literal('matrix'), Type.Literal('label'), Type.Literal('simple')],
                        { default: 'simple' },
                      ),
                    ),
                    required: Type.Literal(true),
                  },
                  { description: 'Parameter in path' },
                ),
                Type.Object(
                  {
                    in: Type.Optional(Type.Literal('query')),
                    style: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('form'),
                          Type.Literal('spaceDelimited'),
                          Type.Literal('pipeDelimited'),
                          Type.Literal('deepObject'),
                        ],
                        { default: 'form' },
                      ),
                    ),
                  },
                  { description: 'Parameter in query' },
                ),
                Type.Object(
                  {
                    in: Type.Optional(Type.Literal('header')),
                    style: Type.Optional(Type.Literal('simple', { default: 'simple' })),
                  },
                  { description: 'Parameter in header' },
                ),
                Type.Object(
                  {
                    in: Type.Optional(Type.Literal('cookie')),
                    style: Type.Optional(Type.Literal('form', { default: 'form' })),
                  },
                  { description: 'Parameter in cookie' },
                ),
              ],
              { description: 'Parameter location' },
            ),
            Parameter: Type.Intersect(
              [
                Type.Ref('ExampleXORExamples'),
                Type.Ref('SchemaXORContent'),
                Type.Ref('ParameterLocation'),
              ],
              { patternProperties: { '^x-': Type.Any() } },
            ),
            RequestBody: Type.Object(
              {
                description: Type.Optional(Type.String()),
                content: Type.Record(Type.String(), Type.Ref('MediaType')),
                required: Type.Optional(Type.Boolean({ default: false })),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            ServerVariable: Type.Object(
              {
                enum: Type.Optional(Type.Array(Type.String())),
                default: Type.String(),
                description: Type.Optional(Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Server: Type.Object(
              {
                url: Type.String(),
                description: Type.Optional(Type.String()),
                variables: Type.Optional(Type.Record(Type.String(), Type.Ref('ServerVariable'))),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Link: Type.Object(
              {
                operationId: Type.Optional(Type.String()),
                operationRef: Type.Optional(Type.String()),
                parameters: Type.Optional(Type.Record(Type.String(), Type.Any())),
                requestBody: Type.Optional(Type.Any()),
                description: Type.Optional(Type.String()),
                server: Type.Optional(Type.Ref('Server')),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Response: Type.Object(
              {
                description: Type.String(),
                headers: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([Type.Ref('Header'), Type.Ref('Reference')]),
                  ),
                ),
                content: Type.Optional(Type.Record(Type.String(), Type.Ref('MediaType'))),
                links: Type.Optional(
                  Type.Record(Type.String(), Type.Union([Type.Ref('Link'), Type.Ref('Reference')])),
                ),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Responses: Type.Object(
              { default: Type.Optional(Type.Union([Type.Ref('Response'), Type.Ref('Reference')])) },
              {
                additionalProperties: false,
                minProperties: 1,
                patternProperties: {
                  '^[1-5](?:\\d{2}|XX)$': Type.Union([Type.Ref('Response'), Type.Ref('Reference')]),
                  '^x-': Type.Any(),
                },
              },
            ),
            SecurityRequirement: Type.Record(Type.String(), Type.Array(Type.String())),
            Operation: Type.Object(
              {
                tags: Type.Optional(Type.Array(Type.String())),
                summary: Type.Optional(Type.String()),
                description: Type.Optional(Type.String()),
                externalDocs: Type.Optional(Type.Ref('ExternalDocumentation')),
                operationId: Type.Optional(Type.String()),
                parameters: Type.Optional(
                  Type.Array(Type.Union([Type.Ref('Parameter'), Type.Ref('Reference')]), {
                    uniqueItems: true,
                  }),
                ),
                requestBody: Type.Optional(
                  Type.Union([Type.Ref('RequestBody'), Type.Ref('Reference')]),
                ),
                responses: Type.Ref('Responses'),
                callbacks: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([Type.Ref('Callback'), Type.Ref('Reference')]),
                  ),
                ),
                deprecated: Type.Optional(Type.Boolean({ default: false })),
                security: Type.Optional(Type.Array(Type.Ref('SecurityRequirement'))),
                servers: Type.Optional(Type.Array(Type.Ref('Server'))),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            PathItem: Type.Object(
              {
                $ref: Type.Optional(Type.String()),
                summary: Type.Optional(Type.String()),
                description: Type.Optional(Type.String()),
                servers: Type.Optional(Type.Array(Type.Ref('Server'))),
                parameters: Type.Optional(
                  Type.Array(Type.Union([Type.Ref('Parameter'), Type.Ref('Reference')]), {
                    uniqueItems: true,
                  }),
                ),
              },
              {
                additionalProperties: false,
                patternProperties: {
                  '^(get|put|post|delete|options|head|patch|trace)$': Type.Ref('Operation'),
                  '^x-': Type.Any(),
                },
              },
            ),
            Callback: Type.Object(
              {},
              {
                additionalProperties: Type.Ref('PathItem'),
                patternProperties: { '^x-': Type.Any() },
              },
            ),
            ClientCredentialsFlow: Type.Object(
              {
                tokenUrl: Type.String(),
                refreshUrl: Type.Optional(Type.String()),
                scopes: Type.Record(Type.String(), Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            HTTPSecurityScheme: Type.Union([
              Type.Object(
                { scheme: Type.Optional(Type.String({ pattern: '^[Bb][Ee][Aa][Rr][Ee][Rr]$' })) },
                { description: 'Bearer' },
              ),
              Type.Any({ description: 'Non Bearer' }),
            ]),
            ImplicitOAuthFlow: Type.Object(
              {
                authorizationUrl: Type.String(),
                refreshUrl: Type.Optional(Type.String()),
                scopes: Type.Record(Type.String(), Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            PasswordOAuthFlow: Type.Object(
              {
                tokenUrl: Type.String(),
                refreshUrl: Type.Optional(Type.String()),
                scopes: Type.Record(Type.String(), Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            OAuthFlows: Type.Object(
              {
                implicit: Type.Optional(Type.Ref('ImplicitOAuthFlow')),
                password: Type.Optional(Type.Ref('PasswordOAuthFlow')),
                clientCredentials: Type.Optional(Type.Ref('ClientCredentialsFlow')),
                authorizationCode: Type.Optional(Type.Ref('AuthorizationCodeOAuthFlow')),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            OAuth2SecurityScheme: Type.Object(
              {
                type: Type.Literal('oauth2'),
                flows: Type.Ref('OAuthFlows'),
                description: Type.Optional(Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            OpenIdConnectSecurityScheme: Type.Object(
              {
                type: Type.Literal('openIdConnect'),
                openIdConnectUrl: Type.String(),
                description: Type.Optional(Type.String()),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            SecurityScheme: Type.Union([
              Type.Ref('APIKeySecurityScheme'),
              Type.Ref('HTTPSecurityScheme'),
              Type.Ref('OAuth2SecurityScheme'),
              Type.Ref('OpenIdConnectSecurityScheme'),
            ]),
            Components: Type.Object(
              {
                schemas: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Schema'),
                          Type.Ref('Reference'),
                        ]),
                      },
                    },
                  ),
                ),
                responses: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Reference'),
                          Type.Ref('Response'),
                        ]),
                      },
                    },
                  ),
                ),
                parameters: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Reference'),
                          Type.Ref('Parameter'),
                        ]),
                      },
                    },
                  ),
                ),
                examples: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Reference'),
                          Type.Ref('Example'),
                        ]),
                      },
                    },
                  ),
                ),
                requestBodies: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Reference'),
                          Type.Ref('RequestBody'),
                        ]),
                      },
                    },
                  ),
                ),
                headers: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Reference'),
                          Type.Ref('Header'),
                        ]),
                      },
                    },
                  ),
                ),
                securitySchemes: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Reference'),
                          Type.Ref('SecurityScheme'),
                        ]),
                      },
                    },
                  ),
                ),
                links: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Reference'),
                          Type.Ref('Link'),
                        ]),
                      },
                    },
                  ),
                ),
                callbacks: Type.Optional(
                  Type.Object(
                    {},
                    {
                      patternProperties: {
                        '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                          Type.Ref('Reference'),
                          Type.Ref('Callback'),
                        ]),
                      },
                    },
                  ),
                ),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Contact: Type.Object(
              {
                name: Type.Optional(Type.String()),
                url: Type.Optional(Type.String()),
                email: Type.Optional(Type.String({ format: 'email' })),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            License: Type.Object(
              { name: Type.String(), url: Type.Optional(Type.String()) },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Info: Type.Object(
              {
                title: Type.String(),
                description: Type.Optional(Type.String()),
                termsOfService: Type.Optional(Type.String()),
                contact: Type.Optional(Type.Ref('Contact')),
                license: Type.Optional(Type.Ref('License')),
                version: Type.String(),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Paths: Type.Object(
              {},
              {
                additionalProperties: false,
                patternProperties: { '^\\/': Type.Ref('PathItem'), '^x-': Type.Any() },
              },
            ),
            Tag: Type.Object(
              {
                name: Type.String(),
                description: Type.Optional(Type.String()),
                externalDocs: Type.Optional(Type.Ref('ExternalDocumentation')),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
            Schema: Type.Object(
              {
                title: Type.Optional(Type.String()),
                multipleOf: Type.Optional(Type.Number({ exclusiveMinimum: 0 })),
                maximum: Type.Optional(Type.Number()),
                exclusiveMaximum: Type.Optional(Type.Boolean({ default: false })),
                minimum: Type.Optional(Type.Number()),
                exclusiveMinimum: Type.Optional(Type.Boolean({ default: false })),
                maxLength: Type.Optional(Type.Integer({ minimum: 0 })),
                minLength: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
                pattern: Type.Optional(Type.String()),
                maxItems: Type.Optional(Type.Integer({ minimum: 0 })),
                minItems: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
                uniqueItems: Type.Optional(Type.Boolean({ default: false })),
                maxProperties: Type.Optional(Type.Integer({ minimum: 0 })),
                minProperties: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
                required: Type.Optional(
                  Type.Array(Type.String(), { minItems: 1, uniqueItems: true }),
                ),
                enum: Type.Optional(Type.Array(Type.Any(), { minItems: 1 })),
                type: Type.Optional(
                  Type.Union([
                    Type.Literal('array'),
                    Type.Literal('boolean'),
                    Type.Literal('integer'),
                    Type.Literal('number'),
                    Type.Literal('object'),
                    Type.Literal('string'),
                  ]),
                ),
                not: Type.Optional(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
                allOf: Type.Optional(
                  Type.Array(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
                ),
                oneOf: Type.Optional(
                  Type.Array(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
                ),
                anyOf: Type.Optional(
                  Type.Array(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
                ),
                items: Type.Optional(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
                properties: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([Type.Ref('Schema'), Type.Ref('Reference')]),
                  ),
                ),
                additionalProperties: Type.Optional(
                  Type.Union([Type.Ref('Schema'), Type.Ref('Reference'), Type.Boolean()], {
                    default: true,
                  }),
                ),
                description: Type.Optional(Type.String()),
                format: Type.Optional(Type.String()),
                default: Type.Optional(Type.Any()),
                nullable: Type.Optional(Type.Boolean({ default: false })),
                discriminator: Type.Optional(Type.Ref('Discriminator')),
                readOnly: Type.Optional(Type.Boolean({ default: false })),
                writeOnly: Type.Optional(Type.Boolean({ default: false })),
                example: Type.Optional(Type.Any()),
                externalDocs: Type.Optional(Type.Ref('ExternalDocumentation')),
                deprecated: Type.Optional(Type.Boolean({ default: false })),
                xml: Type.Optional(Type.Ref('XML')),
              },
              { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
            ),
          },
          'Schema',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/mcps',
    describeRoute({
      description:
        'List all MCP Proxy definitions on this Tyk Gateway. Each entry is a Tyk OAS document whose Tyk Vendor Extension extension marks it as an MCP Proxy definition.',
      operationId: 'listMCPs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Intersect([
                      Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
                      TykVendorExtensionSchema,
                    ]),
                  ),
                ),
              ),
            },
          },
          description: 'List of MCP Proxy definitions.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'Forbidden',
        },
      },
      summary: 'List MCP Proxy definitions.',
      tags: ['MCP Proxies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/mcps',
    describeRoute({
      description:
        'Create an MCP Proxy definition from a Tyk OAS document. The payload must\ncontain the Tyk Vendor Extension (`x-tyk-api-gateway`) extension with MCP configuration and is\nvalidated against the MCP JSON schema (`/tyk/schema?type=mcp`) before being\nstored. The Gateway must be reloaded (`POST /tyk/reload`) for the new MCP\nProxy definition to take effect.\n\nWhen `dryRun=true`, the definition is validated and returned without being\npersisted, written to disk, versioned, or reloaded. When `expand=true` is\nalso supplied for an internal REST-as-MCP proxy target such as\n`tyk://orders-rest/mcp`, the response includes the full derived\n`x-tyk-mcp-server.primitives` catalogue with selected tools marked\n`allow: true` and unselected tools marked `allow: false`. `expand=true`\nhas no effect for remote MCP proxy upstreams.\n',
      operationId: 'createMCP',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'added', key: 'e30bee13ad4248c3b529a4c58bb7be4e', status: 'ok' },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    ApiModifyKeySuccessSchema,
                    Type.Intersect([
                      Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
                      TykVendorExtensionSchema,
                    ]),
                  ]),
                ),
              ),
            },
          },
          description: 'MCP Proxy definition created, or validated dry-run OAS returned.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'the payload should contain x-tyk-api-gateway', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description:
            'Validation failed (invalid OAS, missing `x-tyk-api-gateway`, or schema violation).',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Create an MCP Proxy definition.',
      tags: ['MCP Proxies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dryRun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/mcps/:apiID',
    describeRoute({
      description:
        'Retrieve a single MCP Proxy definition by its ID. When `expand=true` is supplied for an internal REST-as-MCP proxy target, the response includes the full derived `x-tyk-mcp-server.primitives` catalogue with selected and unselected tools marked by `allow`. Normal reads return the stored definition exactly. `expand=true` has no effect for remote MCP proxy upstreams.',
      operationId: 'getMCP',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
                    TykVendorExtensionSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'The MCP Proxy definition.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'MCP Proxy definition not found.',
        },
      },
      summary: 'Get an MCP Proxy definition.',
      tags: ['MCP Proxies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
  .put(
    '/tyk/mcps/:apiID',
    describeRoute({
      description:
        'Update an existing MCP Proxy definition. Body is validated against the MCP JSON schema. A Gateway reload is required for changes to take effect.',
      operationId: 'updateMCP',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'modified',
                key: 'e30bee13ad4248c3b529a4c58bb7be4e',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'MCP Proxy definition updated.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'Validation failed.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'MCP Proxy definition not found.',
        },
      },
      summary: 'Update an MCP Proxy definition.',
      tags: ['MCP Proxies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
          TykVendorExtensionSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/mcps/:apiID',
    describeRoute({
      description:
        'Delete an MCP Proxy definition. A Gateway reload is required to unload the proxy from the running Gateway.',
      operationId: 'deleteMCP',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'deleted', key: 'e30bee13ad4248c3b529a4c58bb7be4e', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'MCP Proxy definition deleted.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'MCP Proxy definition not found.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'Delete failed.',
        },
      },
      summary: 'Delete an MCP Proxy definition.',
      tags: ['MCP Proxies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/cache/:apiID',
    describeRoute({
      description: 'Invalidate cache for the given API.',
      operationId: 'invalidateCache',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: 'cache invalidated', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Cache invalidated.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Cache invalidation failed.', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Invalidate cache.',
      tags: ['Cache Invalidation'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/cache/jwks/:apiID',
    describeRoute({
      description: 'Invalidate JWK cache for the given API.',
      operationId: 'invalidateJWKCache',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: 'cache invalidated', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Cache invalidated.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Invalidate cache for given API ID.',
      tags: ['JWK cache invalidation'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/cache/jwks',
    describeRoute({
      description: 'Invalidate JWK cache for all APIs.',
      operationId: 'invalidateJWKCacheForAllAPIs',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: 'cache invalidated', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Cache invalidated.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Invalidate JWK cache for all APIs',
      tags: ['JWK cache invalidation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/certs',
    describeRoute({
      description: 'List all certificates in the Tyk Gateway.',
      operationId: 'listCerts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                certIdList: { $ref: '#/components/examples/certIdList' },
                certificateBasicList: { $ref: '#/components/examples/certificateBasicList' },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([APIAllCertificateBasicsSchema, APIAllCertificatesSchema]),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'List certificates.',
      tags: ['Certs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org_id: Type.Optional(Type.String()),
          mode: Type.Optional(Type.Literal('detailed')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/certs',
    describeRoute({
      description: 'Add a certificate to the Tyk Gateway.',
      operationId: 'addCert',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                id: '5e9d9544a1dcd60001d0ed207c440d66ebb0a4629d21329808dce9091acf5f2fde328067a6e60e5347271d90',
                message: 'Certificate added',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(APICertificateStatusMessageSchema)),
            },
          },
          description: 'New certificate added.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Certificate with  ID already exists.', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'When certificates you send already exist in the gateway.',
        },
        '405': {
          content: {
            'application/json': {
              example: { message: 'Malformed request body', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Malformed request body.',
        },
      },
      summary: 'Add a certificate.',
      tags: ['Certs'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ org_id: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/certs/:certID',
    describeRoute({
      description:
        'Note that the certID path parameter can take a list of certIDs separated with commas (e.g /tyk/certs/certIDOne,certIDTwo).\n If you send a single certID it will return a single CertificateMeta object otherwise if you send more than two certIDs is will return an array of certificateMeta objects.',
      operationId: 'listCertsWithIDs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                certificateMetaExample: { $ref: '#/components/examples/certificateMetaExample' },
                certificateMetaListExample: {
                  $ref: '#/components/examples/certificateMetaListExample',
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    CertsCertificateMetaSchema,
                    Type.Union([Type.Array(CertsCertificateMetaSchema), Type.Null()]),
                  ]),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                message: 'Certificate with given SHA256 fingerprint not found.',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      summary:
        'Return one certificate or list multiple certificates in the Tyk Gateway given a comma separated list of cert IDs.',
      tags: ['Certs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ certID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/certs/:certID',
    describeRoute({
      description: 'Delete certificate by ID.',
      operationId: 'deleteCerts',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: 'removed', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Deleted certificate.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Delete certificate.',
      tags: ['Certs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ certID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ org_id: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/debug',
    describeRoute({
      description:
        'Used to test API definition by sending sample request and analysing output of both response and logs.',
      operationId: 'debugApiDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                logs: '{"level":"warning","msg":"Legacy path detected! Upgrade to extended....',
                message: 'ok',
                response:
                  '====== Request ======\nGET / HTTP/1.1\r\nHost: httpbin.org\r\n\r\n\n====== Response...',
              },
              schema: resolver(toStandardSchemaV1(TraceResponseSchema)),
            },
          },
          description: 'Success tracing request.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Unexpected failure:', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Test a Tyk Classic or Tyk OAS API definition.',
      tags: ['Debug'],
    }),
    validator('json', toStandardSchemaV1(TraceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/keys',
    describeRoute({
      description: 'List all the API keys.',
      operationId: 'listKeys',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiAllKeysSchema)) },
          },
          description: 'List of all API keys.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)) },
          },
          description: 'Disabled hashed key listing.',
        },
      },
      summary: 'List keys.',
      tags: ['Keys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/keys',
    describeRoute({
      description:
        'Tyk will generate the access token based on the OrgID specified in the API Definition and a random UUID. This ensures that keys can be owned by different API Owners should segmentation be needed at an organisational level.\n <br/><br/>\n  API keys without access_rights data will be written to all APIs on the system (this also means that they will be created across all SessionHandlers and StorageHandlers, it is recommended to always embed access_rights data in a key to ensure that only targeted APIs and their back-ends are written to.',
      operationId: 'addKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'added',
                key: '5e9d9544a1dcd60001d0ed20a2290376f89846b798b7e5197584ef6d',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'New key added.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                message: 'Failed to create key, ensure security settings are correct.',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Create a key.',
      tags: ['Keys'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          hashed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SessionStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/keys/:keyID',
    describeRoute({
      description:
        'Get session info about the specified key. Should return up to date rate limit and quota usage numbers.',
      operationId: 'getKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                access_rights: {
                  'itachi-api': {
                    allowed_urls: [{ methods: ['GET'], url: '/users' }],
                    api_id: '8ddd91f3cda9453442c477b06c4e2da4',
                    api_name: 'Itachi api',
                    limit: {
                      per: 60,
                      quota_max: 10000,
                      quota_remaining: 10000,
                      quota_renewal_rate: 3600,
                      rate: 1000,
                      throttle_interval: 10,
                      throttle_retry_limit: 10,
                    },
                    versions: ['Default'],
                  },
                },
                alias: 'portal-key',
                allowance: 1000,
                apply_policies: ['5ead7120575961000181867e'],
                date_created: '2024-08-09T14:40:34.87614+03:00',
                enable_detailed_recording: true,
                last_updated: '1723203634',
                meta_data: {
                  'new-update-key-sample': 'update-key-sample',
                  tyk_developer_id: '62b3fb9a1d5e4f00017226f5',
                  update: 'sample policy update',
                  user_type: 'mobile_user',
                },
                org_id: '5e9d9544a1dcd60001d0ed20',
                per: 60,
                quota_max: 10000,
                quota_renewal_rate: 3600,
                quota_renews: 1723207234,
                rate: 1000,
                tags: ['security', 'edge', 'edge-eu'],
                throttle_interval: 10,
                throttle_retry_limit: 10,
              },
              schema: resolver(toStandardSchemaV1(SessionStateSchema)),
            },
          },
          description: 'Key fetched.',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                message: 'Key requested by hash but key hashing is not enabled.',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'Key not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Key not found.',
        },
      },
      summary: 'Get a key with ID.',
      tags: ['Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          hashed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
  .put(
    '/tyk/keys/:keyID',
    describeRoute({
      description:
        ' You can also manually add keys to Tyk using your own key-generation algorithm. It is recommended that when using this approach to ensure that the OrgID being used in the API Definition and the key data is blank so that Tyk does not try to prepend or manage the key in any way.',
      operationId: 'updateKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'modified',
                key: '5e9d9544a1dcd60001d0ed20766d9a6ec6b4403b93a554feefef4708',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'Key updated.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'Key is not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Key not found.',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                message: 'Failed to create key, ensure security settings are correct.',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Update key.',
      tags: ['Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          suppress_reset: Type.Optional(Type.Literal('1')),
          hashed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SessionStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/keys/:keyID',
    describeRoute({
      description:
        'You can use this endpoint to import existing keys into Tyk or to create a new custom key.',
      operationId: 'createCustomKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'added', key: '5e9d9544a1dcd60001d0ed20customKey', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'New custom key added.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                message: 'Failed to create key, ensure security settings are correct.',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Create custom key / Import key',
      tags: ['Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          suppress_reset: Type.Optional(Type.Literal('1')),
          hashed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SessionStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/keys/:keyID',
    describeRoute({
      description:
        'Deleting a key will remove it permanently from the system, however analytics relating to that key will still be available.',
      operationId: 'deleteKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'deleted',
                key: '5e9d9544a1dcd60001d0ed20e7f75f9e03534825b7aef9df749582e5',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'Key deleted.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Failed to remove the key', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'There is no such key found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Key not found.',
        },
      },
      summary: 'Delete a key.',
      tags: ['Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          hashed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
  .post(
    '/tyk/keys/create',
    describeRoute({
      description: 'Create a key.',
      operationId: 'createKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'added',
                key: '5e9d9544a1dcd60001d0ed207eb558517c3c48fb826c62cc6f6161eb',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'Key created.',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                message:
                  'Failed to create key, keys must have at least one Access Rights record set.',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'No access right.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Unmarshalling failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Malformed body.',
        },
      },
      summary: 'Create a key.',
      tags: ['Keys'],
    }),
    validator('json', toStandardSchemaV1(SessionStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/keys/policy/:keyID',
    describeRoute({
      description: 'This will set policies to a hashed key.',
      operationId: 'setPoliciesToHashedKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'updated',
                key: '5e9d9544a1dcd60001d0ed207eb558517c3c48fb826c62cc6f6161eb',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'Updated hashed key.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: "Couldn't decode instruction", status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Malformed request body.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'Key not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Key not found.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Could not write key data.', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Set policies for a hashed key.',
      tags: ['Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    validator('json', toStandardSchemaV1(PolicyUpdateObjSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/keys/preview',
    describeRoute({
      description:
        'This will check if the body of a key definition is valid. And return a response with how the key would look like if you were to create it.',
      operationId: 'validateAKeyDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                access_rights: {
                  'itachi-api': {
                    allowed_urls: [{ methods: ['GET'], url: '/users' }],
                    api_id: '8ddd91f3cda9453442c477b06c4e2da4',
                    api_name: 'Itachi api',
                    limit: {
                      per: 60,
                      quota_max: 10000,
                      quota_remaining: 10000,
                      quota_renewal_rate: 3600,
                      rate: 1000,
                      throttle_interval: 10,
                      throttle_retry_limit: 10,
                    },
                    versions: ['Default'],
                  },
                },
                alias: 'portal-key',
                allowance: 1000,
                apply_policies: ['5ead7120575961000181867e'],
                date_created: '2024-08-09T14:40:34.87614+03:00',
                enable_detailed_recording: true,
                last_updated: '1723203634',
                meta_data: {
                  'new-update-key-sample': 'update-key-sample',
                  tyk_developer_id: '62b3fb9a1d5e4f00017226f5',
                  update: 'sample policy update',
                  user_type: 'mobile_user',
                },
                org_id: '5e9d9544a1dcd60001d0ed20',
                per: 60,
                quota_max: 10000,
                quota_renewal_rate: 3600,
                quota_renews: 1723207234,
                rate: 1000,
                tags: ['security', 'edge', 'edge-eu'],
                throttle_interval: 10,
                throttle_retry_limit: 10,
              },
              schema: resolver(toStandardSchemaV1(SessionStateSchema)),
            },
          },
          description: 'Key definition is valid.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Unmarshalling failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'This will validate a key definition.',
      tags: ['Keys'],
    }),
    validator('json', toStandardSchemaV1(SessionStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/oauth/clients/:apiID',
    describeRoute({
      description: 'OAuth Clients are organised by API ID, and therefore are queried as such.',
      operationId: 'listOAuthClients',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  api_id: 'b84fe1a04e5648927971c0557971565c',
                  client_id: '2a06b398c17f46908de3dffcb71ef87df',
                  description: 'google client',
                  meta_data: { user_id: '362b3fb9a1d5e4f00017226f5' },
                  redirect_uri: 'https://httpbin.org/ip',
                  secret: 'MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0',
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(NewClientRequestSchema))),
            },
          },
          description: 'Get OAuth client details or a list of OAuth clients',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Api no found' },
      },
      summary: 'List oAuth clients',
      tags: ['OAuth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/oauth/clients/:apiID/:keyName',
    describeRoute({
      description: 'Get OAuth client details tied to an api',
      operationId: 'getOAuthClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                client_id: '2a06b398c17f46908de3dffcb71ef87df',
                description: 'changed description sample',
                meta_data: { user_id: '362b3fb9a1d5e4f00017226f5' },
                redirect_uri: 'https://httpbin.org/ip',
                secret: 'MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0',
              },
              schema: resolver(toStandardSchemaV1(NewClientRequestSchema)),
            },
          },
          description: 'OAuth client details',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'OAuth Client ID not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'OAuth Client not found',
        },
      },
      summary: 'Get OAuth client',
      tags: ['OAuth'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/oauth/clients/:apiID/:keyName',
    describeRoute({
      description:
        'Allows you to update the metadata,redirecturi,description and Policy ID for an OAuth client.',
      operationId: 'updateOAuthClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                client_id: '2a06b398c17f46908de3dffcb71ef87df',
                description: 'changed description sample',
                meta_data: { user_id: '362b3fb9a1d5e4f00017226f5' },
                redirect_uri: 'https://httpbin.org/ip',
                secret: 'MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0',
              },
              schema: resolver(toStandardSchemaV1(NewClientRequestSchema)),
            },
          },
          description: 'OAuth client updated',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                message: "Policy access rights doesn't contain API this OAuth client belongs to",
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: "API doesn't exist", status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Unmarshalling failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'malformed request body',
        },
      },
      summary: 'Update OAuth metadata,redirecturi,description and Policy ID',
      tags: ['OAuth'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(NewClientRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/oauth/clients/:apiID/:keyName',
    describeRoute({
      description:
        'Please note that tokens issued with the client ID will still be valid until they expire.',
      operationId: 'deleteOAuthClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'deleted',
                key: '2a06b398c17f46908de3dffcb71ef87df',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'OAuth client deleted',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'OAuth Client ID not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Delete failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Delete OAuth client',
      tags: ['OAuth'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/oauth/clients/:apiID/:keyName/rotate',
    describeRoute({
      description: 'Generate a new secret',
      operationId: 'rotateOauthClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                client_id: '2a06b398c17f46908de3dffcb71ef87df',
                description: 'google client',
                meta_data: { user_id: '362b3fb9a1d5e4f00017226f5' },
                redirect_uri: 'https://httpbin.org/ip',
                secret: 'MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0',
              },
              schema: resolver(toStandardSchemaV1(NewClientRequestSchema)),
            },
          },
          description: 'New secret has been created',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: "API doesn't exist", status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Failure in storing client data', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Rotate the oath client secret',
      tags: ['OAuth'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/oauth/clients/:apiID/:keyName/tokens',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a list of all current tokens and their expiry date for a provided API ID and OAuth-client ID .If page query parameter is sent the tokens will be paginated. This endpoint will work only for newly created tokens.\n        <br/>\n        <br/>\n        You can control how long you want to store expired tokens in this list using `oauth_token_expired_retain_period` gateway option, which specifies retain period for expired tokens stored in Redis. By default expired token not get removed. See <a href="https://tyk.io/docs/configure/tyk-gateway-configuration-options/#a-name-oauth-token-expired-retain-period-a-oauth-token-expired-retain-period" target="_blank">here</a> for more details.',
      operationId: 'getOAuthClientTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                paginatedTokenExample: { $ref: '#/components/examples/paginatedTokenExample' },
                tokenListExample: { $ref: '#/components/examples/tokenListExample' },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    PaginatedOAuthClientTokensSchema,
                    Type.Union([Type.Array(OAuthClientTokenSchema), Type.Null()]),
                  ]),
                ),
              ),
            },
          },
          description: 'Tokens returned successfully.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'OAuth Client ID not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'OAuth Client ID not found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Get client tokens failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'List tokens for a provided API ID and OAuth-client ID',
      tags: ['OAuth'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/tyk/oauth/clients/apis/:appID',
    describeRoute({
      description:
        'Get all API IDs for APIs that have use_oauth2 enabled and use the client_id (appID) specified in the path parameter for OAuth2. You can use the org_id query parameter to specify from which organization you want the API IDs to be returned. To return APIs from all organizations, send org_id as an empty string.',
      operationId: 'getApisForOauthApp',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: ['b84fe1a04e5648927971c0557971565c'],
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
            },
          },
          description: 'Return an array of apis ids',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Get API IDs for APIS that use the specified client_id(appID) for OAuth',
      tags: ['OAuth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ orgID: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/oauth/clients/create',
    describeRoute({
      description:
        "Any OAuth keys must be generated with the help of a client ID. These need to be pre-registered with Tyk before they can be used (in a similar vein to how you would register your app with Twitter before attempting to ask user permissions using their API).\n        <br/><br/>\n        <h3>Creating OAuth clients with Access to Multiple APIs</h3>\n        New from Tyk Gateway 2.6.0 is the ability to create OAuth clients with access to more than one API. If you provide the api_id it works the same as in previous releases. If you don't provide the api_id the request uses policy access rights and enumerates APIs from their setting in the newly created OAuth-client.\n",
      operationId: 'createOAuthClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                client_id: '2a06b398c17f46908de3dffcb71ef87df',
                description: 'google client',
                meta_data: { user_id: '362b3fb9a1d5e4f00017226f5' },
                redirect_uri: 'https://httpbin.org/ip',
                secret: 'MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0',
              },
              schema: resolver(toStandardSchemaV1(NewClientRequestSchema)),
            },
          },
          description: 'Client created',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: "API doesn't exist", status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Api Not found',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Unmarshalling failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Unmarshalling failed',
        },
      },
      summary: 'Create new OAuth client',
      tags: ['OAuth'],
    }),
    validator('json', toStandardSchemaV1(NewClientRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/oauth/refresh/:keyName',
    describeRoute({
      description:
        'It is possible to invalidate refresh tokens in order to manage OAuth client access more robustly.',
      operationId: 'invalidateOAuthRefresh',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                action: 'deleted',
                key: '2a06b398c17f46908de3dffcb71ef87df',
                status: 'ok',
              },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'Deleted',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Missing parameter api_id', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'missing api_Id query parameter',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'API for this refresh token not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Failed to invalidate refresh token', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Invalidate OAuth refresh token',
      tags: ['OAuth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ api_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/oauth/revoke',
    describeRoute({
      description: 'revoke a single token',
      operationId: 'revokeSingleToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: 'token revoked successfully', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'token revoked',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'cannot parse form. Form malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'malformed form data',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'revoke token',
      tags: ['OAuth'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String({
            description: 'id of oauth client',
            examples: ['2a06b398c17f46908de3dffcb71ef87df'],
          }),
          org_id: Type.Optional(Type.String({ examples: ['6492f66e6ebbc56c6a6bf022'] })),
          token: Type.String({
            description: 'token to be revoked',
            examples: [
              'eyJvcmciOiI1ZTIwOTFjNGQ0YWVmY2U2MGMwNGZiOTIiLCJpZCI6IjIyODQ1NmFjNmJlMjRiMzI5MTIyOTdlODQ5NTc4NjJhIiwiaCI6Im11cm11cjY0In0=',
            ],
          }),
          token_type_hint: Type.Optional(
            Type.String({
              description:
                'type of token to be revoked, if sent then the accepted values are access_token and refresh_token. String value and optional, of not provided then it will attempt to remove access and refresh tokens that matches',
              examples: ['access_token'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/oauth/revoke_all',
    describeRoute({
      description: 'Revoke all the tokens for a given oauth client',
      operationId: 'revokeAllTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: 'tokens revoked successfully', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'tokens revoked',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'cannot parse form. Form malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'client_id is required', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'missing client id',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: "oauth client doesn't exist", status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'not found',
        },
      },
      summary: "Revoke all client's tokens",
      tags: ['OAuth'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String({
            description: 'id of oauth client',
            examples: ['2a06b398c17f46908de3dffcb71ef87df'],
          }),
          client_secret: Type.String({
            description: 'OAuth client secret to ensure that its a valid operation',
            examples: ['MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0'],
          }),
          org_id: Type.Optional(Type.String({ examples: ['6492f66e6ebbc56c6a6bf022'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/oauth/tokens',
    describeRoute({
      description: 'Purge all lapsed OAuth token',
      operationId: 'purgeLapsedOAuthTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: 'lapsed tokens purged', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'lapsed tokens purged successfully',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'unknown scope', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Sending a value other than lapsed in scope query',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '422': {
          content: {
            'application/json': {
              example: { message: 'scope parameter is required', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Missing lapsed query parameter',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'error purging lapsed tokens', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Purge lapsed OAuth tokens',
      tags: ['OAuth'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ scope: Type.Literal('lapsed') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/org/keys',
    describeRoute({
      description:
        "You can now set rate limits at the organisation level by using the following fields - allowance and rate. These are the number of allowed requests for the specified per value, and need to be set to the same value. If you don't want to have organisation level rate limiting, set 'rate' or 'per' to zero, or don't add them to your request.",
      operationId: 'listOrgKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { keys: ['5e9d9544a1dcd60001d0ed2008500e44fa644f939b640a4b8b4ea58c'] },
              schema: resolver(toStandardSchemaV1(ApiAllKeysSchema)),
            },
          },
          description: 'List of all org keys',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'ORG not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'ORG not found',
        },
      },
      summary: 'List Organisation Keys',
      tags: ['Organisation Quotas'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/org/keys/:keyID',
    describeRoute({
      description:
        'Get session info about specified organisation key. Should return up to date rate limit and quota usage numbers.',
      operationId: 'getOrgKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                access_rights: {
                  'itachi-api': {
                    allowed_urls: [{ methods: ['GET'], url: '/users' }],
                    api_id: '8ddd91f3cda9453442c477b06c4e2da4',
                    api_name: 'Itachi api',
                    limit: {
                      per: 60,
                      quota_max: 10000,
                      quota_remaining: 10000,
                      quota_renewal_rate: 3600,
                      rate: 1000,
                      throttle_interval: 10,
                      throttle_retry_limit: 10,
                    },
                    versions: ['Default'],
                  },
                },
                alias: 'portal-key',
                allowance: 1000,
                apply_policies: ['5ead7120575961000181867e'],
                date_created: '2024-08-09T14:40:34.87614+03:00',
                enable_detailed_recording: true,
                last_updated: '1723203634',
                meta_data: {
                  'new-update-key-sample': 'update-key-sample',
                  tyk_developer_id: '62b3fb9a1d5e4f00017226f5',
                  update: 'sample policy update',
                  user_type: 'mobile_user',
                },
                org_id: '5e9d9544a1dcd60001d0ed20',
                per: 60,
                quota_max: 10000,
                quota_renewal_rate: 3600,
                quota_renews: 1723207234,
                rate: 1000,
                tags: ['security', 'edge', 'edge-eu'],
                throttle_interval: 10,
                throttle_retry_limit: 10,
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    access_rights: Type.Optional(
                      Type.Union([
                        Type.Record(
                          Type.String(),
                          Type.Object({
                            allowed_urls: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object({
                                    methods: Type.Optional(
                                      Type.Union([Type.Array(Type.String()), Type.Null()]),
                                    ),
                                    url: Type.Optional(Type.String()),
                                  }),
                                ),
                                Type.Null(),
                              ]),
                            ),
                            api_id: Type.Optional(Type.String()),
                            api_name: Type.Optional(Type.String()),
                            limit: Type.Optional(
                              Type.Object({
                                per: Type.Optional(Type.Integer()),
                                quota_max: Type.Optional(Type.Integer()),
                                quota_remaining: Type.Optional(Type.Integer()),
                                quota_renewal_rate: Type.Optional(Type.Integer()),
                                rate: Type.Optional(Type.Integer()),
                                throttle_interval: Type.Optional(Type.Integer()),
                                throttle_retry_limit: Type.Optional(Type.Integer()),
                              }),
                            ),
                            versions: Type.Optional(
                              Type.Union([Type.Array(Type.String()), Type.Null()]),
                            ),
                          }),
                        ),
                        Type.Null(),
                      ]),
                    ),
                    alias: Type.Optional(Type.String()),
                    allowance: Type.Optional(Type.Integer()),
                    apply_policies: Type.Optional(
                      Type.Union([Type.Array(Type.String()), Type.Null()]),
                    ),
                    date_created: Type.Optional(Type.String({ format: 'date-time' })),
                    enable_detailed_recording: Type.Optional(Type.Boolean()),
                    last_updated: Type.Optional(Type.String()),
                    meta_data: Type.Optional(
                      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
                    ),
                    org_id: Type.Optional(Type.String()),
                    per: Type.Optional(Type.Integer()),
                    quota_max: Type.Optional(Type.Integer()),
                    quota_renewal_rate: Type.Optional(Type.Integer()),
                    quota_renews: Type.Optional(Type.Integer()),
                    rate: Type.Optional(Type.Integer()),
                    tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
                    throttle_interval: Type.Optional(Type.Integer()),
                    throttle_retry_limit: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'Org not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Org not found',
        },
      },
      summary: 'Get an Organisation Key',
      tags: ['Organisation Quotas'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ orgID: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/org/keys/:keyID',
    describeRoute({
      description:
        "This work similar to Keys API except that Key ID is always equals Organisation ID\n\nFor Gateway v2.6.0 onwards, you can now set rate limits at the organisation level by using the following fields - allowance and rate. These are the number of allowed requests for the specified per value, and need to be set to the same value. If you don't want to have organisation level rate limiting, set `rate` or `per` to zero, or don't add them to your request.",
      operationId: 'updateOrgKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                message: 'No such organisation found in Active API list',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Error writing to key store ', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Update Organisation Key',
      tags: ['Organisation Quotas'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ reset_quota: Type.Optional(Type.Literal('1')) })),
    ),
    validator('json', toStandardSchemaV1(SessionStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/org/keys/:keyID',
    describeRoute({
      description:
        'This work similar to Keys API except that Key ID is always equals Organisation ID',
      operationId: 'addOrgKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'added', key: 'e389ae00a2b145feaf28d6cc11f0f86d', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                message: 'No such organisation found in Active API list',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Error writing to key store ', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Create an organisation key',
      tags: ['Organisation Quotas'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ reset_quota: Type.Optional(Type.Literal('1')) })),
    ),
    validator('json', toStandardSchemaV1(SessionStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/org/keys/:keyID',
    describeRoute({
      description:
        'Deleting a key will remove all limits from organisation. It does not affects regular keys created within organisation.',
      operationId: 'deleteOrgKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'deleted', key: 'e389ae00a2b145feaf28d6cc11f0f86d', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Failed to remove the key', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'Org not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Org not found',
        },
      },
      summary: 'Delete Key',
      tags: ['Organisation Quotas'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ keyID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/policies',
    describeRoute({
      description: 'Retrieve all the policies in your Tyk instance. Returns an array policies.',
      operationId: 'listPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { policiesExample: { $ref: '#/components/examples/policiesExample' } },
              schema: resolver(toStandardSchemaV1(Type.Array(PolicySchema))),
            },
          },
          description: 'List of all policies.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'List policies.',
      tags: ['Policies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/policies',
    describeRoute({
      description: 'Create a policy in your Tyk Instance.',
      operationId: 'addPolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'added', key: '5ead7120575961000181867e', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'Policy created.',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Malformed request.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                message: 'Due to enabled service policy source, please use the Dashboard API.',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Create a policy.',
      tags: ['Policies'],
    }),
    validator('json', toStandardSchemaV1(PolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/policies/:polID',
    describeRoute({
      description: 'You can retrieve details of a single policy by ID in your Tyk instance.',
      operationId: 'getPolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                access_rights: {
                  '8ddd91f3cda9453442c477b06c4e2da4': {
                    allowed_urls: [{ methods: ['GET'], url: '/users' }],
                    api_id: '8ddd91f3cda9453442c477b06c4e2da4',
                    api_name: 'Itachi api',
                    disable_introspection: false,
                    versions: ['Default'],
                  },
                },
                active: true,
                hmac_enabled: false,
                id: '5ead7120575961000181867e',
                is_inactive: false,
                key_expires_in: 2592000,
                max_query_depth: -1,
                meta_data: { update: 'sample policy update', user_type: 'mobile_user' },
                name: 'Sample policy',
                partitions: {
                  acl: true,
                  complexity: false,
                  per_api: false,
                  quota: true,
                  rate_limit: true,
                },
                per: 60,
                quota_max: 10000,
                quota_renewal_rate: 3600,
                rate: 1000,
                tags: ['security'],
                throttle_interval: 10,
                throttle_retry_limit: 10,
              },
              schema: resolver(toStandardSchemaV1(PolicySchema)),
            },
          },
          description: 'Get details of a single policy.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'Policy not found', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Policy not found',
        },
      },
      summary: 'Get a policy.',
      tags: ['Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ polID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/policies/:polID',
    describeRoute({
      description: 'You can update a Policy in your Tyk Instance by ID.',
      operationId: 'updatePolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'modified', key: '5ead7120575961000181867e', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'Policy updated',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Request malformed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'malformed request',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Failed to create file!', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Update a policy.',
      tags: ['Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ polID: Type.String() }))),
    validator('json', toStandardSchemaV1(PolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/policies/:polID',
    describeRoute({
      description: 'Delete a policy by ID in your Tyk instance.',
      operationId: 'deletePolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { action: 'deleted', key: '5ead7120575961000181867e', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiModifyKeySuccessSchema)),
            },
          },
          description: 'Deleted policy by ID',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Must specify an apiID to update', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Policy Id not provided',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Delete failed', status: 'error' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Internal server error.',
        },
      },
      summary: 'Delete a policy.',
      tags: ['Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ polID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/reload',
    describeRoute({
      description:
        'Tyk is capable of reloading configurations without having to stop serving requests. This means that API configurations can be added at runtime, or even modified at runtime and those rules applied immediately without any downtime.',
      operationId: 'hotReload',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: '', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Reload gateway.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Hot-reload a single node.',
      tags: ['Hot Reload'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          block: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/tyk/reload/group',
    describeRoute({
      description:
        'To reload a whole group of Tyk nodes (without using the Dashboard or host manager). You can send an API request to a single node, this node will then send a notification through the pub/sub infrastructure to all other listening nodes (including the host manager if it is being used to manage Nginx) which will then trigger a global reload.',
      operationId: 'hotReloadGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: '', status: 'ok' },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Reload the Tyk Gateway.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
      },
      summary: 'Hot-reload a group of Tyk nodes.',
      tags: ['Hot Reload'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/schema',
    describeRoute({
      description: 'Get OAS schema definition using a version.',
      operationId: 'getSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { message: '', status: 'Success' },
              schema: resolver(toStandardSchemaV1(OASSchemaResponseSchema)),
            },
          },
          description: 'OAS schema response.',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                message: 'Attempted administrative access with invalid or missing key!',
                status: 'error',
              },
              schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'Schema not found for version "4"', status: 'Failed' },
              schema: resolver(toStandardSchemaV1(OASSchemaResponseSchema)),
            },
          },
          description: 'Version not found',
        },
      },
      summary: 'Get OAS schema.',
      tags: ['Schema'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ oasVersion: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
