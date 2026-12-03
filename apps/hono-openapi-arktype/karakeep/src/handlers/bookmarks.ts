import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(PaginatedBookmarksSchema) } },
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
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by archived status.'),
        'favourited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by favourited status.'),
        'sortOrder?': type("'asc' | 'desc'").describe(
          "Sort order by creation date. Defaults to 'desc'.",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
      }),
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
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '201': {
          description: 'The bookmark was created successfully.',
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '400': {
          description: 'Bad request — invalid input data.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'json',
      type(
        type({
          'title?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
          ).or('null'),
          'archived?': 'boolean',
          'favourited?': 'boolean',
          'note?': 'string',
          'summary?': 'string',
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'crawlPriority?': "'low' | 'normal'",
          'importSessionId?': 'string',
          'source?':
            "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import'",
        }),
      ).and(
        type(
          type(type({ type: "'link'", url: 'string.url', 'precrawledArchiveId?': 'string' })).or(
            type({ type: "'text'", text: 'string', 'sourceUrl?': 'string' }),
          ),
        ).or(
          type({
            type: "'asset'",
            assetType: "'image' | 'pdf'",
            assetId: 'string',
            'fileName?': 'string',
            'sourceUrl?': 'string',
          }),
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
          content: { 'application/json': { schema: resolver(PaginatedBookmarksSchema) } },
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
        q: type('string').describe('The search query string.'),
        'searchMode?': type("'fts' | 'semantic' | 'hybrid'").describe(
          "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
        ),
        'sortOrder?': type("'asc' | 'desc' | 'relevance'").describe(
          "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
      }),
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
                type({
                  bookmarkId: type('string | null').describe(
                    'The ID of the existing bookmark, or null if the URL is not bookmarked.',
                  ),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'query',
      type({ url: type('string').describe('The URL to check against existing bookmarks.') }),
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
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
    validator(
      'query',
      type({
        'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
      }),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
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
                type({
                  id: 'string',
                  'firstCreatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  modifiedAt: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'title?': 'string | null',
                  archived: 'boolean',
                  favourited: 'boolean',
                  taggingStatus: "'success' | 'failure' | 'pending' | null",
                  summarizationStatus: "'success' | 'failure' | 'pending' | null",
                  embeddingStatus: "'success' | 'failure' | 'pending' | null",
                  'note?': 'string | null',
                  'summary?': 'string | null',
                  'source?':
                    "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null",
                  userId: 'string',
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
    validator(
      'json',
      type({
        'archived?': 'boolean',
        'favourited?': 'boolean',
        'summary?': 'string | null',
        'note?': 'string',
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string.url',
        'description?': 'string | null',
        'author?': 'string | null',
        'publisher?': 'string | null',
        'datePublished?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dateModified?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'text?': 'string | null',
        'assetContent?': 'string | null',
      }),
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
          content: { 'application/json': { schema: resolver(BookmarkReadableContentSchema) } },
        },
        '400': {
          description: 'Bad request — the cursor is malformed, mismatched, or outside the content.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '409': {
          description: 'The bookmark content changed after the supplied cursor was issued.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
    validator(
      'query',
      type({
        'format?': type("'markdown' | 'text'").describe(
          "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
        ),
        'maxChars?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000')
          .describe(
            'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
          ),
        'cursor?': type('string').describe(
          'Opaque continuation cursor returned as `nextCursor` by a previous response.',
        ),
      }),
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
                type({
                  id: 'string',
                  'firstCreatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  modifiedAt: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'title?': 'string | null',
                  archived: 'boolean',
                  favourited: 'boolean',
                  taggingStatus: "'success' | 'failure' | 'pending' | null",
                  summarizationStatus: "'success' | 'failure' | 'pending' | null",
                  embeddingStatus: "'success' | 'failure' | 'pending' | null",
                  'note?': 'string | null',
                  'summary?': 'string | null',
                  'source?':
                    "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null",
                  userId: 'string',
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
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
            'application/json': { schema: resolver(type({ attached: type(TagIdSchema).array() })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
    validator(
      'json',
      type({
        tags: type(
          type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
        ).array(),
      }),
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
            'application/json': { schema: resolver(type({ detached: type(TagIdSchema).array() })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
    validator(
      'json',
      type({
        tags: type(
          type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
        ).array(),
      }),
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
            'application/json': { schema: resolver(type({ lists: type(ListSchema).array() })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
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
              schema: resolver(type({ highlights: type(HighlightSchema).array() })),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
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
                type({
                  id: 'string',
                  assetType:
                    "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
                  'fileName?': 'string | null',
                  'size?': 'number | null',
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema })),
    validator(
      'json',
      type({
        id: type('string').describe('The ID of the previously uploaded asset.'),
        assetType: type(
          "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
        ).describe('The type classification for this asset.'),
      }),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark or asset not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    validator(
      'json',
      type({
        assetId: type('string').describe('The ID of the new asset to use as a replacement.'),
      }),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': {
          description: 'Bookmark or asset not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
