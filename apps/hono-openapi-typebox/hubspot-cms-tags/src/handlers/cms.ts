import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputJsonNodeSchema,
  BatchInputStringSchema,
  BatchInputTagSchema,
  BatchResponseTagSchema,
  BatchResponseTagWithErrorsSchema,
  CollectionResponseWithTotalTagForwardPagingSchema,
  CursorPagedResultBlogAuthorLongSchema,
  CursorPagedResultBlogPostLongSchema,
  CursorPagedResultTagLongSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  TagSchema,
  TagCloneRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
  ErrorResponse,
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

export const cmsHandler = new Hono()
  .get(
    '/cms/blogs/2026-09/authors/cursor',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Authors',
      description:
        'Retrieve a list of blog authors using cursor-based pagination. This endpoint allows filtering by creation and update timestamps, sorting, and limiting the number of results per page. It is useful for managing and displaying blog authors in a paginated format.',
      operationId: 'get-/cms/blogs/2026-09/authors/cursor_/cms/blogs/v3/authors/cursor',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CursorPagedResultBlogAuthorLongSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
          property: Type.Optional(Type.String({ examples: [null] })),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/authors/cursor/query',
    describeRoute({
      tags: ['Basic'],
      summary: 'Query authors',
      description:
        'Retrieve a list of blog authors using various filters and sorting options. This endpoint supports pagination and allows filtering by creation and update timestamps. It is useful for fetching specific authors based on their creation or update dates, or for retrieving archived authors.',
      operationId: 'get-/cms/blogs/2026-09/authors/cursor/query_/cms/blogs/v3/authors/cursor/query',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CursorPagedResultBlogAuthorLongSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
          property: Type.Optional(Type.String({ examples: [null] })),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/posts/cursor',
    describeRoute({
      tags: ['Basic'],
      summary: 'List posts',
      description:
        'Retrieve a list of blog posts using cursor-based pagination. This endpoint allows filtering by creation and update timestamps, sorting, and limiting the number of results per page. It is useful for fetching large sets of blog posts efficiently.',
      operationId: 'get-/cms/blogs/2026-09/posts/cursor_/cms/blogs/v3/posts/cursor',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CursorPagedResultBlogPostLongSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
          property: Type.Optional(Type.String({ examples: [null] })),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/posts/cursor/query',
    describeRoute({
      tags: ['Basic'],
      summary: 'Query Posts',
      description:
        'Retrieve a list of blog posts using various filters and sorting options. This endpoint supports pagination and allows you to filter posts based on creation or update times, sort them, and specify properties to include in the response. It can also include archived posts if specified.',
      operationId: 'get-/cms/blogs/2026-09/posts/cursor/query_/cms/blogs/v3/posts/cursor/query',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CursorPagedResultBlogPostLongSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
          property: Type.Optional(Type.String({ examples: [null] })),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/tags',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get all Blog Tags',
      description:
        'Get the list of blog tags. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
      operationId: 'get-/cms/blogs/2026-09/tags_getPage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseWithTotalTagForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
          property: Type.Optional(Type.String({ examples: [null] })),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a new Blog Tag',
      description: 'Create a new Blog Tag.',
      operationId: 'post-/cms/blogs/2026-09/tags_create',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/archive',
    describeRoute({
      tags: ['Batch'],
      summary: 'Delete a batch of Blog Tags',
      description: 'Delete the Blog Tag objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/tags/batch/archive_archiveBatch',
      responses: {
        '204': { description: 'No content', content: {} },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseTagWithErrorsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(BatchInputStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/create',
    describeRoute({
      tags: ['Batch'],
      summary: 'Create a batch of Blog Tags',
      description: 'Create the Blog Tag objects detailed in the request body.',
      operationId: 'post-/cms/blogs/2026-09/tags/batch/create_createBatch',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseTagSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseTagWithErrorsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(BatchInputTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Retrieve a batch of Blog Tags',
      description: 'Retrieve the Blog Tag objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/tags/batch/read_readBatch',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseTagSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseTagWithErrorsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          archived: Type.Optional(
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
    validator('json', toStandardSchemaV1(BatchInputStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/update',
    describeRoute({
      tags: ['Batch'],
      summary: 'Update a batch of Blog Tags',
      description: 'Update the Blog Tag objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/tags/batch/update_updateBatch',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseTagSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseTagWithErrorsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          archived: Type.Optional(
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
    validator('json', toStandardSchemaV1(BatchInputJsonNodeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/tags/cursor',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Tags',
      description:
        'Retrieve a list of blog tags from your HubSpot account. This endpoint supports filtering by creation and update timestamps, sorting, and pagination. It is useful for managing and organizing tags associated with blog posts.',
      operationId: 'get-/cms/blogs/2026-09/tags/cursor_/cms/blogs/v3/tags/cursor',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CursorPagedResultTagLongSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
          property: Type.Optional(Type.String({ examples: [null] })),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/tags/cursor/query',
    describeRoute({
      tags: ['Basic'],
      summary: 'Query Tags',
      description:
        'Retrieve a list of blog tags with various filtering and sorting options. This endpoint supports pagination and can return archived tags if specified. Use this endpoint to manage and organize your blog tags effectively.',
      operationId: 'get-/cms/blogs/2026-09/tags/cursor/query_/cms/blogs/v3/tags/cursor/query',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CursorPagedResultTagLongSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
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
          property: Type.Optional(Type.String({ examples: [null] })),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Attach a Blog Tag to a multi-language group',
      description: 'Attach a Blog Tag to a multi-language group.',
      operationId:
        'post-/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group_attachToLangGroup',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(AttachToLangPrimaryRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/create-language-variation',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Create a new language variation',
      description: 'Create a new language variation from an existing Blog Tag',
      operationId:
        'post-/cms/blogs/2026-09/tags/multi-language/create-language-variation_createLangVariation',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(TagCloneRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Detach a Blog Tag from a multi-language group',
      description: 'Detach a Blog Tag from a multi-language group.',
      operationId:
        'post-/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group_detachFromLangGroup',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(DetachFromLangGroupRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description: 'Set a Blog Tag as the primary language of a multi-language group.',
      operationId: 'put-/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary_setLangPrimary',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(SetNewLanguagePrimaryRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/update-languages',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description: 'Explicitly set new languages for each Blog Tag in a multi-language group.',
      operationId: 'post-/cms/blogs/2026-09/tags/multi-language/update-languages_updateLangs',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(UpdateLanguagesRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/tags/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a Blog Tag',
      description: 'Retrieve the Blog Tag object identified by the id in the path.',
      operationId: 'get-/cms/blogs/2026-09/tags/{objectId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          property: Type.Optional(Type.String({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/blogs/2026-09/tags/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a Blog Tag',
      description: 'Delete the Blog Tag object identified by the id in the path.',
      operationId: 'delete-/cms/blogs/2026-09/tags/{objectId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          archived: Type.Optional(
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
  .patch(
    '/cms/blogs/2026-09/tags/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update a Blog Tag',
      description:
        'Sparse updates a single Blog Tag object identified by the id in the path.\nAll the column values need not be specified. Only the that need to be modified can be specified.\n',
      operationId: 'patch-/cms/blogs/2026-09/tags/{objectId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          archived: Type.Optional(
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
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
