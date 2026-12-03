import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  tags: z.array(TagSchema),
                  nextCursor: z
                    .string()
                    .nullable()
                    .meta({ description: 'Cursor for the next page, or null if no more results.' }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nameContains: z.string().exactOptional(),
        sort: z.enum(['name', 'usage', 'relevance']).default('usage').exactOptional(),
        attachedBy: z.enum(['ai', 'human', 'none']).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
              schema: resolver(z.object({ id: z.string(), name: z.string() })),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
      },
    }),
    validator('json', z.object({ name: z.string() })),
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
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ tagId: TagIdSchema })),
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
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ tagId: TagIdSchema })),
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
              schema: resolver(z.object({ id: z.string(), name: z.string() })),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ tagId: TagIdSchema })),
    validator('json', z.object({ name: z.string().exactOptional() })),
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
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ tagId: TagIdSchema })),
    validator(
      'query',
      z.object({
        sortOrder: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: "Sort order by creation date. Defaults to 'desc'." })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Maximum number of items to return per page.' })
          .exactOptional(),
        cursor: CursorSchema.exactOptional(),
        includeContent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
