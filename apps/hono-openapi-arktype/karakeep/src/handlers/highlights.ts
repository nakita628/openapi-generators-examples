import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found — the specified bookmarkId does not exist.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      type({
        bookmarkId: 'string',
        startOffset: 'number',
        endOffset: 'number',
        'color?': "'yellow' | 'red' | 'green' | 'blue'",
        text: 'string | null',
        'prefix?': 'string | null',
        'suffix?': 'string | null',
        note: 'string | null',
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ highlightId: HighlightIdSchema })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ highlightId: HighlightIdSchema })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ highlightId: HighlightIdSchema })),
    validator(
      'json',
      type({ 'color?': "'yellow' | 'red' | 'green' | 'blue'", 'note?': 'string | null' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
