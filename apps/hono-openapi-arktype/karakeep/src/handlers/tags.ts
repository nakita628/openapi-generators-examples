import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagIdSchema,
  PaginatedBookmarksSchema,
  CursorSchema,
  ErrorSchema,
  TagSchema,
} from '../components'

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
                type({
                  tags: type(TagSchema).array(),
                  nextCursor: type('string | null').describe(
                    'Cursor for the next page, or null if no more results.',
                  ),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'nameContains?': 'string',
        'sort?': "'name' | 'usage' | 'relevance'",
        'attachedBy?': "'ai' | 'human' | 'none'",
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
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
            'application/json': { schema: resolver(type({ id: 'string', name: 'string' })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', type({ name: 'string' })),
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
          content: { 'application/json': { schema: resolver(TagSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ tagId: TagIdSchema })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ tagId: TagIdSchema })),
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
            'application/json': { schema: resolver(type({ id: 'string', name: 'string' })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ tagId: TagIdSchema })),
    validator('json', type({ 'name?': 'string' })),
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
          content: { 'application/json': { schema: resolver(PaginatedBookmarksSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ tagId: TagIdSchema })),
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
