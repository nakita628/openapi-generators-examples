import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BookmarkIdSchema,
  TagIdSchema,
  AssetIdSchema,
  PaginatedBookmarksSchema,
  BookmarkSchema,
  CursorSchema,
  ErrorSchema,
  BookmarkReadableContentSchema,
  ListSchema,
  HighlightSchema,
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
      operationId: 'listBookmarks',
      description:
        'Retrieve a paginated list of all bookmarks for the authenticated user. Supports filtering by archived/favourited status and sorting by date.',
      summary: 'Get all bookmarks',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A paginated list of bookmarks.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedBookmarksSchema)) },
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
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          favourited: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: "Sort order by creation date. Defaults to 'desc'.",
              default: 'desc',
            }),
          ),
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
          includeContent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
      description:
        'Create a new bookmark. The bookmark type (link, text, or asset) is determined by the `type` field in the request body. For link bookmarks, if the URL already exists, the existing bookmark is returned with a 200 status.',
      summary: 'Create a new bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'A bookmark with this URL already exists. The existing bookmark is returned.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BookmarkSchema)) } },
        },
        '201': {
          description: 'The bookmark was created successfully.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BookmarkSchema)) } },
        },
        '400': {
          description: 'Bad request — invalid input data.',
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
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            title: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
            archived: Type.Optional(Type.Boolean()),
            favourited: Type.Optional(Type.Boolean()),
            note: Type.Optional(Type.String()),
            summary: Type.Optional(Type.String()),
            createdAt: Type.Optional(Type.String({ format: 'date-time' })),
            crawlPriority: Type.Optional(Type.Union([Type.Literal('low'), Type.Literal('normal')])),
            importSessionId: Type.Optional(Type.String()),
            source: Type.Optional(
              Type.Union([
                Type.Literal('api'),
                Type.Literal('web'),
                Type.Literal('cli'),
                Type.Literal('mobile'),
                Type.Literal('extension'),
                Type.Literal('singlefile'),
                Type.Literal('rss'),
                Type.Literal('import'),
              ]),
            ),
          }),
          Type.Union([
            Type.Object({
              type: Type.Literal('link'),
              url: Type.String({ format: 'uri' }),
              precrawledArchiveId: Type.Optional(Type.String()),
            }),
            Type.Object({
              type: Type.Literal('text'),
              text: Type.String(),
              sourceUrl: Type.Optional(Type.String()),
            }),
            Type.Object({
              type: Type.Literal('asset'),
              assetType: Type.Union([Type.Literal('image'), Type.Literal('pdf')]),
              assetId: Type.String(),
              fileName: Type.Optional(Type.String()),
              sourceUrl: Type.Optional(Type.String()),
            }),
          ]),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/search',
    describeRoute({
      operationId: 'searchBookmarks',
      description:
        'Search across all bookmarks using full-text, semantic, or hybrid ranking. Full-text search covers bookmark titles, content, descriptions, and notes. Results default to full-text relevance sorting; semantic and hybrid modes support relevance sorting only.',
      summary: 'Search bookmarks',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A paginated list of bookmarks matching the search query.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedBookmarksSchema)) },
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
          q: Type.String({ description: 'The search query string.' }),
          searchMode: Type.Optional(
            Type.Union([Type.Literal('fts'), Type.Literal('semantic'), Type.Literal('hybrid')], {
              description:
                "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
              default: 'fts',
            }),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc'), Type.Literal('relevance')], {
              description:
                "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
              default: 'relevance',
            }),
          ),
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
          includeContent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/check-url',
    describeRoute({
      operationId: 'checkBookmarkUrl',
      description:
        'Check if a URL is already bookmarked. Uses substring matching to find candidates, then normalizes URLs (ignoring hash fragments and trailing slashes) for exact comparison.',
      summary: 'Check if a URL exists in bookmarks',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Object indicating whether the URL is bookmarked. `bookmarkId` is `null` if not found.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    bookmarkId: Type.Union([
                      Type.String({
                        description:
                          'The ID of the existing bookmark, or null if the URL is not bookmarked.',
                      }),
                      Type.Null(),
                    ]),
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
          url: Type.String({ description: 'The URL to check against existing bookmarks.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId',
    describeRoute({
      operationId: 'getBookmark',
      description: 'Retrieve a single bookmark by its ID, including its tags, content, and assets.',
      summary: 'Get a single bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The requested bookmark.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BookmarkSchema)) } },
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
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeContent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId',
    describeRoute({
      operationId: 'deleteBookmark',
      description:
        'Permanently delete a bookmark and all its associated data (tags, highlights, assets).',
      summary: 'Delete a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — the bookmark was deleted successfully.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bookmarks/:bookmarkId',
    describeRoute({
      operationId: 'updateBookmark',
      description:
        'Partially update a bookmark. Only the fields provided in the request body will be updated. Supports updating common fields (title, note, archived, favourited) as well as type-specific fields.',
      summary: 'Update a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The updated bookmark.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    firstCreatedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    createdAt: Type.String({ format: 'date-time' }),
                    modifiedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    archived: Type.Boolean(),
                    favourited: Type.Boolean(),
                    taggingStatus: Type.Union([
                      Type.Union([
                        Type.Literal('success'),
                        Type.Literal('failure'),
                        Type.Literal('pending'),
                      ]),
                      Type.Null(),
                    ]),
                    summarizationStatus: Type.Union([
                      Type.Union([
                        Type.Literal('success'),
                        Type.Literal('failure'),
                        Type.Literal('pending'),
                      ]),
                      Type.Null(),
                    ]),
                    embeddingStatus: Type.Union([
                      Type.Union([
                        Type.Literal('success'),
                        Type.Literal('failure'),
                        Type.Literal('pending'),
                      ]),
                      Type.Null(),
                    ]),
                    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    source: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('api'),
                          Type.Literal('web'),
                          Type.Literal('cli'),
                          Type.Literal('mobile'),
                          Type.Literal('extension'),
                          Type.Literal('singlefile'),
                          Type.Literal('rss'),
                          Type.Literal('import'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    userId: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          archived: Type.Optional(Type.Boolean()),
          favourited: Type.Optional(Type.Boolean()),
          summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          note: Type.Optional(Type.String()),
          title: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          url: Type.Optional(Type.String({ format: 'uri' })),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          datePublished: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          dateModified: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          assetContent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/content',
    describeRoute({
      operationId: 'getBookmarkReadableContent',
      description:
        'Retrieve a bounded chunk of an agent-readable bookmark representation. Link content is rendered from extracted HTML; text and media bookmarks use their stored or extracted text. Continue reading by passing the opaque `nextCursor` from the previous response.',
      summary: 'Get readable bookmark content',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A bounded chunk of readable bookmark content.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BookmarkReadableContentSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request — the cursor is malformed, mismatched, or outside the content.',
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
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '409': {
          description: 'The bookmark content changed after the supplied cursor was issued.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('markdown'), Type.Literal('text')], {
              description:
                "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
            }),
          ),
          maxChars: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50000,
                () => 'must be <= 50000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({
              description:
                'Opaque continuation cursor returned as `nextCursor` by a previous response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/summarize',
    describeRoute({
      operationId: 'summarizeBookmark',
      description:
        'Trigger AI summarization for a bookmark. The summary is generated asynchronously and attached to the bookmark. Returns the updated bookmark record.',
      summary: 'Summarize a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The bookmark with the updated summary.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    firstCreatedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    createdAt: Type.String({ format: 'date-time' }),
                    modifiedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    archived: Type.Boolean(),
                    favourited: Type.Boolean(),
                    taggingStatus: Type.Union([
                      Type.Union([
                        Type.Literal('success'),
                        Type.Literal('failure'),
                        Type.Literal('pending'),
                      ]),
                      Type.Null(),
                    ]),
                    summarizationStatus: Type.Union([
                      Type.Union([
                        Type.Literal('success'),
                        Type.Literal('failure'),
                        Type.Literal('pending'),
                      ]),
                      Type.Null(),
                    ]),
                    embeddingStatus: Type.Union([
                      Type.Union([
                        Type.Literal('success'),
                        Type.Literal('failure'),
                        Type.Literal('pending'),
                      ]),
                      Type.Null(),
                    ]),
                    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    source: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('api'),
                          Type.Literal('web'),
                          Type.Literal('cli'),
                          Type.Literal('mobile'),
                          Type.Literal('extension'),
                          Type.Literal('singlefile'),
                          Type.Literal('rss'),
                          Type.Literal('import'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    userId: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/tags',
    describeRoute({
      operationId: 'attachTagsToBookmark',
      description:
        "Attach one or more tags to a bookmark. Tags can be identified by ID or name. If a tag name is provided and the tag doesn't exist, it will be created automatically.",
      summary: 'Attach tags to a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The IDs of the tags that were attached.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ attached: Type.Array(TagIdSchema) })),
              ),
            },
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
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Array(
            Type.Object({
              tagId: Type.Optional(Type.String()),
              tagName: Type.Optional(Type.String()),
              attachedBy: Type.Optional(
                Type.Union([Type.Literal('ai'), Type.Literal('human')], { default: 'human' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/tags',
    describeRoute({
      operationId: 'detachTagsFromBookmark',
      description: 'Detach one or more tags from a bookmark. Tags can be identified by ID or name.',
      summary: 'Detach tags from a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The IDs of the tags that were detached.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ detached: Type.Array(TagIdSchema) })),
              ),
            },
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
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Array(
            Type.Object({
              tagId: Type.Optional(Type.String()),
              tagName: Type.Optional(Type.String()),
              attachedBy: Type.Optional(
                Type.Union([Type.Literal('ai'), Type.Literal('human')], { default: 'human' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/lists',
    describeRoute({
      operationId: 'getBookmarkLists',
      description: 'Retrieve all lists that contain the specified bookmark.',
      summary: 'Get lists of a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The lists that contain this bookmark.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ lists: Type.Array(ListSchema) }))),
            },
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
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/highlights',
    describeRoute({
      operationId: 'getBookmarkHighlights',
      description: 'Retrieve all text highlights within the specified bookmark.',
      summary: 'Get highlights of a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The highlights within this bookmark.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ highlights: Type.Array(HighlightSchema) })),
              ),
            },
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
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/assets',
    describeRoute({
      operationId: 'attachAssetToBookmark',
      description:
        'Attach a previously uploaded asset to a bookmark. The asset must be uploaded first via the POST /assets endpoint.',
      summary: 'Attach asset to a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '201': {
          description: 'The asset was attached successfully.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    assetType: Type.Union([
                      Type.Literal('linkHtmlContent'),
                      Type.Literal('screenshot'),
                      Type.Literal('pdf'),
                      Type.Literal('assetScreenshot'),
                      Type.Literal('bannerImage'),
                      Type.Literal('fullPageArchive'),
                      Type.Literal('video'),
                      Type.Literal('bookmarkAsset'),
                      Type.Literal('precrawledArchive'),
                      Type.Literal('userUploaded'),
                      Type.Literal('avatar'),
                      Type.Literal('unknown'),
                    ]),
                    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    size: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ description: 'The ID of the previously uploaded asset.' }),
          assetType: Type.Union(
            [
              Type.Literal('linkHtmlContent'),
              Type.Literal('screenshot'),
              Type.Literal('pdf'),
              Type.Literal('assetScreenshot'),
              Type.Literal('bannerImage'),
              Type.Literal('fullPageArchive'),
              Type.Literal('video'),
              Type.Literal('bookmarkAsset'),
              Type.Literal('precrawledArchive'),
              Type.Literal('userUploaded'),
              Type.Literal('avatar'),
              Type.Literal('unknown'),
            ],
            { description: 'The type classification for this asset.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookmarks/:bookmarkId/assets/:assetId',
    describeRoute({
      operationId: 'replaceAssetOnBookmark',
      description:
        'Replace an existing asset on a bookmark with a different previously uploaded asset.',
      summary: 'Replace asset on a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — asset was replaced successfully.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Bookmark or asset not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          assetId: Type.String({ description: 'The ID of the new asset to use as a replacement.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/assets/:assetId',
    describeRoute({
      operationId: 'detachAssetFromBookmark',
      description: 'Detach an asset from a bookmark.',
      summary: 'Detach asset from a bookmark',
      tags: ['Bookmarks'],
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'No content — asset was detached successfully.' },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Unauthorized'] }))),
            },
          },
        },
        '404': {
          description: 'Bookmark or asset not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
