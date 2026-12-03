import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BookmarkIdSchema,
  ListIdSchema,
  PaginatedBookmarksSchema,
  CursorSchema,
  ErrorSchema,
  ListSchema,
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

export const listsHandler = new Hono()
  .get(
    '/lists',
    describeRoute({
      operationId: 'listLists',
      description:
        'Retrieve all bookmark lists for the authenticated user, including both manual and smart lists.',
      summary: 'Get all lists',
      tags: ['Lists'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'All lists owned by or shared with the current user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ lists: Type.Array(ListSchema) }))),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    describeRoute({
      operationId: 'createList',
      description:
        'Create a new bookmark list. Lists can be manual (bookmarks are added explicitly) or smart (bookmarks are matched automatically by a search query).',
      summary: 'Create a new list',
      tags: ['Lists'],
      security: [{ bearerAuth: [] }],
      responses: {
        '201': {
          description: 'The created list.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ListSchema)) } },
        },
        '400': {
          description:
            'Bad request — invalid input data (e.g., smart list missing query, or manual list with a query).',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 100 }),
          description: Type.Optional(Type.String({ minLength: 0, maxLength: 500 })),
          icon: Type.String(),
          type: Type.Optional(
            Type.Union([Type.Literal('manual'), Type.Literal('smart')], { default: 'manual' }),
          ),
          query: Type.Optional(Type.String({ minLength: 1 })),
          parentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:listId',
    describeRoute({
      operationId: 'getList',
      description: 'Retrieve a single list by its ID.',
      summary: 'Get a single list',
      tags: ['Lists'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The requested list.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ListSchema)) } },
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
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ listId: ListIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:listId',
    describeRoute({
      operationId: 'deleteList',
      description:
        'Delete a list. This removes the list only — bookmarks within it are not deleted.',
      summary: 'Delete a list',
      tags: ['Lists'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — the list was deleted successfully.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ listId: ListIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/lists/:listId',
    describeRoute({
      operationId: 'updateList',
      description:
        'Partially update a list. Only the fields provided in the request body will be updated.',
      summary: 'Update a list',
      tags: ['Lists'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The updated list.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ListSchema)) } },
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
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ listId: ListIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
          description: Type.Optional(
            Type.Union([Type.String({ minLength: 0, maxLength: 500 }), Type.Null()]),
          ),
          icon: Type.Optional(Type.String()),
          parentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          query: Type.Optional(Type.String({ minLength: 1 })),
          public: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:listId/bookmarks',
    describeRoute({
      operationId: 'getListBookmarks',
      description:
        "Retrieve a paginated list of bookmarks within the specified list. For smart lists, bookmarks are computed from the list's query.",
      summary: 'Get bookmarks in a list',
      tags: ['Lists'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A paginated list of bookmarks in the specified list.',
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
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ listId: ListIdSchema }))),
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
  .put(
    '/lists/:listId/bookmarks/:bookmarkId',
    describeRoute({
      operationId: 'addBookmarkToList',
      description:
        'Add a bookmark to a manual list. This operation is idempotent — adding an already-present bookmark has no effect.',
      summary: 'Add a bookmark to a list',
      tags: ['Lists'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — the bookmark was added to the list successfully.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'List or bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:listId/bookmarks/:bookmarkId',
    describeRoute({
      operationId: 'removeBookmarkFromList',
      description: 'Remove a bookmark from a manual list.',
      summary: 'Remove a bookmark from a list',
      tags: ['Lists'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — the bookmark was removed from the list successfully.' },
        '400': {
          description: 'Bookmark is not in the list.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
          description: 'List or bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
