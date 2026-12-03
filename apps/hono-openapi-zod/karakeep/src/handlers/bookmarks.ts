import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ description: 'Filter by archived status.' })
          .exactOptional(),
        favourited: z
          .stringbool()
          .meta({ description: 'Filter by favourited status.' })
          .exactOptional(),
        sortOrder: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: "Sort order by creation date. Defaults to 'desc'." })
          .exactOptional(),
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
        includeContent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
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
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
      },
    }),
    validator(
      'json',
      z.intersection(
        z.object({
          title: z.string().max(1000).nullable().exactOptional(),
          archived: z.boolean().exactOptional(),
          favourited: z.boolean().exactOptional(),
          note: z.string().exactOptional(),
          summary: z.string().exactOptional(),
          createdAt: z.iso.datetime({ offset: true }).exactOptional(),
          crawlPriority: z.enum(['low', 'normal']).exactOptional(),
          importSessionId: z.string().exactOptional(),
          source: z
            .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
            .exactOptional(),
        }),
        z.xor([
          z.object({
            type: z.literal('link'),
            url: z.url(),
            precrawledArchiveId: z.string().exactOptional(),
          }),
          z.object({
            type: z.literal('text'),
            text: z.string(),
            sourceUrl: z.string().exactOptional(),
          }),
          z.object({
            type: z.literal('asset'),
            assetType: z.enum(['image', 'pdf']),
            assetId: z.string(),
            fileName: z.string().exactOptional(),
            sourceUrl: z.string().exactOptional(),
          }),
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
          content: { 'application/json': { schema: resolver(PaginatedBookmarksSchema) } },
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
        q: z.string().meta({ description: 'The search query string.' }),
        searchMode: z
          .enum(['fts', 'semantic', 'hybrid'])
          .default('fts')
          .meta({
            description:
              "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
          })
          .exactOptional(),
        sortOrder: z
          .enum(['asc', 'desc', 'relevance'])
          .default('relevance')
          .meta({
            description:
              "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
          })
          .exactOptional(),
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
        includeContent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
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
                z.object({
                  bookmarkId: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The ID of the existing bookmark, or null if the URL is not bookmarked.',
                    }),
                }),
              ),
            },
          },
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
        url: z.string().meta({ description: 'The URL to check against existing bookmarks.' }),
      }),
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
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    validator(
      'query',
      z.object({
        includeContent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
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
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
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
                z.object({
                  id: z.string(),
                  firstCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
                  createdAt: z.iso.datetime({ offset: true }),
                  modifiedAt: z.iso.datetime({ offset: true }).nullable(),
                  title: z.string().nullable().exactOptional(),
                  archived: z.boolean(),
                  favourited: z.boolean(),
                  taggingStatus: z.enum(['success', 'failure', 'pending']).nullable(),
                  summarizationStatus: z.enum(['success', 'failure', 'pending']).nullable(),
                  embeddingStatus: z.enum(['success', 'failure', 'pending']).nullable(),
                  note: z.string().nullable().exactOptional(),
                  summary: z.string().nullable().exactOptional(),
                  source: z
                    .enum([
                      'api',
                      'web',
                      'cli',
                      'mobile',
                      'extension',
                      'singlefile',
                      'rss',
                      'import',
                    ])
                    .nullable()
                    .exactOptional(),
                  userId: z.string(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    validator(
      'json',
      z.object({
        archived: z.boolean().exactOptional(),
        favourited: z.boolean().exactOptional(),
        summary: z.string().nullable().exactOptional(),
        note: z.string().exactOptional(),
        title: z.string().max(1000).nullable().exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        url: z.url().exactOptional(),
        description: z.string().nullable().exactOptional(),
        author: z.string().nullable().exactOptional(),
        publisher: z.string().nullable().exactOptional(),
        datePublished: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        dateModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        text: z.string().nullable().exactOptional(),
        assetContent: z.string().nullable().exactOptional(),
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
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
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
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    validator(
      'query',
      z.object({
        format: z
          .enum(['markdown', 'text'])
          .meta({
            description:
              "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
          })
          .exactOptional(),
        maxChars: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .default(12000)
          .meta({
            description:
              'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'Opaque continuation cursor returned as `nextCursor` by a previous response.',
          })
          .exactOptional(),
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
                z.object({
                  id: z.string(),
                  firstCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
                  createdAt: z.iso.datetime({ offset: true }),
                  modifiedAt: z.iso.datetime({ offset: true }).nullable(),
                  title: z.string().nullable().exactOptional(),
                  archived: z.boolean(),
                  favourited: z.boolean(),
                  taggingStatus: z.enum(['success', 'failure', 'pending']).nullable(),
                  summarizationStatus: z.enum(['success', 'failure', 'pending']).nullable(),
                  embeddingStatus: z.enum(['success', 'failure', 'pending']).nullable(),
                  note: z.string().nullable().exactOptional(),
                  summary: z.string().nullable().exactOptional(),
                  source: z
                    .enum([
                      'api',
                      'web',
                      'cli',
                      'mobile',
                      'extension',
                      'singlefile',
                      'rss',
                      'import',
                    ])
                    .nullable()
                    .exactOptional(),
                  userId: z.string(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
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
            'application/json': { schema: resolver(z.object({ attached: z.array(TagIdSchema) })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    validator(
      'json',
      z.object({
        tags: z.array(
          z.object({
            tagId: z.string().exactOptional(),
            tagName: z.string().exactOptional(),
            attachedBy: z.enum(['ai', 'human']).default('human').exactOptional(),
          }),
        ),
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
            'application/json': { schema: resolver(z.object({ detached: z.array(TagIdSchema) })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    validator(
      'json',
      z.object({
        tags: z.array(
          z.object({
            tagId: z.string().exactOptional(),
            tagName: z.string().exactOptional(),
            attachedBy: z.enum(['ai', 'human']).default('human').exactOptional(),
          }),
        ),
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
            'application/json': { schema: resolver(z.object({ lists: z.array(ListSchema) })) },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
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
              schema: resolver(z.object({ highlights: z.array(HighlightSchema) })),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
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
                z.object({
                  id: z.string(),
                  assetType: z.enum([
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
                  fileName: z.string().nullable().exactOptional(),
                  size: z.number().nullable().exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    validator(
      'json',
      z.object({
        id: z.string().meta({ description: 'The ID of the previously uploaded asset.' }),
        assetType: z
          .enum([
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
          ])
          .meta({ description: 'The type classification for this asset.' }),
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
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark or asset not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    validator(
      'json',
      z.object({
        assetId: z
          .string()
          .meta({ description: 'The ID of the new asset to use as a replacement.' }),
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
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Unauthorized'] })) },
          },
        },
        '404': {
          description: 'Bookmark or asset not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
