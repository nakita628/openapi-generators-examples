import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(CollectionResponseWithTotalBlogSchema)),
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
    '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
    describeRoute({
      tags: ['Multi-language'],
      summary: 'Add a blog to a multi-language group',
      description: 'Attach a blog to a multi-language group.',
      operationId: 'post-/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(AttachToLangPrimaryRequestVNextSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlogSchema)), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(BlogLanguageCloneRequestVNextSchema)),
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
    validator('json', toStandardSchemaV1(DetachFromLangGroupRequestVNextSchema)),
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
    validator('json', toStandardSchemaV1(SetNewLanguagePrimaryRequestVNextSchema)),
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
    validator('json', toStandardSchemaV1(UpdateLanguagesRequestVNextSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlogSchema)), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ blogId: Type.String({ examples: [null] }) })),
    ),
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
              schema: resolver(toStandardSchemaV1(CollectionResponseWithTotalBlogVersionSchema)),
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
      toStandardSchemaV1(Type.Object({ blogId: Type.String({ examples: [null] }) })),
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
    '/cms/blog-settings/2026-09/settings/:blogId/revisions/:revisionId',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Get a specific blog revision',
      description: 'Get a specific blog revision.',
      operationId: 'get-/cms/blog-settings/2026-09/settings/{blogId}/revisions/{revisionId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlogVersionSchema)),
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
          blogId: Type.String({ examples: [null] }),
          revisionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
