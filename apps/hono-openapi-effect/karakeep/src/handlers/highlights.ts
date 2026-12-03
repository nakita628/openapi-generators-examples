import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedHighlightsSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Maximum number of items to return per page.' }),
          ),
          cursor: Schema.optionalKey(CursorSchema),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HighlightSchema)) },
          },
        },
        '400': {
          description: 'Bad request — invalid offsets or missing required fields.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Bookmark not found — the specified bookmarkId does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: Schema.String,
          startOffset: Schema.Number,
          endOffset: Schema.Number,
          color: Schema.Literals(['yellow', 'red', 'green', 'blue']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yellow')),
          ),
          text: Schema.NullOr(Schema.String),
          prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
          suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
          note: Schema.NullOr(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HighlightSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Highlight not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HighlightSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Highlight not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HighlightSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Highlight not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(Schema.Literals(['yellow', 'red', 'green', 'blue'])),
          note: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
