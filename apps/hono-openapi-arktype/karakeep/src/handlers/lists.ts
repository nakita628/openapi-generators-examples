import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type({ lists: type(ListSchema).array() })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        icon: 'string',
        'type?': "'manual' | 'smart'",
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'parentId?': 'string | null',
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ listId: ListIdSchema })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ listId: ListIdSchema })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ listId: ListIdSchema })),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        ).or('null'),
        'icon?': 'string',
        'parentId?': 'string | null',
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'public?': 'boolean',
      }),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'List not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ listId: ListIdSchema })),
    validator(
      'query',
      type({
        'sortOrder?': type("'asc' | 'desc'").describe(
          "Sort order by creation date. Defaults to 'desc'.",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'List or bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'List or bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
