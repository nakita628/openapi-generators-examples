import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  APIErrorResponseSchema,
  BookmarkSchema,
  BookmarkPaginatedResultSchema,
  RawBodySchema,
  EventArraySchema,
  DeletedBookmarkResponseSchema,
} from '../components'

export const bookmarksHandler = new Hono()
  .get(
    '/bookmarks',
    describeRoute({
      operationId: 'getBookmarks',
      summary: 'Get bookmarks',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'List of bookmarks',
          content: { 'application/json': { schema: resolver(BookmarkPaginatedResultSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        id: z
          .union([
            z.string().max(255).meta({ description: 'Bookmark ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Bookmark ID' })),
            ),
          ])
          .meta({ description: 'Filter by bookmark IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .meta({ description: 'Bookmark name' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[A-z0-9-_]+$/)
                  .max(155)
                  .meta({ description: 'Bookmark name' }),
              ),
            ),
          ])
          .meta({ description: 'Filter by bookmark name' })
          .exactOptional(),
        webhook_id: z
          .union([
            z.string().max(255).meta({ description: 'Connection ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Connection ID' })),
            ),
          ])
          .meta({ description: 'Filter by associated connection ID' })
          .exactOptional(),
        event_data_id: z
          .union([
            z.string().max(255).meta({ description: 'Event Data ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Event Data ID' })),
            ),
          ])
          .meta({ description: 'Filter by associated event data ID' })
          .exactOptional(),
        label: z
          .union([
            z.string().max(255).meta({ description: 'Bookmark label' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Bookmark label' })),
            ),
          ])
          .meta({ description: 'Filter by label' })
          .exactOptional(),
        last_used_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable().meta({ description: 'Last used date' }),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by last used date' })
          .exactOptional(),
        order_by: z
          .union([
            z.literal('created_at'),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('created_at')).length(2),
            ),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['asc', 'desc'])).length(2),
            ),
          ])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(255),
          )
          .meta({ description: 'Result set size' })
          .exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks',
    describeRoute({
      operationId: 'createBookmark',
      summary: 'Create a bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'A single bookmark',
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.strictObject({
        event_data_id: z
          .string()
          .max(255)
          .meta({ description: 'ID of the event data to bookmark' }),
        webhook_id: z.string().max(255).meta({ description: 'ID of the associated connection' }),
        label: z.string().max(255).meta({ description: 'Descriptive name of the bookmark' }),
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the bookmark' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:id',
    describeRoute({
      operationId: 'getBookmark',
      summary: 'Get a single bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'A single bookmark',
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Bookmark ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookmarks/:id',
    describeRoute({
      operationId: 'updateBookmark',
      summary: 'Update a bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'A single bookmark',
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Bookmark ID' }) })),
    validator(
      'json',
      z.strictObject({
        event_data_id: z
          .string()
          .max(255)
          .meta({ description: 'ID of the event data to bookmark' })
          .exactOptional(),
        webhook_id: z
          .string()
          .max(255)
          .meta({ description: 'ID of the associated connection' })
          .exactOptional(),
        label: z
          .string()
          .max(255)
          .meta({ description: 'Descriptive name of the bookmark' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the bookmark' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:id',
    describeRoute({
      operationId: 'deleteBookmark',
      summary: 'Delete a bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: "An object with deleted bookmark's id",
          content: { 'application/json': { schema: resolver(DeletedBookmarkResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Bookmark ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:id/raw_body',
    describeRoute({
      operationId: 'getBookmarkRawBody',
      summary: 'Get a bookmark raw body data',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'A request raw body data',
          content: { 'application/json': { schema: resolver(RawBodySchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Bookmark ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:id/trigger',
    describeRoute({
      operationId: 'triggerBookmark',
      summary: 'Trigger a bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'Array of created events',
          content: { 'application/json': { schema: resolver(EventArraySchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Bookmark ID' }) })),
    validator(
      'json',
      z.strictObject({
        target: z.enum(['http', 'cli']).meta({ description: 'Bookmark target' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
