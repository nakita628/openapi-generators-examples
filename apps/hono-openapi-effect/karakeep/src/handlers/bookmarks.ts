import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Filter by archived status.' }),
          ),
          favourited: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Filter by favourited status.' }),
          ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BookmarkSchema)) },
          },
        },
        '201': {
          description: 'The bookmark was created successfully.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BookmarkSchema)) },
          },
        },
        '400': {
          description: 'Bad request — invalid input data.',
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
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          archived: Schema.optionalKey(Schema.Boolean),
          favourited: Schema.optionalKey(Schema.Boolean),
          note: Schema.optionalKey(Schema.String),
          summary: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          crawlPriority: Schema.optionalKey(Schema.Literals(['low', 'normal'])),
          importSessionId: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(
            Schema.Literals([
              'api',
              'web',
              'cli',
              'mobile',
              'extension',
              'singlefile',
              'rss',
              'import',
            ]),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Union([
                Schema.Struct({
                  type: Schema.Literal('link'),
                  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  precrawledArchiveId: Schema.optionalKey(Schema.String),
                }),
                Schema.Struct({
                  type: Schema.Literal('text'),
                  text: Schema.String,
                  sourceUrl: Schema.optionalKey(Schema.String),
                }),
                Schema.Struct({
                  type: Schema.Literal('asset'),
                  assetType: Schema.Literals(['image', 'pdf']),
                  assetId: Schema.String,
                  fileName: Schema.optionalKey(Schema.String),
                  sourceUrl: Schema.optionalKey(Schema.String),
                }),
              ]),
            )(input),
          ),
        ),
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.annotate({ description: 'The search query string.' }),
          searchMode: Schema.Literals(['fts', 'semantic', 'hybrid'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('fts')))
            .annotate({
              description:
                "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
            }),
          sortOrder: Schema.Literals(['asc', 'desc', 'relevance'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance')))
            .annotate({
              description:
                "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bookmarkId: Schema.NullOr(Schema.String).annotate({
                      description:
                        'The ID of the existing bookmark, or null if the URL is not bookmarked.',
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
          url: Schema.String.annotate({
            description: 'The URL to check against existing bookmarks.',
          }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BookmarkSchema)) },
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
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    firstCreatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    createdAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    modifiedAt: Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    archived: Schema.Boolean,
                    favourited: Schema.Boolean,
                    taggingStatus: Schema.NullOr(
                      Schema.Literals(['success', 'failure', 'pending']),
                    ),
                    summarizationStatus: Schema.NullOr(
                      Schema.Literals(['success', 'failure', 'pending']),
                    ),
                    embeddingStatus: Schema.NullOr(
                      Schema.Literals(['success', 'failure', 'pending']),
                    ),
                    note: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    source: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Literals([
                          'api',
                          'web',
                          'cli',
                          'mobile',
                          'extension',
                          'singlefile',
                          'rss',
                          'import',
                        ]),
                      ),
                    ),
                    userId: Schema.String,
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
        '404': {
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.optionalKey(Schema.Boolean),
          favourited: Schema.optionalKey(Schema.Boolean),
          summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
          note: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          author: Schema.optionalKey(Schema.NullOr(Schema.String)),
          publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
          datePublished: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          dateModified: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          text: Schema.optionalKey(Schema.NullOr(Schema.String)),
          assetContent: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
              schema: resolver(Schema.toStandardSchemaV1(BookmarkReadableContentSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request — the cursor is malformed, mismatched, or outside the content.',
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
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'The bookmark content changed after the supplied cursor was issued.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(
            Schema.Literals(['markdown', 'text']).annotate({
              description:
                "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
            }),
          ),
          maxChars: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12000)))
            .annotate({
              description:
                'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
            }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    firstCreatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    createdAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    modifiedAt: Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    archived: Schema.Boolean,
                    favourited: Schema.Boolean,
                    taggingStatus: Schema.NullOr(
                      Schema.Literals(['success', 'failure', 'pending']),
                    ),
                    summarizationStatus: Schema.NullOr(
                      Schema.Literals(['success', 'failure', 'pending']),
                    ),
                    embeddingStatus: Schema.NullOr(
                      Schema.Literals(['success', 'failure', 'pending']),
                    ),
                    note: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    source: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Literals([
                          'api',
                          'web',
                          'cli',
                          'mobile',
                          'extension',
                          'singlefile',
                          'rss',
                          'import',
                        ]),
                      ),
                    ),
                    userId: Schema.String,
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
        '404': {
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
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
                Schema.toStandardSchemaV1(Schema.Struct({ attached: Schema.Array(TagIdSchema) })),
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
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Array(
            Schema.Struct({
              tagId: Schema.optionalKey(Schema.String),
              tagName: Schema.optionalKey(Schema.String),
              attachedBy: Schema.Literals(['ai', 'human']).pipe(
                Schema.withDecodingDefault(Effect.succeed('human')),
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
                Schema.toStandardSchemaV1(Schema.Struct({ detached: Schema.Array(TagIdSchema) })),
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
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Array(
            Schema.Struct({
              tagId: Schema.optionalKey(Schema.String),
              tagName: Schema.optionalKey(Schema.String),
              attachedBy: Schema.Literals(['ai', 'human']).pipe(
                Schema.withDecodingDefault(Effect.succeed('human')),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ lists: Schema.Array(ListSchema) })),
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
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ highlights: Schema.Array(HighlightSchema) }),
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
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    assetType: Schema.Literals([
                      'linkHtmlContent',
                      'screenshot',
                      'pdf',
                      'assetScreenshot',
                      'bannerImage',
                      'fullPageArchive',
                      'video',
                      'bookmarkAsset',
                      'precrawledArchive',
                      'userUploaded',
                      'avatar',
                      'unknown',
                    ]),
                    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    size: Schema.optionalKey(Schema.NullOr(Schema.Number)),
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
        '404': {
          description: 'Bookmark not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the previously uploaded asset.' }),
          assetType: Schema.Literals([
            'linkHtmlContent',
            'screenshot',
            'pdf',
            'assetScreenshot',
            'bannerImage',
            'fullPageArchive',
            'video',
            'bookmarkAsset',
            'precrawledArchive',
            'userUploaded',
            'avatar',
            'unknown',
          ]).annotate({ description: 'The type classification for this asset.' }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Bookmark or asset not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String.annotate({
            description: 'The ID of the new asset to use as a replacement.',
          }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Bookmark or asset not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
