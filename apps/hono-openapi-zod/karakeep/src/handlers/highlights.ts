import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  HighlightIdSchema,
  CursorSchema,
  ErrorSchema,
  HighlightSchema,
  PaginatedHighlightsSchema,
} from '../components'

export const highlightsHandler = new Hono()
  .get(
    '/highlights',
    describeRoute({
      operationId: 'listHighlights',
      description:
        'Retrieve a paginated list of all highlights across all bookmarks for the authenticated user.',
      summary: 'Get all highlights',
      tags: ['Highlights'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A paginated list of highlights.',
          content: { 'application/json': { schema: resolver(PaginatedHighlightsSchema) } },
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/highlights',
    describeRoute({
      operationId: 'createHighlight',
      description:
        "Create a new text highlight on a bookmark. Highlights are defined by character offsets within the bookmark's content and support color coding.",
      summary: 'Create a new highlight',
      tags: ['Highlights'],
      security: [{ bearerAuth: [] }],
      responses: {
        '201': {
          description: 'The created highlight.',
          content: { 'application/json': { schema: resolver(HighlightSchema) } },
        },
        '400': {
          description: 'Bad request — invalid offsets or missing required fields.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found — the specified bookmarkId does not exist.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.object({
        bookmarkId: z.string(),
        startOffset: z.number(),
        endOffset: z.number(),
        color: z.enum(['yellow', 'red', 'green', 'blue']).default('yellow').exactOptional(),
        text: z.string().nullable(),
        prefix: z.string().nullable().exactOptional(),
        suffix: z.string().nullable().exactOptional(),
        note: z.string().nullable(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/highlights/:highlightId',
    describeRoute({
      operationId: 'getHighlight',
      description: 'Retrieve a single highlight by its ID.',
      summary: 'Get a single highlight',
      tags: ['Highlights'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The requested highlight.',
          content: { 'application/json': { schema: resolver(HighlightSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/highlights/:highlightId',
    describeRoute({
      operationId: 'deleteHighlight',
      description: 'Delete a highlight by its ID.',
      summary: 'Delete a highlight',
      tags: ['Highlights'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The deleted highlight is returned.',
          content: { 'application/json': { schema: resolver(HighlightSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/highlights/:highlightId',
    describeRoute({
      operationId: 'updateHighlight',
      description: 'Partially update a highlight. Supports changing the color or note.',
      summary: 'Update a highlight',
      tags: ['Highlights'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The updated highlight.',
          content: { 'application/json': { schema: resolver(HighlightSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ highlightId: HighlightIdSchema })),
    validator(
      'json',
      z.object({
        color: z.enum(['yellow', 'red', 'green', 'blue']).exactOptional(),
        note: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
