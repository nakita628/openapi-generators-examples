import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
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
    validator('param', z.object({ blogId: z.string().meta({ examples: [null] }) })),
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
    validator('param', z.object({ blogId: z.string().meta({ examples: [null] }) })),
    validator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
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
    validator(
      'param',
      z.object({
        blogId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
