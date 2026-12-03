import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HighlightIdSchema,
  CursorSchema,
  ErrorSchema,
  HighlightSchema,
  PaginatedHighlightsSchema,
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
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedHighlightsSchema)) },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
            'application/json': { schema: resolver(toStandardSchemaV1(HighlightSchema)) },
          },
        },
        '400': {
          description: 'Bad request — invalid offsets or missing required fields.',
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
          description: 'Bookmark not found — the specified bookmarkId does not exist.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          bookmarkId: Type.String(),
          startOffset: Type.Number(),
          endOffset: Type.Number(),
          color: Type.Optional(
            Type.Union(
              [
                Type.Literal('yellow'),
                Type.Literal('red'),
                Type.Literal('green'),
                Type.Literal('blue'),
              ],
              { default: 'yellow' },
            ),
          ),
          text: Type.Union([Type.String(), Type.Null()]),
          prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          note: Type.Union([Type.String(), Type.Null()]),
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
            'application/json': { schema: resolver(toStandardSchemaV1(HighlightSchema)) },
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
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ highlightId: HighlightIdSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(HighlightSchema)) },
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
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ highlightId: HighlightIdSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(HighlightSchema)) },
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
          description: 'Highlight not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ highlightId: HighlightIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          color: Type.Optional(
            Type.Union([
              Type.Literal('yellow'),
              Type.Literal('red'),
              Type.Literal('green'),
              Type.Literal('blue'),
            ]),
          ),
          note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
