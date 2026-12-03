import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputBlogAuthorSchema,
  BatchInputJsonNodeSchema,
  BatchInputStringSchema,
  BatchResponseBlogAuthorSchema,
  BatchResponseBlogAuthorWithErrorsSchema,
  BlogAuthorSchema,
  BlogAuthorCloneRequestVNextSchema,
  CollectionResponseWithTotalBlogAuthorForwardPagingSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
  ErrorResponse,
} from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/blogs/2026-09/authors',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get all Blog Authors',
      description:
        'Get the list of blog authors. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
      operationId: 'get-/cms/blogs/2026-09/authors_getPage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseWithTotalBlogAuthorForwardPagingSchema),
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
    '/cms/blogs/2026-09/authors',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a new Blog Author',
      description: 'Create a new Blog Author.',
      operationId: 'post-/cms/blogs/2026-09/authors_create',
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
          content: { 'application/json': { schema: resolver(BlogAuthorSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', BlogAuthorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/authors/batch/archive',
    describeRoute({
      tags: ['Batch'],
      summary: 'Delete a batch of Blog Authors',
      description: 'Delete the Blog Author objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/authors/batch/archive_archiveBatch',
      responses: {
        '204': { description: 'No content', content: {} },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseBlogAuthorWithErrorsSchema),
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
    '/cms/blogs/2026-09/authors/batch/create',
    describeRoute({
      tags: ['Batch'],
      summary: 'Create a batch of Blog Authors',
      description: 'Create the Blog Author objects detailed in the request body.',
      operationId: 'post-/cms/blogs/2026-09/authors/batch/create_createBatch',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(BatchResponseBlogAuthorSchema), example: null },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseBlogAuthorWithErrorsSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', BatchInputBlogAuthorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/authors/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Retrieve a batch of Blog Authors',
      description: 'Retrieve the Blog Author objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/authors/batch/read_readBatch',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(BatchResponseBlogAuthorSchema), example: null },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseBlogAuthorWithErrorsSchema),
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
    '/cms/blogs/2026-09/authors/batch/update',
    describeRoute({
      tags: ['Batch'],
      summary: 'Update a batch of Blog Authors',
      description: 'Update the Blog Author objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/authors/batch/update_updateBatch',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(BatchResponseBlogAuthorSchema), example: null },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(BatchResponseBlogAuthorWithErrorsSchema),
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
    '/cms/blogs/2026-09/authors/multi-language/attach-to-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Attach a Blog Author to a multi-language group',
      description: 'Attach a Blog Author to a multi-language group.',
      operationId:
        'post-/cms/blogs/2026-09/authors/multi-language/attach-to-lang-group_attachToLangGroup',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', AttachToLangPrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/authors/multi-language/create-language-variation',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Create a new language variation',
      description: 'Create a new language variation from an existing Blog Author.',
      operationId:
        'post-/cms/blogs/2026-09/authors/multi-language/create-language-variation_createLangVariation',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BlogAuthorSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', BlogAuthorCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/authors/multi-language/detach-from-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Detach a Blog Author from a multi-language group',
      description: 'Detach a Blog Author from a multi-language group.',
      operationId:
        'post-/cms/blogs/2026-09/authors/multi-language/detach-from-lang-group_detachFromLangGroup',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', DetachFromLangGroupRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/blogs/2026-09/authors/multi-language/set-new-lang-primary',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description: 'Set a Blog Author as the primary language of a multi-language group.',
      operationId:
        'put-/cms/blogs/2026-09/authors/multi-language/set-new-lang-primary_setLangPrimary',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', SetNewLanguagePrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blogs/2026-09/authors/multi-language/update-languages',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description: 'Explicitly set new languages for each Blog Author in a multi-language group.',
      operationId: 'post-/cms/blogs/2026-09/authors/multi-language/update-languages_updateLangs',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', UpdateLanguagesRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blogs/2026-09/authors/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a Blog Author',
      description: 'Retrieve the Blog Author object identified by the id in the path.',
      operationId: 'get-/cms/blogs/2026-09/authors/{objectId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BlogAuthorSchema), example: null } },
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
    '/cms/blogs/2026-09/authors/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a Blog Author',
      description: 'Delete the Blog Author object identified by the id in the path.',
      operationId: 'delete-/cms/blogs/2026-09/authors/{objectId}_archive',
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
    '/cms/blogs/2026-09/authors/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update a Blog Author',
      description:
        'Sparse updates a single Blog Author object identified by the id in the path.\nAll the column values need not be specified. Only the that need to be modified can be specified.\n',
      operationId: 'patch-/cms/blogs/2026-09/authors/{objectId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BlogAuthorSchema), example: null } },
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
    validator('json', BlogAuthorSchema),
    (c) => { throw new Error('Not implemented') },
  )
