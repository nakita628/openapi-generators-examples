import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BookmarkIdSchema,
  ListIdSchema,
  PaginatedBookmarksSchema,
  CursorSchema,
  ErrorSchema,
  ListSchema,
} from '../components'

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
            'application/json': { schema: resolver(v.object({ lists: v.array(ListSchema) })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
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
          content: { 'application/json': { schema: resolver(ListSchema) } },
        },
        '400': {
          description:
            'Bad request — invalid input data (e.g., smart list missing query, or manual list with a query).',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
        icon: v.string(),
        type: v.optional(v.picklist(['manual', 'smart']), 'manual'),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        parentId: v.optional(v.nullable(v.string())),
      }),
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
          content: { 'application/json': { schema: resolver(ListSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ listId: ListIdSchema })),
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
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ listId: ListIdSchema })),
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
          content: { 'application/json': { schema: resolver(ListSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ listId: ListIdSchema })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
          icon: v.string(),
          parentId: v.nullable(v.string()),
          query: v.pipe(v.string(), v.minCodePoints(1)),
          public: v.boolean(),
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
          content: { 'application/json': { schema: resolver(PaginatedBookmarksSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ listId: ListIdSchema })),
    validator(
      'query',
      v.object({
        sortOrder: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description("Sort order by creation date. Defaults to 'desc'."),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of items to return per page.'),
          ),
        ),
        cursor: v.optional(CursorSchema),
        includeContent: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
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
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'List or bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'List or bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
