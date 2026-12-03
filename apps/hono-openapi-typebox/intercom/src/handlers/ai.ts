import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContentImportSourceSchema,
  ContentImportSourcesListSchema,
  CreateContentImportSourceRequestSchema,
  CreateExternalPageRequestSchema,
  ErrorSchema,
  ExternalPageSchema,
  ExternalPagesListSchema,
  IntercomVersionSchema,
  TagSchema,
  UpdateContentImportSourceRequestSchema,
  UpdateExternalPageRequestSchema,
  UnauthorizedResponse,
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

export const aiHandler = new Hono()
  .get(
    '/ai/content_import_sources',
    describeRoute({
      summary: 'List content import sources',
      tags: ['AI Content'],
      operationId: 'listContentImportSources',
      description:
        'You can retrieve a list of all content import sources for a workspace.\n\n`total_count` and `pages.total_pages` are worked out from every content import source in the workspace, including deleted ones that the list leaves out, so both can be higher than the number of sources you get back across all pages. The last pages can be short or empty.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    data: [
                      {
                        id: 33,
                        type: 'content_import_source',
                        last_synced_at: 1734537259,
                        status: 'active',
                        url: 'https://support.example.com/us/1',
                        sync_behavior: 'automatic',
                        created_at: 1734537259,
                        updated_at: 1734537259,
                        audience_ids: [],
                      },
                      {
                        id: 34,
                        type: 'content_import_source',
                        last_synced_at: 1734537259,
                        status: 'active',
                        url: 'https://support.example.com/us/2',
                        sync_behavior: 'automatic',
                        created_at: 1734537259,
                        updated_at: 1734537259,
                        audience_ids: [],
                      },
                      {
                        id: 35,
                        type: 'content_import_source',
                        last_synced_at: 1734537259,
                        status: 'active',
                        url: 'https://support.example.com/us/3',
                        sync_behavior: 'automatic',
                        created_at: 1734537259,
                        updated_at: 1734537259,
                        audience_ids: [],
                      },
                    ],
                    pages: { type: 'pages', page: 1, per_page: 50, total_pages: 1 },
                    total_count: 3,
                    type: 'list',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ContentImportSourcesListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Invalid page': {
                  value: {
                    type: 'error.list',
                    request_id: '6c1f2a54-8d0b-4e0e-9a43-0f5b1d7a2c11',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Page must be greater than or equal to 1',
                      },
                    ],
                  },
                },
                'Page size too large': {
                  value: {
                    type: 'error.list',
                    request_id: 'b7d94e0a-3f52-4c58-8a1e-52c0e9d36f27',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Page size must be less than or equal to 150',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '9e554e0f-ed0a-4fc6-b141-105d70c9d485',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/content_import_sources',
    describeRoute({
      summary: 'Create a content import source',
      tags: ['AI Content'],
      operationId: 'createContentImportSource',
      description:
        'You can create a new content import source by sending a POST request to this endpoint.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: 36,
                    type: 'content_import_source',
                    last_synced_at: 1734537261,
                    status: 'active',
                    url: 'https://www.example.com',
                    sync_behavior: 'api',
                    created_at: 1734537261,
                    updated_at: 1734537261,
                    audience_ids: [],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ContentImportSourceSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Missing parameter': {
                  value: {
                    type: 'error.list',
                    request_id: '0a7e5c31-9b24-4d86-b3f1-6e8d2c4a9f15',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'sync_behavior is a required parameter',
                      },
                    ],
                  },
                },
                'Invalid URL': {
                  value: {
                    type: 'error.list',
                    request_id: '73d1b8e6-4c0a-4f59-82d7-a5e91c3b0f48',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'URL must be a valid URI with a http or https protocol',
                      },
                    ],
                  },
                },
                'Sync behavior must be api': {
                  value: {
                    type: 'error.list',
                    request_id: 'c5f09a27-3e81-4b6d-9a42-d8b17e6c0a93',
                    errors: [{ code: 'parameter_invalid', message: 'Sync behavior must be api' }],
                  },
                },
                'Invalid audience IDs': {
                  value: {
                    type: 'error.list',
                    request_id: '1e6b3d98-a2c7-4f05-8b91-47d0c5e2a6f3',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'audience_ids contains invalid audience references',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '31262ee6-aa3b-4748-a260-a1084754ebae',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(CreateContentImportSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/content_import_sources/:source_id',
    describeRoute({
      summary: 'Retrieve a content import source',
      operationId: 'getContentImportSource',
      description:
        'You can retrieve a content import source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      tags: ['AI Content'],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: 38,
                    type: 'content_import_source',
                    last_synced_at: 1734537265,
                    status: 'active',
                    url: 'https://support.example.com/us/5',
                    sync_behavior: 'api',
                    created_at: 1734537265,
                    updated_at: 1734537265,
                    audience_ids: [],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ContentImportSourceSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '5556d3dd-d4e2-4424-9757-2ad0accb52e5',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Content import source not found',
          content: {
            'application/json': {
              examples: {
                'Content import source not found': {
                  value: {
                    type: 'error.list',
                    request_id: '2f8a6d13-5b7c-4e49-b0d2-9e1c4a7f3b58',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ source_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/content_import_sources/:source_id',
    describeRoute({
      summary: 'Update a content import source',
      tags: ['AI Content'],
      operationId: 'updateContentImportSource',
      description:
        'You can update an existing content import source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: 39,
                    type: 'content_import_source',
                    last_synced_at: 1734537267,
                    status: 'active',
                    url: 'https://www.example.com',
                    sync_behavior: 'api',
                    created_at: 1734537267,
                    updated_at: 1734537267,
                    audience_ids: [],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ContentImportSourceSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Missing parameter': {
                  value: {
                    type: 'error.list',
                    request_id: '9d3a1f60-5e27-4c84-a0b6-2f7c8e1d4b59',
                    errors: [
                      { code: 'parameter_not_found', message: 'url is a required parameter' },
                    ],
                  },
                },
                'Sync behavior must be api': {
                  value: {
                    type: 'error.list',
                    request_id: '4b8e2c75-0d19-4a63-95f8-e3a1b7c60d24',
                    errors: [{ code: 'parameter_invalid', message: 'Sync behavior must be api' }],
                  },
                },
                'Invalid audience IDs': {
                  value: {
                    type: 'error.list',
                    request_id: 'f2c75a09-6b3e-4d18-b4a7-80e9d1c35f62',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'audience_ids contains invalid audience references',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'cb4a6795-2cdb-44f9-adb7-0624702f7e8a',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Content import source not found',
          content: {
            'application/json': {
              examples: {
                'Content import source not found': {
                  value: {
                    type: 'error.list',
                    request_id: '2f8a6d13-5b7c-4e49-b0d2-9e1c4a7f3b58',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ source_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(UpdateContentImportSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/content_import_sources/:source_id',
    describeRoute({
      summary: 'Delete a content import source',
      operationId: 'deleteContentImportSource',
      description:
        'You can delete a content import source by making a DELETE request this endpoint. This will also delete all external pages that were imported from this source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      tags: ['AI Content'],
      responses: {
        '204': { description: 'successful' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '093e1dd9-996a-4154-a64c-80803a5c2084',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Content import source not found',
          content: {
            'application/json': {
              examples: {
                'Content import source not found': {
                  value: {
                    type: 'error.list',
                    request_id: '2f8a6d13-5b7c-4e49-b0d2-9e1c4a7f3b58',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ source_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages',
    describeRoute({
      summary: 'List external pages',
      tags: ['AI Content'],
      operationId: 'listExternalPages',
      description:
        'You can retrieve a list of all external pages for a workspace.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    data: [
                      {
                        id: '19',
                        type: 'external_page',
                        title: 'My External Content',
                        html: '<h1>Hello world</h1><p>This is external content</p>',
                        url: 'https://support.example.com/us/3',
                        ai_agent_availability: true,
                        ai_copilot_availability: true,
                        ai_sales_agent_availability: true,
                        fin_availability: true,
                        locale: 'en',
                        source_id: 42,
                        external_id: '3',
                        audience_ids: [],
                        tags: { type: 'tag.list', tags: [] },
                        created_at: 1734537269,
                        updated_at: 1734537269,
                        last_ingested_at: 1734537269,
                      },
                      {
                        id: '18',
                        type: 'external_page',
                        title: 'My External Content',
                        html: '<h1>Hello world</h1><p>This is external content</p>',
                        url: 'https://support.example.com/us/2',
                        ai_agent_availability: true,
                        ai_copilot_availability: true,
                        ai_sales_agent_availability: true,
                        fin_availability: true,
                        locale: 'en',
                        source_id: 41,
                        external_id: '2',
                        audience_ids: [],
                        tags: { type: 'tag.list', tags: [] },
                        created_at: 1734537269,
                        updated_at: 1734537269,
                        last_ingested_at: 1734537269,
                      },
                      {
                        id: '17',
                        type: 'external_page',
                        title: 'My External Content',
                        html: '<h1>Hello world</h1><p>This is external content</p>',
                        url: 'https://support.example.com/us/1',
                        ai_agent_availability: true,
                        ai_copilot_availability: true,
                        ai_sales_agent_availability: true,
                        fin_availability: true,
                        locale: 'en',
                        source_id: 40,
                        external_id: '1',
                        audience_ids: [],
                        tags: { type: 'tag.list', tags: [] },
                        created_at: 1734537269,
                        updated_at: 1734537269,
                        last_ingested_at: 1734537269,
                      },
                    ],
                    pages: { type: 'pages', page: 1, per_page: 50, total_pages: 1 },
                    total_count: 3,
                    type: 'list',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExternalPagesListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Invalid page': {
                  value: {
                    type: 'error.list',
                    request_id: '6c1f2a54-8d0b-4e0e-9a43-0f5b1d7a2c11',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Page must be greater than or equal to 1',
                      },
                    ],
                  },
                },
                'Page size too large': {
                  value: {
                    type: 'error.list',
                    request_id: 'b7d94e0a-3f52-4c58-8a1e-52c0e9d36f27',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Page size must be less than or equal to 150',
                      },
                    ],
                  },
                },
                'Page limit exceeded': {
                  value: {
                    type: 'error.list',
                    request_id: 'd2a8f6c1-5b3e-4a79-8e0d-7c41f9b2a6e3',
                    errors: [
                      { code: 'bad_request', message: 'page limit reached, please use scroll API' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'bd0c53dd-d3fd-4095-be25-94537a8ba364',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages',
    describeRoute({
      summary: 'Create an external page (or update an external page by external ID)',
      tags: ['AI Content'],
      operationId: 'createExternalPage',
      description:
        'You can create a new external page by sending a POST request to this endpoint. If an external page already exists with the specified source_id and external_id, it will be updated instead.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '21',
                    type: 'external_page',
                    title: 'Test',
                    html: '<html><body><h1>Test</h1></body></html>',
                    url: 'https://www.example.com',
                    ai_agent_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    fin_availability: true,
                    locale: 'en',
                    source_id: 44,
                    external_id: 'abc1234',
                    audience_ids: [1, 2],
                    tags: { type: 'tag.list', tags: [] },
                    created_at: 1734537273,
                    updated_at: 1734537274,
                    last_ingested_at: 1734537274,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExternalPageSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Missing parameter': {
                  value: {
                    type: 'error.list',
                    request_id: '3a9d6e21-8f04-4b7c-a5d3-1c0e7b92f846',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'external_id is a required parameter',
                      },
                    ],
                  },
                },
                'Unsupported locale': {
                  value: {
                    type: 'error.list',
                    request_id: 'a8e14c63-2d75-4f09-b1a8-6d3f90c5e7b2',
                    errors: [{ code: 'parameter_invalid', message: 'Locale must be supported' }],
                  },
                },
                'Source is not an API source': {
                  value: {
                    type: 'error.list',
                    request_id: '5f0b9d84-1a36-4e72-8c4d-b27e5a1f0c69',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Content Import Source must have API sync behaviour',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '205ffc13-1b25-43b2-a176-cb817af5f899',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Content import source or audience not found',
          content: {
            'application/json': {
              examples: {
                'Content import source not found': {
                  value: {
                    type: 'error.list',
                    request_id: '58c2f0b9-7e14-4a3d-a6c8-1d9b3e5f7a02',
                    errors: [
                      {
                        code: 'content_import_source_not_found',
                        message: 'Content Import Source not found',
                      },
                    ],
                  },
                },
                'Unknown audience IDs': {
                  value: {
                    type: 'error.list',
                    request_id: 'e9a30c47-1b6d-4d52-8f0a-7c5e2b9d1a36',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'audience_ids contains unknown audience IDs: 999',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(CreateExternalPageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages/:page_id',
    describeRoute({
      summary: 'Retrieve an external page',
      tags: ['AI Content'],
      operationId: 'getExternalPage',
      description:
        'You can retrieve an external page.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '23',
                    type: 'external_page',
                    title: 'My External Content',
                    html: '<h1>Hello world</h1><p>This is external content</p>',
                    url: 'https://support.example.com/us/6',
                    ai_agent_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    fin_availability: true,
                    locale: 'en',
                    source_id: 46,
                    external_id: '5',
                    audience_ids: [],
                    tags: { type: 'tag.list', tags: [] },
                    created_at: 1734537278,
                    updated_at: 1734537278,
                    last_ingested_at: 1734537278,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExternalPageSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '504cde98-f786-4f64-b373-e26a6a41fd11',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'External page not found',
          content: {
            'application/json': {
              examples: {
                'External page not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'd41b7e92-6a03-4f8c-91e5-3c2a8b0f6d74',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ page_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/external_pages/:page_id',
    describeRoute({
      summary: 'Update an external page',
      tags: ['AI Content'],
      operationId: 'updateExternalPage',
      description:
        'You can update an existing external page (if it was created via the API).\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '24',
                    type: 'external_page',
                    title: 'Test',
                    html: '<html><body><h1>Test</h1></body></html>',
                    url: 'https://www.example.com',
                    ai_agent_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    fin_availability: true,
                    locale: 'en',
                    source_id: 47,
                    external_id: '5678',
                    audience_ids: [1, 2],
                    tags: { type: 'tag.list', tags: [] },
                    created_at: 1734537280,
                    updated_at: 1734537281,
                    last_ingested_at: 1734537281,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExternalPageSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              examples: {
                'Missing parameter': {
                  value: {
                    type: 'error.list',
                    request_id: 'e07c4a15-9b62-4d38-a1f5-c3d8b6e20a74',
                    errors: [
                      { code: 'parameter_not_found', message: 'html is a required parameter' },
                    ],
                  },
                },
                'Source cannot be changed': {
                  value: {
                    type: 'error.list',
                    request_id: '2d9f6b30-7a58-4c14-93e6-0b4a1d8c5f27',
                    errors: [{ code: 'parameter_invalid', message: "You can't update source_id" }],
                  },
                },
                'Unsupported locale': {
                  value: {
                    type: 'error.list',
                    request_id: 'b61a3e97-4c08-4f25-8d70-9e5c2a1b7d43',
                    errors: [{ code: 'parameter_invalid', message: 'Locale must be supported' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '8217b189-b908-4562-962d-2a19a7b77f25',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'External page, content import source or audience not found',
          content: {
            'application/json': {
              examples: {
                'External page not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'd41b7e92-6a03-4f8c-91e5-3c2a8b0f6d74',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Content import source not found': {
                  value: {
                    type: 'error.list',
                    request_id: '58c2f0b9-7e14-4a3d-a6c8-1d9b3e5f7a02',
                    errors: [
                      {
                        code: 'content_import_source_not_found',
                        message: 'Content Import Source not found',
                      },
                    ],
                  },
                },
                'Unknown audience IDs': {
                  value: {
                    type: 'error.list',
                    request_id: 'e9a30c47-1b6d-4d52-8f0a-7c5e2b9d1a36',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'audience_ids contains unknown audience IDs: 999',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ page_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(UpdateExternalPageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:page_id',
    describeRoute({
      summary: 'Delete an external page',
      tags: ['AI Content'],
      operationId: 'deleteExternalPage',
      description:
        'Sending a DELETE request for an external page will remove it from the content library UI and from being used for AI answers.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '22',
                    type: 'external_page',
                    title: 'My External Content',
                    html: '',
                    url: 'https://support.example.com/us/5',
                    ai_agent_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    fin_availability: true,
                    locale: 'en',
                    source_id: 45,
                    external_id: '4',
                    audience_ids: [],
                    tags: { type: 'tag.list', tags: [] },
                    created_at: 1734537276,
                    updated_at: 1734537276,
                    last_ingested_at: 1734537276,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExternalPageSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2380cdd5-c4a0-451a-b07d-a6f4b720add3',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'External page not found',
          content: {
            'application/json': {
              examples: {
                'External page not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'd41b7e92-6a03-4f8c-91e5-3c2a8b0f6d74',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ page_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages/:external_page_id/tags',
    describeRoute({
      summary: 'Add a tag to an external page',
      tags: ['AI Content', 'Tags'],
      operationId: 'attachTagToExternalPage',
      description:
        "Apply an existing tag to an external page. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission. Pages uploaded as files can't be tagged and return a 404.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n",
      responses: {
        '200': {
          description: 'Tag applied',
          content: {
            'application/json': {
              examples: {
                'Tag applied': {
                  value: {
                    type: 'tag',
                    id: '7522907',
                    name: 'Independent',
                    applied_at: 1663597223,
                    applied_by: { type: 'admin', id: '1234' },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TagSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                Forbidden: {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'forbidden',
                        message: 'Not authorized to manage knowledge base content',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'External page, tag or teammate not found',
          content: {
            'application/json': {
              examples: {
                'External page not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8a3e4f88-ae65-433a-b4eb-46780ffc5402',
                    errors: [{ code: 'tag_not_found', message: 'Tag not found' }],
                  },
                },
                'Admin not found': {
                  value: {
                    type: 'error.list',
                    request_id: '7a34a204-9fae-5335-b818-1da0df3b5234',
                    errors: [{ code: 'admin_not_found', message: 'Admin not found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_page_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            examples: ['7522907'],
          }),
          admin_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
                examples: ['1234'],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:external_page_id/tags/:id',
    describeRoute({
      summary: 'Remove a tag from an external page',
      tags: ['AI Content', 'Tags'],
      operationId: 'detachTagFromExternalPage',
      description:
        "Remove a tag from an external page. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission. Pages uploaded as files can't be tagged and return a 404.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n",
      responses: {
        '200': {
          description: 'Tag removed',
          content: {
            'application/json': {
              examples: {
                'Tag removed': {
                  value: {
                    type: 'tag',
                    id: '7522907',
                    name: 'Independent',
                    applied_at: null,
                    applied_by: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TagSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                Forbidden: {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'forbidden',
                        message: 'Not authorized to manage knowledge base content',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'External page or tag not found',
          content: {
            'application/json': {
              examples: {
                'External page not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8a3e4f88-ae65-433a-b4eb-46780ffc5402',
                    errors: [{ code: 'tag_not_found', message: 'Tag not found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ external_page_id: Type.String(), id: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
