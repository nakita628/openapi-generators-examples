import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BookmarkIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier of the bookmark.'),
  v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
)

export type BookmarkId = v.InferOutput<typeof BookmarkIdSchema>

export const ListIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier of the list.'),
  v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
)

export type ListId = v.InferOutput<typeof ListIdSchema>

export const TagIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier of the tag.'),
  v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
)

export type TagId = v.InferOutput<typeof TagIdSchema>

export const HighlightIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier of the highlight.'),
  v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
)

export type HighlightId = v.InferOutput<typeof HighlightIdSchema>

export const AssetIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier of the asset.'),
  v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
)

export type AssetId = v.InferOutput<typeof AssetIdSchema>

export const BackupIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier of the backup.'),
  v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
)

export type BackupId = v.InferOutput<typeof BackupIdSchema>

export const FeedIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier of the feed.'),
  v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
)

export type FeedId = v.InferOutput<typeof FeedIdSchema>

export const BookmarkSchema = v.object({
  id: v.string(),
  firstCreatedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  modifiedAt: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  title: v.optional(v.nullable(v.string())),
  archived: v.boolean(),
  favourited: v.boolean(),
  taggingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
  summarizationStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
  embeddingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
  note: v.optional(v.nullable(v.string())),
  summary: v.optional(v.nullable(v.string())),
  source: v.optional(
    v.nullable(
      v.picklist(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import']),
    ),
  ),
  userId: v.string(),
  tags: v.array(
    v.object({ id: v.string(), name: v.string(), attachedBy: v.picklist(['ai', 'human']) }),
  ),
  content: v.union([
    v.object({
      type: v.literal('link'),
      url: v.string(),
      title: v.optional(v.nullable(v.string())),
      description: v.optional(v.nullable(v.string())),
      imageUrl: v.optional(v.nullable(v.string())),
      imageAssetId: v.optional(v.nullable(v.string())),
      screenshotAssetId: v.optional(v.nullable(v.string())),
      pdfAssetId: v.optional(v.nullable(v.string())),
      fullPageArchiveAssetId: v.optional(v.nullable(v.string())),
      precrawledArchiveAssetId: v.optional(v.nullable(v.string())),
      videoAssetId: v.optional(v.nullable(v.string())),
      favicon: v.optional(v.nullable(v.string())),
      htmlContent: v.optional(v.nullable(v.string())),
      contentAssetId: v.optional(v.nullable(v.string())),
      readerViewStatus: v.optional(
        v.nullable(v.picklist(['readable', 'not_readable', 'uncertain', 'unavailable'])),
      ),
      readerViewScore: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      ),
      preferredPreview: v.optional(
        v.nullable(v.picklist(['reader_view', 'screenshot', 'overview'])),
      ),
      crawledAt: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      crawlStatus: v.optional(v.nullable(v.picklist(['success', 'failure', 'pending']))),
      author: v.optional(v.nullable(v.string())),
      publisher: v.optional(v.nullable(v.string())),
      datePublished: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      dateModified: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }),
    v.object({
      type: v.literal('text'),
      text: v.string(),
      sourceUrl: v.optional(v.nullable(v.string())),
    }),
    v.object({
      type: v.literal('asset'),
      assetType: v.picklist(['image', 'pdf']),
      assetId: v.string(),
      fileName: v.optional(v.nullable(v.string())),
      sourceUrl: v.optional(v.nullable(v.string())),
      size: v.optional(v.nullable(v.number())),
      content: v.optional(v.nullable(v.string())),
    }),
    v.object({ type: v.literal('unknown') }),
  ]),
  assets: v.array(
    v.object({
      id: v.string(),
      assetType: v.picklist([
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
      fileName: v.optional(v.nullable(v.string())),
      size: v.optional(v.nullable(v.number())),
    }),
  ),
})

export type Bookmark = v.InferOutput<typeof BookmarkSchema>

export const PaginatedBookmarksSchema = v.object({
  bookmarks: v.array(BookmarkSchema),
  nextCursor: v.pipe(
    v.nullable(v.string()),
    v.description('Cursor for the next page, or null if no more results.'),
  ),
})

export type PaginatedBookmarks = v.InferOutput<typeof PaginatedBookmarksSchema>

export const CursorSchema = v.pipe(
  v.string(),
  v.description('Cursor from a previous response to fetch the next page.'),
)

export type Cursor = v.InferOutput<typeof CursorSchema>

export const ErrorSchema = v.object({
  code: v.pipe(v.string(), v.description('A machine-readable error code.')),
  message: v.pipe(v.string(), v.description('A human-readable error message.')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const BookmarkReadableContentSchema = v.object({
  bookmarkId: v.string(),
  bookmarkType: v.picklist(['link', 'text', 'asset']),
  format: v.picklist(['markdown', 'text']),
  content: v.string(),
  contentVersion: v.pipe(
    v.string(),
    v.description('A hash identifying the rendered content version used by this cursor.'),
  ),
  range: v.object({
    start: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Zero-based start offset in Unicode characters, inclusive.'),
    ),
    end: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Zero-based end offset in Unicode characters, exclusive.'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of Unicode characters in the rendered content.'),
    ),
  }),
  nextCursor: v.pipe(
    v.nullable(v.string()),
    v.description('Cursor for the next chunk, or null when all content has been returned.'),
  ),
  truncated: v.pipe(
    v.boolean(),
    v.description('Whether more readable content remains after this chunk.'),
  ),
})

export type BookmarkReadableContent = v.InferOutput<typeof BookmarkReadableContentSchema>

export const ListSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.optional(v.nullable(v.string())),
  icon: v.string(),
  parentId: v.nullable(v.string()),
  type: v.optional(v.picklist(['manual', 'smart']), 'manual'),
  query: v.optional(v.nullable(v.string())),
  public: v.boolean(),
  hasCollaborators: v.boolean(),
  userRole: v.picklist(['owner', 'editor', 'viewer', 'public']),
})

export type List = v.InferOutput<typeof ListSchema>

export const HighlightSchema = v.object({
  bookmarkId: v.string(),
  startOffset: v.number(),
  endOffset: v.number(),
  color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue']), 'yellow'),
  text: v.nullable(v.string()),
  prefix: v.nullable(v.string()),
  suffix: v.nullable(v.string()),
  note: v.nullable(v.string()),
  id: v.string(),
  userId: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Highlight = v.InferOutput<typeof HighlightSchema>

export const TagSchema = v.object({
  id: v.string(),
  name: v.string(),
  numBookmarks: v.number(),
  numBookmarksByAttachedType: v.partial(v.object({ ai: v.number(), human: v.number() })),
})

export type Tag = v.InferOutput<typeof TagSchema>

export const HighlightWithBookmarkSchema = v.object({
  bookmarkId: v.string(),
  startOffset: v.number(),
  endOffset: v.number(),
  color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue']), 'yellow'),
  text: v.nullable(v.string()),
  prefix: v.nullable(v.string()),
  suffix: v.nullable(v.string()),
  note: v.nullable(v.string()),
  id: v.string(),
  userId: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  bookmark: v.object({ title: v.nullable(v.string()), url: v.nullable(v.string()) }),
})

export type HighlightWithBookmark = v.InferOutput<typeof HighlightWithBookmarkSchema>

export const PaginatedHighlightsSchema = v.object({
  highlights: v.array(HighlightWithBookmarkSchema),
  nextCursor: v.pipe(
    v.nullable(v.string()),
    v.description('Cursor for the next page, or null if no more results.'),
  ),
})

export type PaginatedHighlights = v.InferOutput<typeof PaginatedHighlightsSchema>

export const UploadedAssetSchema = v.object({
  assetId: v.pipe(
    v.string(),
    v.description('The unique identifier assigned to the uploaded asset.'),
  ),
  contentType: v.pipe(v.string(), v.description('The MIME type of the uploaded file.')),
  size: v.pipe(v.number(), v.description('The size of the uploaded file in bytes.')),
  fileName: v.pipe(v.string(), v.description('The original file name of the uploaded file.')),
})

export type UploadedAsset = v.InferOutput<typeof UploadedAssetSchema>

export const SignedAssetUrlSchema = v.object({
  assetId: v.pipe(v.string(), v.description('The unique identifier of the asset.')),
  signedUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The temporary URL for downloading the asset.'),
  ),
  expiresAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the signed URL expires, in ISO 8601 format.'),
  ),
})

export type SignedAssetUrl = v.InferOutput<typeof SignedAssetUrlSchema>

export const FeedSchema = v.object({
  id: v.string(),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  url: v.pipe(v.string(), v.url()),
  enabled: v.boolean(),
  importTags: v.boolean(),
  lastFetchedStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
  lastFetchedAt: v.pipe(
    v.nullable(v.string()),
    v.description('ISO 8601 timestamp of the last fetch attempt, or null if never fetched.'),
    v.metadata({ examples: ['2025-01-15T12:00:00.000Z'] }),
  ),
  lastSuccessfulFetchAt: v.pipe(
    v.nullable(v.string()),
    v.description(
      'ISO 8601 timestamp of the last successful fetch, or null if the feed has never been fetched successfully.',
    ),
    v.metadata({ examples: ['2025-01-15T12:00:00.000Z'] }),
  ),
})

export type Feed = v.InferOutput<typeof FeedSchema>

export const BookmarkIdParamsSchema = BookmarkIdSchema
export const ListIdParamsSchema = ListIdSchema
export const TagIdParamsSchema = TagIdSchema
export const HighlightIdParamsSchema = HighlightIdSchema
export const AssetIdParamsSchema = AssetIdSchema
export const BackupIdParamsSchema = BackupIdSchema
export const FeedIdParamsSchema = FeedIdSchema

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const getBookmarksHandler = defineHandler({
  query: v.object({
    archived: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Filter by archived status.'),
      ),
    ),
    favourited: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Filter by favourited status.'),
      ),
    ),
    sortOrder: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.description("Sort order by creation date. Defaults to 'desc'."),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of items to return per page.'),
      ),
    ),
    cursor: v.optional(CursorSchema),
    includeContent: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
      ),
    ),
  }),
  response: PaginatedBookmarksSchema,
})

export const postBookmarksHandler = defineHandler({
  json: v.intersect([
    v.partial(
      v.object({
        title: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
        archived: v.boolean(),
        favourited: v.boolean(),
        note: v.string(),
        summary: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        crawlPriority: v.picklist(['low', 'normal']),
        importSessionId: v.string(),
        source: v.picklist([
          'api',
          'web',
          'cli',
          'mobile',
          'extension',
          'singlefile',
          'rss',
          'import',
        ]),
      }),
    ),
    v.union([
      v.object({
        type: v.literal('link'),
        url: v.pipe(v.string(), v.url()),
        precrawledArchiveId: v.optional(v.string()),
      }),
      v.object({ type: v.literal('text'), text: v.string(), sourceUrl: v.optional(v.string()) }),
      v.object({
        type: v.literal('asset'),
        assetType: v.picklist(['image', 'pdf']),
        assetId: v.string(),
        fileName: v.optional(v.string()),
        sourceUrl: v.optional(v.string()),
      }),
    ]),
  ]),
  response: BookmarkSchema,
})

export const getBookmarksSearchHandler = defineHandler({
  query: v.object({
    q: v.pipe(v.string(), v.description('The search query string.')),
    searchMode: v.pipe(
      v.optional(v.picklist(['fts', 'semantic', 'hybrid']), 'fts'),
      v.description(
        "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
      ),
    ),
    sortOrder: v.pipe(
      v.optional(v.picklist(['asc', 'desc', 'relevance']), 'relevance'),
      v.description(
        "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of items to return per page.'),
      ),
    ),
    cursor: v.optional(CursorSchema),
    includeContent: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
      ),
    ),
  }),
  response: PaginatedBookmarksSchema,
})

export const getBookmarksCheckUrlHandler = defineHandler({
  query: v.object({
    url: v.pipe(v.string(), v.description('The URL to check against existing bookmarks.')),
  }),
  response: v.object({
    bookmarkId: v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the existing bookmark, or null if the URL is not bookmarked.'),
    ),
  }),
})

export const getBookmarksBookmarkIdHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  query: v.object({
    includeContent: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
      ),
    ),
  }),
  response: BookmarkSchema,
})

export const deleteBookmarksBookmarkIdHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
})

export const patchBookmarksBookmarkIdHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  json: v.partial(
    v.object({
      archived: v.boolean(),
      favourited: v.boolean(),
      summary: v.nullable(v.string()),
      note: v.string(),
      title: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(v.string(), v.url()),
      description: v.nullable(v.string()),
      author: v.nullable(v.string()),
      publisher: v.nullable(v.string()),
      datePublished: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dateModified: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      text: v.nullable(v.string()),
      assetContent: v.nullable(v.string()),
    }),
  ),
  response: v.object({
    id: v.string(),
    firstCreatedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modifiedAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    title: v.optional(v.nullable(v.string())),
    archived: v.boolean(),
    favourited: v.boolean(),
    taggingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
    summarizationStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
    embeddingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
    note: v.optional(v.nullable(v.string())),
    summary: v.optional(v.nullable(v.string())),
    source: v.optional(
      v.nullable(
        v.picklist(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import']),
      ),
    ),
    userId: v.string(),
  }),
})

export const getBookmarksBookmarkIdContentHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  query: v.object({
    format: v.optional(
      v.pipe(
        v.picklist(['markdown', 'text']),
        v.description(
          "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
        ),
      ),
    ),
    maxChars: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50000),
        ),
        '12000',
      ),
      v.description(
        'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
      ),
      v.metadata({ default: 12000 }),
    ),
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Opaque continuation cursor returned as `nextCursor` by a previous response.',
        ),
      ),
    ),
  }),
  response: BookmarkReadableContentSchema,
})

export const postBookmarksBookmarkIdSummarizeHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  response: v.object({
    id: v.string(),
    firstCreatedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modifiedAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    title: v.optional(v.nullable(v.string())),
    archived: v.boolean(),
    favourited: v.boolean(),
    taggingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
    summarizationStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
    embeddingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
    note: v.optional(v.nullable(v.string())),
    summary: v.optional(v.nullable(v.string())),
    source: v.optional(
      v.nullable(
        v.picklist(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import']),
      ),
    ),
    userId: v.string(),
  }),
})

export const postBookmarksBookmarkIdTagsHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  json: v.object({
    tags: v.array(
      v.object({
        tagId: v.optional(v.string()),
        tagName: v.optional(v.string()),
        attachedBy: v.optional(v.picklist(['ai', 'human']), 'human'),
      }),
    ),
  }),
  response: v.object({ attached: v.array(TagIdSchema) }),
})

export const deleteBookmarksBookmarkIdTagsHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  json: v.object({
    tags: v.array(
      v.object({
        tagId: v.optional(v.string()),
        tagName: v.optional(v.string()),
        attachedBy: v.optional(v.picklist(['ai', 'human']), 'human'),
      }),
    ),
  }),
  response: v.object({ detached: v.array(TagIdSchema) }),
})

export const getBookmarksBookmarkIdListsHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  response: v.object({ lists: v.array(ListSchema) }),
})

export const getBookmarksBookmarkIdHighlightsHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  response: v.object({ highlights: v.array(HighlightSchema) }),
})

export const postBookmarksBookmarkIdAssetsHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema }),
  json: v.object({
    id: v.pipe(v.string(), v.description('The ID of the previously uploaded asset.')),
    assetType: v.pipe(
      v.picklist([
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
      v.description('The type classification for this asset.'),
    ),
  }),
  response: v.object({
    id: v.string(),
    assetType: v.picklist([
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
    fileName: v.optional(v.nullable(v.string())),
    size: v.optional(v.nullable(v.number())),
  }),
})

export const putBookmarksBookmarkIdAssetsAssetIdHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
  json: v.object({
    assetId: v.pipe(v.string(), v.description('The ID of the new asset to use as a replacement.')),
  }),
})

export const deleteBookmarksBookmarkIdAssetsAssetIdHandler = defineHandler({
  param: v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
})

export const getListsHandler = defineHandler({ response: v.object({ lists: v.array(ListSchema) }) })

export const postListsHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
    icon: v.string(),
    type: v.optional(v.picklist(['manual', 'smart']), 'manual'),
    query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    parentId: v.optional(v.nullable(v.string())),
  }),
  response: ListSchema,
})

export const getListsListIdHandler = defineHandler({
  param: v.object({ listId: ListIdSchema }),
  response: ListSchema,
})

export const deleteListsListIdHandler = defineHandler({ param: v.object({ listId: ListIdSchema }) })

export const patchListsListIdHandler = defineHandler({
  param: v.object({ listId: ListIdSchema }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
      icon: v.string(),
      parentId: v.nullable(v.string()),
      query: v.pipe(v.string(), v.minCodePoints(1)),
      public: v.boolean(),
    }),
  ),
  response: ListSchema,
})

export const getListsListIdBookmarksHandler = defineHandler({
  param: v.object({ listId: ListIdSchema }),
  query: v.object({
    sortOrder: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.description("Sort order by creation date. Defaults to 'desc'."),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of items to return per page.'),
      ),
    ),
    cursor: v.optional(CursorSchema),
    includeContent: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
      ),
    ),
  }),
  response: PaginatedBookmarksSchema,
})

export const putListsListIdBookmarksBookmarkIdHandler = defineHandler({
  param: v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }),
})

export const deleteListsListIdBookmarksBookmarkIdHandler = defineHandler({
  param: v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }),
})

export const getTagsHandler = defineHandler({
  query: v.object({
    nameContains: v.optional(v.string()),
    sort: v.optional(v.picklist(['name', 'usage', 'relevance']), 'usage'),
    attachedBy: v.optional(v.picklist(['ai', 'human', 'none'])),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
  response: v.object({
    tags: v.array(TagSchema),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('Cursor for the next page, or null if no more results.'),
    ),
  }),
})

export const postTagsHandler = defineHandler({
  json: v.object({ name: v.string() }),
  response: v.object({ id: v.string(), name: v.string() }),
})

export const getTagsTagIdHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
  response: TagSchema,
})

export const deleteTagsTagIdHandler = defineHandler({ param: v.object({ tagId: TagIdSchema }) })

export const patchTagsTagIdHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
  json: v.partial(v.object({ name: v.string() })),
  response: v.object({ id: v.string(), name: v.string() }),
})

export const getTagsTagIdBookmarksHandler = defineHandler({
  param: v.object({ tagId: TagIdSchema }),
  query: v.object({
    sortOrder: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.description("Sort order by creation date. Defaults to 'desc'."),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of items to return per page.'),
      ),
    ),
    cursor: v.optional(CursorSchema),
    includeContent: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
      ),
    ),
  }),
  response: PaginatedBookmarksSchema,
})

export const getHighlightsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of items to return per page.'),
      ),
      cursor: CursorSchema,
    }),
  ),
  response: PaginatedHighlightsSchema,
})

export const postHighlightsHandler = defineHandler({
  json: v.object({
    bookmarkId: v.string(),
    startOffset: v.number(),
    endOffset: v.number(),
    color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue']), 'yellow'),
    text: v.nullable(v.string()),
    prefix: v.optional(v.nullable(v.string())),
    suffix: v.optional(v.nullable(v.string())),
    note: v.nullable(v.string()),
  }),
  response: HighlightSchema,
})

export const getHighlightsHighlightIdHandler = defineHandler({
  param: v.object({ highlightId: HighlightIdSchema }),
  response: HighlightSchema,
})

export const deleteHighlightsHighlightIdHandler = defineHandler({
  param: v.object({ highlightId: HighlightIdSchema }),
  response: HighlightSchema,
})

export const patchHighlightsHighlightIdHandler = defineHandler({
  param: v.object({ highlightId: HighlightIdSchema }),
  json: v.partial(
    v.object({
      color: v.picklist(['yellow', 'red', 'green', 'blue']),
      note: v.nullable(v.string()),
    }),
  ),
  response: HighlightSchema,
})

export const getUsersMeHandler = defineHandler({
  response: v.object({
    id: v.string(),
    name: v.optional(v.nullable(v.string())),
    email: v.optional(v.nullable(v.string())),
    image: v.optional(v.nullable(v.string())),
    localUser: v.boolean(),
  }),
})

export const getUsersMeStatsHandler = defineHandler({
  response: v.object({
    numBookmarks: v.number(),
    numFavorites: v.number(),
    numArchived: v.number(),
    numTags: v.number(),
    numLists: v.number(),
    numHighlights: v.number(),
    bookmarksByType: v.object({ link: v.number(), text: v.number(), asset: v.number() }),
    topDomains: v.pipe(
      v.array(v.object({ domain: v.string(), count: v.number() })),
      v.maxLength(10),
    ),
    totalAssetSize: v.number(),
    assetsByType: v.array(v.object({ type: v.string(), count: v.number(), totalSize: v.number() })),
    bookmarkingActivity: v.object({
      thisWeek: v.number(),
      thisMonth: v.number(),
      thisYear: v.number(),
      byHour: v.array(v.object({ hour: v.number(), count: v.number() })),
      byDayOfWeek: v.array(v.object({ day: v.number(), count: v.number() })),
    }),
    tagUsage: v.pipe(v.array(v.object({ name: v.string(), count: v.number() })), v.maxLength(10)),
    bookmarksBySource: v.array(
      v.object({
        source: v.nullable(
          v.picklist(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import']),
        ),
        count: v.number(),
      }),
    ),
  }),
})

export const postAssetsHandler = defineHandler({
  form: v.object({ file: v.pipe(v.file(), v.description('File to be uploaded')) }),
  response: UploadedAssetSchema,
})

export const getAssetsAssetIdHandler = defineHandler({
  param: v.object({ assetId: AssetIdSchema }),
})

export const getAssetsAssetIdSignedUrlHandler = defineHandler({
  param: v.object({ assetId: AssetIdSchema }),
  response: SignedAssetUrlSchema,
})

export const putAdminUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.description('The ID of the user to update.'),
      v.metadata({ examples: ['user_123'] }),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        role: v.picklist(['user', 'admin']),
        bookmarkQuota: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        storageQuota: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        browserCrawlingEnabled: v.nullable(v.boolean()),
      }),
    ),
    v.description('User update data'),
    v.metadata({ examples: [{ role: 'admin', bookmarkQuota: 1000, storageQuota: 5000000000 }] }),
  ),
  response: v.object({
    success: v.pipe(v.boolean(), v.description('Whether the update was successful.')),
  }),
})

export const postAdminJobsTriggerRecrawlHandler = defineHandler({
  json: v.pipe(
    v.object({
      crawlStatus: v.pipe(
        v.optional(v.picklist(['success', 'failure', 'pending', 'all']), 'all'),
        v.description(
          "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
        ),
      ),
      runInference: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether to run AI inference after crawling.'),
      ),
      modifiedWithinSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0)),
          v.description(
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
    }),
  ),
  response: v.object({
    success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
  }),
})

export const postAdminJobsTriggerReindexHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        modifiedWithinSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0)),
          v.description(
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ modifiedWithinSeconds: 3600 }] }),
  ),
  response: v.object({
    success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
  }),
})

export const postAdminJobsTriggerInferenceHandler = defineHandler({
  json: v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['tag', 'summarize']),
        v.description(
          "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
        ),
      ),
      status: v.pipe(
        v.optional(v.picklist(['success', 'failure', 'pending', 'all']), 'all'),
        v.description(
          "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
        ),
      ),
      modifiedWithinSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0)),
          v.description(
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
          ),
        ),
      ),
    }),
    v.metadata({ examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] }),
  ),
  response: v.object({
    success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
  }),
})

export const getBackupsHandler = defineHandler({
  response: v.object({
    backups: v.array(
      v.object({
        id: v.string(),
        userId: v.string(),
        assetId: v.nullable(v.string()),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        size: v.number(),
        bookmarkCount: v.number(),
        status: v.picklist(['pending', 'success', 'failure']),
        errorMessage: v.optional(v.nullable(v.string())),
      }),
    ),
  }),
})

export const postBackupsHandler = defineHandler({
  response: v.object({
    id: v.string(),
    userId: v.string(),
    assetId: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    size: v.number(),
    bookmarkCount: v.number(),
    status: v.picklist(['pending', 'success', 'failure']),
    errorMessage: v.optional(v.nullable(v.string())),
  }),
})

export const getBackupsBackupIdHandler = defineHandler({
  param: v.object({ backupId: BackupIdSchema }),
  response: v.object({
    id: v.string(),
    userId: v.string(),
    assetId: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    size: v.number(),
    bookmarkCount: v.number(),
    status: v.picklist(['pending', 'success', 'failure']),
    errorMessage: v.optional(v.nullable(v.string())),
  }),
})

export const deleteBackupsBackupIdHandler = defineHandler({
  param: v.object({ backupId: BackupIdSchema }),
})

export const getBackupsBackupIdDownloadHandler = defineHandler({
  param: v.object({ backupId: BackupIdSchema }),
})

export const getFeedsHandler = defineHandler({ response: v.object({ feeds: v.array(FeedSchema) }) })

export const postFeedsHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    url: v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
    enabled: v.boolean(),
    importTags: v.optional(v.boolean(), false),
  }),
  response: FeedSchema,
})

export const getFeedsFeedIdHandler = defineHandler({
  param: v.object({ feedId: FeedIdSchema }),
  response: FeedSchema,
})

export const deleteFeedsFeedIdHandler = defineHandler({ param: v.object({ feedId: FeedIdSchema }) })

export const patchFeedsFeedIdHandler = defineHandler({
  param: v.object({ feedId: FeedIdSchema }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      url: v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
      enabled: v.boolean(),
      importTags: v.boolean(),
    }),
  ),
  response: FeedSchema,
})

export const postFeedsFeedIdFetchHandler = defineHandler({
  param: v.object({ feedId: FeedIdSchema }),
})
