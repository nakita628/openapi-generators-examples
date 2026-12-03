import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(CursorPagedResultBlogAuthorLongSchema),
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
          property: v.pipe(v.string(), v.metadata({ examples: [null] })),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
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
              schema: resolver(CursorPagedResultBlogAuthorLongSchema),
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
          property: v.pipe(v.string(), v.metadata({ examples: [null] })),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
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
              schema: resolver(CollectionResponseWithTotalBlogPostForwardPagingSchema),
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
          property: v.pipe(v.string(), v.metadata({ examples: [null] })),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', BlogPostSchema),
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
              schema: resolver(BatchResponseBlogPostWithErrorsSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', BatchInputStringSchema),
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
            'application/json': { schema: resolver(BatchResponseBlogPostSchema), example: null },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseBlogPostWithErrorsSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', BatchInputBlogPostSchema),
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
            'application/json': { schema: resolver(BatchResponseBlogPostSchema), example: null },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseBlogPostWithErrorsSchema),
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
      v.partial(
        v.object({
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    validator('json', BatchInputStringSchema),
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
            'application/json': { schema: resolver(BatchResponseBlogPostSchema), example: null },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseBlogPostWithErrorsSchema),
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
      v.partial(
        v.object({
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    validator('json', BatchInputJsonNodeSchema),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', ContentCloneRequestVNextSchema),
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
              schema: resolver(CursorPagedResultBlogPostLongSchema),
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
          property: v.pipe(v.string(), v.metadata({ examples: [null] })),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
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
              schema: resolver(CursorPagedResultBlogPostLongSchema),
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
          property: v.pipe(v.string(), v.metadata({ examples: [null] })),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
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
    validator('json', AttachToLangPrimaryRequestVNextSchema),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', BlogPostLanguageCloneRequestVNextSchema),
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
    validator('json', DetachFromLangGroupRequestVNextSchema),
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
    validator('json', SetNewLanguagePrimaryRequestVNextSchema),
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
    validator('json', UpdateLanguagesRequestVNextSchema),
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
    validator('json', ContentScheduleRequestVNextSchema),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'param',
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
          property: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    validator('json', BlogPostSchema),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'param',
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator('json', BlogPostSchema),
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
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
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
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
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
              schema: resolver(CollectionResponseWithTotalBlogPostVersionSchema),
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
      v.object({ objectId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          before: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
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
            v.metadata({ examples: [null] }),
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
            'application/json': { schema: resolver(BlogPostVersionSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'param',
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        revisionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        revisionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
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
          content: { 'application/json': { schema: resolver(BlogPostSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        revisionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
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
            'application/json': { schema: resolver(CursorPagedResultTagLongSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
          property: v.pipe(v.string(), v.metadata({ examples: [null] })),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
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
            'application/json': { schema: resolver(CursorPagedResultTagLongSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          createdBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
          property: v.pipe(v.string(), v.metadata({ examples: [null] })),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          updatedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
