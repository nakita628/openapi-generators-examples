import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  tags: v.array(TagSchema),
                  nextCursor: v.pipe(
                    v.nullable(v.string()),
                    v.description('Cursor for the next page, or null if no more results.'),
                  ),
                }),
              ),
            },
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
    validator(
      'query',
      v.object({
        nameContains: v.optional(v.string()),
        sort: v.optional(v.picklist(['name', 'usage', 'relevance']), 'usage'),
        attachedBy: v.optional(v.picklist(['ai', 'human', 'none'])),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
            'application/json': {
              schema: resolver(v.object({ id: v.string(), name: v.string() })),
            },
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
    validator('json', v.object({ name: v.string() })),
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
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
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
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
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
              schema: resolver(v.object({ id: v.string(), name: v.string() })),
            },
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
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
    validator('json', v.partial(v.object({ name: v.string() }))),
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
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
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
