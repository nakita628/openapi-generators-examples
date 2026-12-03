import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tags: Schema.Array(TagSchema),
                    nextCursor: Schema.NullOr(Schema.String).annotate({
                      description: 'Cursor for the next page, or null if no more results.',
                    }),
                  }),
                ),
              ),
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
          nameContains: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['name', 'usage', 'relevance']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('usage')),
          ),
          attachedBy: Schema.optionalKey(Schema.Literals(['ai', 'human', 'none'])),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ id: Schema.String, name: Schema.String }),
                ),
              ),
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) },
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
          description: 'Tag not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Tag not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ id: Schema.String, name: Schema.String }),
                ),
              ),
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
        '404': {
          description: 'Tag not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedBookmarksSchema)),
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
        '404': {
          description: 'Tag not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortOrder: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ description: "Sort order by creation date. Defaults to 'desc'." }),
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
          includeContent: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
