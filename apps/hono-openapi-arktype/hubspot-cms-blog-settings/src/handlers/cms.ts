import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BlogSchema,
  BlogLanguageCloneRequestVNextSchema,
  BlogVersionSchema,
  CollectionResponseWithTotalBlogSchema,
  CollectionResponseWithTotalBlogVersionSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
  ErrorResponse,
} from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/blog-settings/2026-09/settings',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve all blogs',
      description:
        'Get the list of blogs. Results can be limited and filtered by creation or updated date.',
      operationId: 'get-/cms/blog-settings/2026-09/settings',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseWithTotalBlogSchema),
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
      type({
        'after?': 'string',
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Add a blog to a multi-language group',
      description: 'Attach a blog to a multi-language group.',
      operationId: 'post-/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', AttachToLangPrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Create a language variation from an existing blog',
      description: 'Create a new language variation from an existing blog.',
      operationId:
        'post-/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BlogSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', BlogLanguageCloneRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Remove a blog from a multi-language group',
      description: 'Detaches a blog from a multi-language group.',
      operationId: 'post-/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', DetachFromLangGroupRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Set primary language to match a specific blog',
      description: 'Set a blog as the primary language of a multi-language group.',
      operationId: 'put-/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', SetNewLanguagePrimaryRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/update-languages',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Update blog languages',
      description: 'Explicitly set new languages for each blog in a multi-language group.',
      operationId: 'post-/cms/blog-settings/2026-09/settings/multi-language/update-languages',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', UpdateLanguagesRequestVNextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a blog',
      description: 'Retrieve a specific blog by its ID.',
      operationId: 'get-/cms/blog-settings/2026-09/settings/{blogId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BlogSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('param', type({ blogId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId/revisions',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Get all blog revisions',
      description:
        'Get the list of blog revisions. Results can be limited and filtered by creation or updated date.',
      operationId: 'get-/cms/blog-settings/2026-09/settings/{blogId}/revisions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseWithTotalBlogVersionSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('param', type({ blogId: 'string' })),
    validator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/blog-settings/2026-09/settings/:blogId/revisions/:revisionId',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Get a specific blog revision',
      description: 'Get a specific blog revision.',
      operationId: 'get-/cms/blog-settings/2026-09/settings/{blogId}/revisions/{revisionId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BlogVersionSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('param', type({ blogId: 'string', revisionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
