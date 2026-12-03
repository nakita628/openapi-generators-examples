import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagIdSchema,
  PaginatedBookmarksSchema,
  CursorSchema,
  ErrorSchema,
  TagSchema,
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

export const tagsHandler = new Hono()
  .get(
    '/tags',
    describeRoute({
      operationId: 'listTags',
      description:
        'Retrieve a paginated list of all tags. Supports filtering by name, attached-by source, and sorting by name, usage count, or relevance.',
      summary: 'Get all tags',
      tags: ['Tags'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A paginated list of tags with usage counts.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    tags: Type.Array(TagSchema),
                    nextCursor: Type.Union([
                      Type.String({
                        description: 'Cursor for the next page, or null if no more results.',
                      }),
                      Type.Null(),
                    ]),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nameContains: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('name'), Type.Literal('usage'), Type.Literal('relevance')], {
              default: 'usage',
            }),
          ),
          attachedBy: Type.Optional(
            Type.Union([Type.Literal('ai'), Type.Literal('human'), Type.Literal('none')]),
          ),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    describeRoute({
      operationId: 'createTag',
      description:
        "Create a new tag. Tag names are normalized (trimmed and converted to the user's preferred tag style).",
      summary: 'Create a new tag',
      tags: ['Tags'],
      security: [{ bearerAuth: [] }],
      responses: {
        '201': {
          description: 'The created tag.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() })),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId',
    describeRoute({
      operationId: 'getTag',
      description: 'Retrieve a single tag by its ID, including the number of bookmarks using it.',
      summary: 'Get a single tag',
      tags: ['Tags'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The requested tag with usage statistics.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tagId',
    describeRoute({
      operationId: 'deleteTag',
      description: 'Delete a tag. This removes the tag from all bookmarks it was attached to.',
      summary: 'Delete a tag',
      tags: ['Tags'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — the tag was deleted successfully.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tags/:tagId',
    describeRoute({
      operationId: 'updateTag',
      description: 'Rename a tag. The new name will be normalized and trimmed.',
      summary: 'Update a tag',
      tags: ['Tags'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The updated tag.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() })),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    validator('json', toStandardSchemaV1(Type.Object({ name: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/bookmarks',
    describeRoute({
      operationId: 'getTagBookmarks',
      description:
        'Retrieve a paginated list of all bookmarks that have the specified tag attached.',
      summary: 'Get bookmarks with a tag',
      tags: ['Tags'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A paginated list of bookmarks that have the specified tag.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedBookmarksSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tagId: TagIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: "Sort order by creation date. Defaults to 'desc'.",
              default: 'desc',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(CursorSchema),
          includeContent: Type.Optional(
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
