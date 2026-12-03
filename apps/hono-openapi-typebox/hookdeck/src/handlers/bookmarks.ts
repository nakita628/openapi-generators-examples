import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorResponseSchema,
  BookmarkSchema,
  BookmarkPaginatedResultSchema,
  RawBodySchema,
  EventArraySchema,
  DeletedBookmarkResponseSchema,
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BookmarkPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Type.Union(
              [
                Type.String({ maxLength: 255, description: 'Bookmark ID' }),
                Type.Array(Type.String({ maxLength: 255, description: 'Bookmark ID' })),
              ],
              { description: 'Filter by bookmark IDs' },
            ),
          ),
          name: Type.Optional(
            Type.Union(
              [
                Type.String({
                  pattern: '^[A-z0-9-_]+$',
                  maxLength: 155,
                  description: 'Bookmark name',
                }),
                Type.Array(
                  Type.String({
                    pattern: '^[A-z0-9-_]+$',
                    maxLength: 155,
                    description: 'Bookmark name',
                  }),
                ),
              ],
              { description: 'Filter by bookmark name' },
            ),
          ),
          webhook_id: Type.Optional(
            Type.Union(
              [
                Type.String({ maxLength: 255, description: 'Connection ID' }),
                Type.Array(Type.String({ maxLength: 255, description: 'Connection ID' })),
              ],
              { description: 'Filter by associated connection ID' },
            ),
          ),
          event_data_id: Type.Optional(
            Type.Union(
              [
                Type.String({ maxLength: 255, description: 'Event Data ID' }),
                Type.Array(Type.String({ maxLength: 255, description: 'Event Data ID' })),
              ],
              { description: 'Filter by associated event data ID' },
            ),
          ),
          label: Type.Optional(
            Type.Union(
              [
                Type.String({ maxLength: 255, description: 'Bookmark label' }),
                Type.Array(Type.String({ maxLength: 255, description: 'Bookmark label' })),
              ],
              { description: 'Filter by label' },
            ),
          ),
          last_used_at: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.String({ format: 'date-time', description: 'Last used date' }),
                  Type.Null(),
                ]),
                Type.Object(
                  {
                    gt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    gte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    le: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    lte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    any: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ],
              { description: 'Filter by last used date' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('created_at'),
                Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
              ],
              { description: 'Sort key(s)' },
            ),
          ),
          dir: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                Type.Array(Type.Union([Type.Literal('asc'), Type.Literal('desc')]), {
                  minItems: 2,
                  maxItems: 2,
                }),
              ],
              { description: 'Sort direction(s)' },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 255,
                () => 'must be <= 255',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BookmarkSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            event_data_id: Type.String({
              maxLength: 255,
              description: 'ID of the event data to bookmark',
            }),
            webhook_id: Type.String({
              maxLength: 255,
              description: 'ID of the associated connection',
            }),
            label: Type.String({ maxLength: 255, description: 'Descriptive name of the bookmark' }),
            name: Type.Optional(
              Type.String({
                pattern: '^[A-z0-9-_]+$',
                maxLength: 155,
                description: 'A unique, human-friendly name for the bookmark',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BookmarkSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BookmarkSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            event_data_id: Type.Optional(
              Type.String({ maxLength: 255, description: 'ID of the event data to bookmark' }),
            ),
            webhook_id: Type.Optional(
              Type.String({ maxLength: 255, description: 'ID of the associated connection' }),
            ),
            label: Type.Optional(
              Type.String({ maxLength: 255, description: 'Descriptive name of the bookmark' }),
            ),
            name: Type.Optional(
              Type.String({
                pattern: '^[A-z0-9-_]+$',
                maxLength: 155,
                description: 'A unique, human-friendly name for the bookmark',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeletedBookmarkResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RawBodySchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventArraySchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bookmark ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            target: Type.Optional(
              Type.Union([Type.Literal('http'), Type.Literal('cli')], {
                description: 'Bookmark target',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
