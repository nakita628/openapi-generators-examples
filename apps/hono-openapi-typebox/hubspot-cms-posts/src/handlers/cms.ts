import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputBlogPostSchema,
  BatchInputJsonNodeSchema,
  BatchInputStringSchema,
  BatchResponseBlogPostSchema,
  BatchResponseBlogPostWithErrorsSchema,
  BlogPostSchema,
  BlogPostLanguageCloneRequestVNextSchema,
  BlogPostVersionSchema,
  CollectionResponseWithTotalBlogPostForwardPagingSchema,
  CollectionResponseWithTotalBlogPostVersionSchema,
  ContentCloneRequestVNextSchema,
  ContentScheduleRequestVNextSchema,
  CursorPagedResultBlogAuthorLongSchema,
  CursorPagedResultBlogPostLongSchema,
  CursorPagedResultTagLongSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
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
        'Retrieve a list of blog authors using various query parameters to filter and sort the results. This endpoint supports pagination and can return archived authors if specified.',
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
        'Retrieve a list of blog authors with optional filters for creation and update timestamps. This endpoint supports pagination and sorting, allowing you to efficiently manage large datasets of authors.',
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
    '/cms/blogs/2026-09/posts',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get all posts',
      description:
        'Retrieve all blog posts, with paging and filtering options. This method would be useful for an integration that ingests posts and suggests edits.',
      operationId: 'get-/cms/blogs/2026-09/posts_getPage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseWithTotalBlogPostForwardPagingSchema),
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
    '/cms/blogs/2026-09/posts',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a new post',
      description: 'Create a new blog post, specifying its content in the request body.',
      operationId: 'post-/cms/blogs/2026-09/posts_create',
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(BlogPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/batch/archive',
    describeRoute({
      tags: ['Batch'],
      summary: 'Delete a batch of blog posts',
      description:
        'Delete a blog post by ID. \nNote: This is not the same as the in-app `archive` function. To perform a dashboard `archive` send an normal update with the `archivedInDashboard` field set to `true`.',
      operationId: 'post-/cms/blogs/2026-09/posts/batch/archive_archive',
      responses: {
        '204': { description: 'No content', content: {} },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseBlogPostWithErrorsSchema)),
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
    '/cms/blogs/2026-09/posts/batch/create',
    describeRoute({
      tags: ['Batch'],
      summary: 'Create a batch of blog posts',
      description: 'Create a batch of blog posts, specifying their content in the request body.',
      operationId: 'post-/cms/blogs/2026-09/posts/batch/create_create',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseBlogPostSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseBlogPostWithErrorsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(BatchInputBlogPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Retrieve a batch of Blog Posts',
      description: 'Retrieve a batch of blog posts by ID. identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/posts/batch/read_read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseBlogPostSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseBlogPostWithErrorsSchema)),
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
    '/cms/blogs/2026-09/posts/batch/update',
    describeRoute({
      tags: ['Batch'],
      summary: 'Update a batch of Blog Posts',
      description: 'Update a batch of blog posts.',
      operationId: 'post-/cms/blogs/2026-09/posts/batch/update_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseBlogPostSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseBlogPostWithErrorsSchema)),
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
  .post(
    '/cms/blogs/2026-09/posts/clone',
    describeRoute({
      tags: ['Basic'],
      summary: 'Clone a blog post',
      description: 'Clone a blog post, making a copy of it in a new blog post.',
      operationId: 'post-/cms/blogs/2026-09/posts/clone_clone',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(ContentCloneRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/posts/cursor',
    describeRoute({
      tags: ['Basic'],
      summary: 'List posts',
      description:
        'Retrieve a list of blog posts with optional filtering and sorting capabilities. This endpoint supports pagination and allows you to specify date ranges for creation and update times, as well as sorting preferences. It is useful for obtaining an overview of blog posts, including archived ones if desired.',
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
        'Retrieve blog posts from the HubSpot CMS using various query parameters to filter and sort the results. This endpoint supports pagination and allows you to specify date ranges for creation and updates, as well as sorting options. It is useful for fetching a list of posts with specific criteria, such as posts created after a certain date or posts that have been archived.',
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
  .post(
    '/cms/blogs/2026-09/posts/multi-language/attach-to-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Attach post to a multi-language group',
      description:
        'Attach a blog post to a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      operationId:
        'post-/cms/blogs/2026-09/posts/multi-language/attach-to-lang-group_attachToLangGroup',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(AttachToLangPrimaryRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/multi-language/create-language-variation',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Create a language variation',
      description: 'Create a new language variation from an existing blog post',
      operationId:
        'post-/cms/blogs/2026-09/posts/multi-language/create-language-variation_createLangVariation',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(BlogPostLanguageCloneRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/multi-language/detach-from-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Detach post from a multi-language group',
      description:
        'Detach a blog post from a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      operationId:
        'post-/cms/blogs/2026-09/posts/multi-language/detach-from-lang-group_detachFromLangGroup',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(DetachFromLangGroupRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/blogs/2026-09/posts/multi-language/set-new-lang-primary',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description:
        'Set the primary language of a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content) to the language of the provided post (specified as an ID in the request body)',
      operationId:
        'put-/cms/blogs/2026-09/posts/multi-language/set-new-lang-primary_setLangPrimary',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(SetNewLanguagePrimaryRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/multi-language/update-languages',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description:
        'Explicitly set new languages for each post in a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      operationId: 'post-/cms/blogs/2026-09/posts/multi-language/update-languages_updateLangs',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(UpdateLanguagesRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/schedule',
    describeRoute({
      tags: ['Basic'],
      summary: 'Schedule a post to be published',
      description: 'Schedule a blog post to be published at a specified time.',
      operationId: 'post-/cms/blogs/2026-09/posts/schedule_schedule',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(ContentScheduleRequestVNextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/posts/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a blog post',
      description: 'Retrieve a blog post by the post ID.',
      operationId: 'get-/cms/blogs/2026-09/posts/{objectId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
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
    '/cms/blogs/2026-09/posts/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a blog post',
      description: 'Delete a blog post by ID.',
      operationId: 'delete-/cms/blogs/2026-09/posts/{objectId}_archive',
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
    '/cms/blogs/2026-09/posts/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update a post',
      description:
        'Partially updates a single blog post by ID. You only need to specify the values that you want to update.',
      operationId: 'patch-/cms/blogs/2026-09/posts/{objectId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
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
    validator('json', toStandardSchemaV1(BlogPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/posts/:objectId/draft',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve the full draft version of the Blog Post',
      description: 'Retrieve the full draft version of a blog post.',
      operationId: 'get-/cms/blogs/2026-09/posts/{objectId}/draft_getDraftById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/blogs/2026-09/posts/:objectId/draft',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update the draft of a post',
      description:
        'Partially updates the draft version of a single blog post by ID. You only need to specify the values that you want to update.',
      operationId: 'patch-/cms/blogs/2026-09/posts/{objectId}/draft_updateDraft',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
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
    validator('json', toStandardSchemaV1(BlogPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/:objectId/draft/push-live',
    describeRoute({
      tags: ['Basic'],
      summary: 'Publish blog post draft',
      description:
        'Publish the draft version of the blog post, sending its content to the live page.',
      operationId: 'post-/cms/blogs/2026-09/posts/{objectId}/draft/push-live_pushLive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/:objectId/draft/reset',
    describeRoute({
      tags: ['Basic'],
      summary: 'Reset post draft to the live version',
      description:
        'Discard all drafted content, resetting the draft to contain the content in the currently published version.',
      operationId: 'post-/cms/blogs/2026-09/posts/{objectId}/draft/reset_resetDraft',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/posts/:objectId/revisions',
    describeRoute({
      tags: ['Revisions'],
      summary: 'Retrieves all previous versions of a post',
      description: 'Retrieve all the previous versions of a blog post.',
      operationId: 'get-/cms/blogs/2026-09/posts/{objectId}/revisions_getPreviousVersions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseWithTotalBlogPostVersionSchema),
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
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          before: Type.Optional(Type.String({ examples: [null] })),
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
    '/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId',
    describeRoute({
      tags: ['Revisions'],
      summary: 'Retrieve a previous version of a blog post',
      description: 'Retrieve a previous version of a blog post.',
      operationId:
        'get-/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}_getPreviousVersion',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostVersionSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Type.String({ examples: [null] }),
          revisionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId/restore',
    describeRoute({
      tags: ['Revisions'],
      summary: 'Restore a previous version',
      description: 'Restores a blog post to one of its previous versions.',
      operationId:
        'post-/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore_restorePreviousVersion',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Type.String({ examples: [null] }),
          revisionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId/restore-to-draft',
    describeRoute({
      tags: ['Revisions'],
      summary: 'Restore a draft to a previous version',
      description:
        'Takes a specified version of a blog post, sets it as the new draft version of the blog post.',
      operationId:
        'post-/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore-to-draft_restorePreviousVersionToDraft',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogPostSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Type.String({ examples: [null] }),
          revisionId: Codec(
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
  .get(
    '/cms/blogs/2026-09/tags/cursor',
    describeRoute({
      tags: ['Basic'],
      summary: 'List tags',
      description:
        'Retrieve a list of blog tags from your HubSpot account. This endpoint supports pagination and filtering based on creation and update timestamps. It is useful for managing and organizing your blog content by tags.',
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
        'Retrieve a list of blog tags using various filters and sorting options. This endpoint supports pagination and allows you to filter tags based on creation and update timestamps. It is useful for managing and organizing blog content by tags.',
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
