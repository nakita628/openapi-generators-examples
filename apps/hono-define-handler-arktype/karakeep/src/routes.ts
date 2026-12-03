import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BookmarkIdSchema = type('string').describe('The unique identifier of the bookmark.')

export type BookmarkId = typeof BookmarkIdSchema.infer

export const ListIdSchema = type('string').describe('The unique identifier of the list.')

export type ListId = typeof ListIdSchema.infer

export const TagIdSchema = type('string').describe('The unique identifier of the tag.')

export type TagId = typeof TagIdSchema.infer

export const HighlightIdSchema = type('string').describe('The unique identifier of the highlight.')

export type HighlightId = typeof HighlightIdSchema.infer

export const AssetIdSchema = type('string').describe('The unique identifier of the asset.')

export type AssetId = typeof AssetIdSchema.infer

export const BackupIdSchema = type('string').describe('The unique identifier of the backup.')

export type BackupId = typeof BackupIdSchema.infer

export const FeedIdSchema = type('string').describe('The unique identifier of the feed.')

export type FeedId = typeof FeedIdSchema.infer

export const BookmarkSchema = type({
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
  tags: type(type({ id: 'string', name: 'string', attachedBy: "'ai' | 'human'" })).array(),
  content: type(
    type(
      type(
        type({
          type: "'link'",
          url: 'string',
          'title?': 'string | null',
          'description?': 'string | null',
          'imageUrl?': 'string | null',
          'imageAssetId?': 'string | null',
          'screenshotAssetId?': 'string | null',
          'pdfAssetId?': 'string | null',
          'fullPageArchiveAssetId?': 'string | null',
          'precrawledArchiveAssetId?': 'string | null',
          'videoAssetId?': 'string | null',
          'favicon?': 'string | null',
          'htmlContent?': 'string | null',
          'contentAssetId?': 'string | null',
          'readerViewStatus?': "'readable' | 'not_readable' | 'uncertain' | 'unavailable' | null",
          'readerViewScore?': 'number.integer >= 0 & number.integer <= 100 | null',
          'preferredPreview?': "'reader_view' | 'screenshot' | 'overview' | null",
          'crawledAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'crawlStatus?': "'success' | 'failure' | 'pending' | null",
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
        }),
      ).or(type({ type: "'text'", text: 'string', 'sourceUrl?': 'string | null' })),
    ).or(
      type({
        type: "'asset'",
        assetType: "'image' | 'pdf'",
        assetId: 'string',
        'fileName?': 'string | null',
        'sourceUrl?': 'string | null',
        'size?': 'number | null',
        'content?': 'string | null',
      }),
    ),
  ).or(type({ type: "'unknown'" })),
  assets: type(
    type({
      id: 'string',
      assetType:
        "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
      'fileName?': 'string | null',
      'size?': 'number | null',
    }),
  ).array(),
})

export type Bookmark = typeof BookmarkSchema.infer

export const PaginatedBookmarksSchema = type({
  bookmarks: type(BookmarkSchema).array(),
  nextCursor: type('string | null').describe(
    'Cursor for the next page, or null if no more results.',
  ),
})

export type PaginatedBookmarks = typeof PaginatedBookmarksSchema.infer

export const CursorSchema = type('string').describe(
  'Cursor from a previous response to fetch the next page.',
)

export type Cursor = typeof CursorSchema.infer

export const ErrorSchema = type({
  code: type('string').describe('A machine-readable error code.'),
  message: type('string').describe('A human-readable error message.'),
})

export type Error = typeof ErrorSchema.infer

export const BookmarkReadableContentSchema = type({
  bookmarkId: 'string',
  bookmarkType: "'link' | 'text' | 'asset'",
  format: "'markdown' | 'text'",
  content: 'string',
  contentVersion: type('string').describe(
    'A hash identifying the rendered content version used by this cursor.',
  ),
  range: type({
    start: type('number.integer').describe(
      'Zero-based start offset in Unicode characters, inclusive.',
    ),
    end: type('number.integer').describe('Zero-based end offset in Unicode characters, exclusive.'),
    total: type('number.integer').describe(
      'Total number of Unicode characters in the rendered content.',
    ),
  }),
  nextCursor: type('string | null').describe(
    'Cursor for the next chunk, or null when all content has been returned.',
  ),
  truncated: type('boolean').describe('Whether more readable content remains after this chunk.'),
})

export type BookmarkReadableContent = typeof BookmarkReadableContentSchema.infer

export const ListSchema = type({
  id: 'string',
  name: 'string',
  'description?': 'string | null',
  icon: 'string',
  parentId: 'string | null',
  'type?': "'manual' | 'smart'",
  'query?': 'string | null',
  public: 'boolean',
  hasCollaborators: 'boolean',
  userRole: "'owner' | 'editor' | 'viewer' | 'public'",
})

export type List = typeof ListSchema.infer

export const HighlightSchema = type({
  bookmarkId: 'string',
  startOffset: 'number',
  endOffset: 'number',
  'color?': "'yellow' | 'red' | 'green' | 'blue'",
  text: 'string | null',
  prefix: 'string | null',
  suffix: 'string | null',
  note: 'string | null',
  id: 'string',
  userId: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Highlight = typeof HighlightSchema.infer

export const TagSchema = type({
  id: 'string',
  name: 'string',
  numBookmarks: 'number',
  numBookmarksByAttachedType: type({ 'ai?': 'number', 'human?': 'number' }),
})

export type Tag = typeof TagSchema.infer

export const HighlightWithBookmarkSchema = type({
  bookmarkId: 'string',
  startOffset: 'number',
  endOffset: 'number',
  'color?': "'yellow' | 'red' | 'green' | 'blue'",
  text: 'string | null',
  prefix: 'string | null',
  suffix: 'string | null',
  note: 'string | null',
  id: 'string',
  userId: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  bookmark: type({ title: 'string | null', url: 'string | null' }),
})

export type HighlightWithBookmark = typeof HighlightWithBookmarkSchema.infer

export const PaginatedHighlightsSchema = type({
  highlights: type(HighlightWithBookmarkSchema).array(),
  nextCursor: type('string | null').describe(
    'Cursor for the next page, or null if no more results.',
  ),
})

export type PaginatedHighlights = typeof PaginatedHighlightsSchema.infer

export const UploadedAssetSchema = type({
  assetId: type('string').describe('The unique identifier assigned to the uploaded asset.'),
  contentType: type('string').describe('The MIME type of the uploaded file.'),
  size: type('number').describe('The size of the uploaded file in bytes.'),
  fileName: type('string').describe('The original file name of the uploaded file.'),
})

export type UploadedAsset = typeof UploadedAssetSchema.infer

export const SignedAssetUrlSchema = type({
  assetId: type('string').describe('The unique identifier of the asset.'),
  signedUrl: type('string.url').describe('The temporary URL for downloading the asset.'),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the signed URL expires, in ISO 8601 format.'),
})

export type SignedAssetUrl = typeof SignedAssetUrlSchema.infer

export const FeedSchema = type({
  id: 'string',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  url: 'string.url',
  enabled: 'boolean',
  importTags: 'boolean',
  lastFetchedStatus: "'success' | 'failure' | 'pending' | null",
  lastFetchedAt: type('string | null').describe(
    'ISO 8601 timestamp of the last fetch attempt, or null if never fetched.',
  ),
  lastSuccessfulFetchAt: type('string | null').describe(
    'ISO 8601 timestamp of the last successful fetch, or null if the feed has never been fetched successfully.',
  ),
})

export type Feed = typeof FeedSchema.infer

export const BookmarkIdParamsSchema = BookmarkIdSchema
export const ListIdParamsSchema = ListIdSchema
export const TagIdParamsSchema = TagIdSchema
export const HighlightIdParamsSchema = HighlightIdSchema
export const AssetIdParamsSchema = AssetIdSchema
export const BackupIdParamsSchema = BackupIdSchema
export const FeedIdParamsSchema = FeedIdSchema

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const getBookmarksHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PaginatedBookmarksSchema['~standard'] },
})

export const postBookmarksHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': BookmarkSchema['~standard'] },
})

export const getBookmarksSearchHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PaginatedBookmarksSchema['~standard'] },
})

export const getBookmarksCheckUrlHandler = defineHandler({
  query: {
    '~standard': type({
      url: type('string').describe('The URL to check against existing bookmarks.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      bookmarkId: type('string | null').describe(
        'The ID of the existing bookmark, or null if the URL is not bookmarked.',
      ),
    })['~standard'],
  },
})

export const getBookmarksBookmarkIdHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
    })['~standard'],
  },
  response: { '~standard': BookmarkSchema['~standard'] },
})

export const deleteBookmarksBookmarkIdHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
})

export const patchBookmarksBookmarkIdHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getBookmarksBookmarkIdContentHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': BookmarkReadableContentSchema['~standard'] },
})

export const postBookmarksBookmarkIdSummarizeHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postBookmarksBookmarkIdTagsHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  json: {
    '~standard': type({
      tags: type(
        type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ attached: type(TagIdSchema).array() })['~standard'] },
})

export const deleteBookmarksBookmarkIdTagsHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  json: {
    '~standard': type({
      tags: type(
        type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ detached: type(TagIdSchema).array() })['~standard'] },
})

export const getBookmarksBookmarkIdListsHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  response: { '~standard': type({ lists: type(ListSchema).array() })['~standard'] },
})

export const getBookmarksBookmarkIdHighlightsHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  response: { '~standard': type({ highlights: type(HighlightSchema).array() })['~standard'] },
})

export const postBookmarksBookmarkIdAssetsHandler = defineHandler({
  param: { '~standard': type({ bookmarkId: BookmarkIdSchema })['~standard'] },
  json: {
    '~standard': type({
      id: type('string').describe('The ID of the previously uploaded asset.'),
      assetType: type(
        "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
      ).describe('The type classification for this asset.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      assetType:
        "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
      'fileName?': 'string | null',
      'size?': 'number | null',
    })['~standard'],
  },
})

export const putBookmarksBookmarkIdAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })['~standard'],
  },
  json: {
    '~standard': type({
      assetId: type('string').describe('The ID of the new asset to use as a replacement.'),
    })['~standard'],
  },
})

export const deleteBookmarksBookmarkIdAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })['~standard'],
  },
})

export const getListsHandler = defineHandler({
  response: { '~standard': type({ lists: type(ListSchema).array() })['~standard'] },
})

export const postListsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      icon: 'string',
      'type?': "'manual' | 'smart'",
      'query?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'parentId?': 'string | null',
    })['~standard'],
  },
  response: { '~standard': ListSchema['~standard'] },
})

export const getListsListIdHandler = defineHandler({
  param: { '~standard': type({ listId: ListIdSchema })['~standard'] },
  response: { '~standard': ListSchema['~standard'] },
})

export const deleteListsListIdHandler = defineHandler({
  param: { '~standard': type({ listId: ListIdSchema })['~standard'] },
})

export const patchListsListIdHandler = defineHandler({
  param: { '~standard': type({ listId: ListIdSchema })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      ).or('null'),
      'icon?': 'string',
      'parentId?': 'string | null',
      'query?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'public?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': ListSchema['~standard'] },
})

export const getListsListIdBookmarksHandler = defineHandler({
  param: { '~standard': type({ listId: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PaginatedBookmarksSchema['~standard'] },
})

export const putListsListIdBookmarksBookmarkIdHandler = defineHandler({
  param: { '~standard': type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })['~standard'] },
})

export const deleteListsListIdBookmarksBookmarkIdHandler = defineHandler({
  param: { '~standard': type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })['~standard'] },
})

export const getTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'nameContains?': 'string',
      'sort?': "'name' | 'usage' | 'relevance'",
      'attachedBy?': "'ai' | 'human' | 'none'",
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      tags: type(TagSchema).array(),
      nextCursor: type('string | null').describe(
        'Cursor for the next page, or null if no more results.',
      ),
    })['~standard'],
  },
})

export const postTagsHandler = defineHandler({
  json: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const getTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
})

export const patchTagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
  json: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const getTagsTagIdBookmarksHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': PaginatedBookmarksSchema['~standard'] },
})

export const getHighlightsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of items to return per page.'),
      'cursor?': CursorSchema,
    })['~standard'],
  },
  response: { '~standard': PaginatedHighlightsSchema['~standard'] },
})

export const postHighlightsHandler = defineHandler({
  json: {
    '~standard': type({
      bookmarkId: 'string',
      startOffset: 'number',
      endOffset: 'number',
      'color?': "'yellow' | 'red' | 'green' | 'blue'",
      text: 'string | null',
      'prefix?': 'string | null',
      'suffix?': 'string | null',
      note: 'string | null',
    })['~standard'],
  },
  response: { '~standard': HighlightSchema['~standard'] },
})

export const getHighlightsHighlightIdHandler = defineHandler({
  param: { '~standard': type({ highlightId: HighlightIdSchema })['~standard'] },
  response: { '~standard': HighlightSchema['~standard'] },
})

export const deleteHighlightsHighlightIdHandler = defineHandler({
  param: { '~standard': type({ highlightId: HighlightIdSchema })['~standard'] },
  response: { '~standard': HighlightSchema['~standard'] },
})

export const patchHighlightsHighlightIdHandler = defineHandler({
  param: { '~standard': type({ highlightId: HighlightIdSchema })['~standard'] },
  json: {
    '~standard': type({
      'color?': "'yellow' | 'red' | 'green' | 'blue'",
      'note?': 'string | null',
    })['~standard'],
  },
  response: { '~standard': HighlightSchema['~standard'] },
})

export const getUsersMeHandler = defineHandler({
  response: {
    '~standard': type({
      id: 'string',
      'name?': 'string | null',
      'email?': 'string | null',
      'image?': 'string | null',
      localUser: 'boolean',
    })['~standard'],
  },
})

export const getUsersMeStatsHandler = defineHandler({
  response: {
    '~standard': type({
      numBookmarks: 'number',
      numFavorites: 'number',
      numArchived: 'number',
      numTags: 'number',
      numLists: 'number',
      numHighlights: 'number',
      bookmarksByType: type({ link: 'number', text: 'number', asset: 'number' }),
      topDomains: type(type(type({ domain: 'string', count: 'number' })).array()).and(
        type('unknown[] <= 10'),
      ),
      totalAssetSize: 'number',
      assetsByType: type(type({ type: 'string', count: 'number', totalSize: 'number' })).array(),
      bookmarkingActivity: type({
        thisWeek: 'number',
        thisMonth: 'number',
        thisYear: 'number',
        byHour: type(type({ hour: 'number', count: 'number' })).array(),
        byDayOfWeek: type(type({ day: 'number', count: 'number' })).array(),
      }),
      tagUsage: type(type(type({ name: 'string', count: 'number' })).array()).and(
        type('unknown[] <= 10'),
      ),
      bookmarksBySource: type(
        type({
          source:
            "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null",
          count: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postAssetsHandler = defineHandler({
  form: { '~standard': type({ file: type('File').describe('File to be uploaded') })['~standard'] },
  response: { '~standard': UploadedAssetSchema['~standard'] },
})

export const getAssetsAssetIdHandler = defineHandler({
  param: { '~standard': type({ assetId: AssetIdSchema })['~standard'] },
})

export const getAssetsAssetIdSignedUrlHandler = defineHandler({
  param: { '~standard': type({ assetId: AssetIdSchema })['~standard'] },
  response: { '~standard': SignedAssetUrlSchema['~standard'] },
})

export const putAdminUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({ userId: type('string').describe('The ID of the user to update.') })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'role?': "'user' | 'admin'",
      'bookmarkQuota?': 'number.integer >= 0 | null',
      'storageQuota?': 'number.integer >= 0 | null',
      'browserCrawlingEnabled?': 'boolean | null',
    }).describe('User update data')['~standard'],
  },
  response: {
    '~standard': type({ success: type('boolean').describe('Whether the update was successful.') })[
      '~standard'
    ],
  },
})

export const postAdminJobsTriggerRecrawlHandler = defineHandler({
  json: {
    '~standard': type({
      'crawlStatus?': type("'success' | 'failure' | 'pending' | 'all'").describe(
        "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
      ),
      'runInference?': type('boolean').describe('Whether to run AI inference after crawling.'),
      'modifiedWithinSeconds?': type('number.integer > 0').describe(
        'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      success: type('boolean').describe('Whether the job was triggered successfully.'),
    })['~standard'],
  },
})

export const postAdminJobsTriggerReindexHandler = defineHandler({
  json: {
    '~standard': type({
      'modifiedWithinSeconds?': type('number.integer > 0').describe(
        'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      success: type('boolean').describe('Whether the job was triggered successfully.'),
    })['~standard'],
  },
})

export const postAdminJobsTriggerInferenceHandler = defineHandler({
  json: {
    '~standard': type({
      type: type("'tag' | 'summarize'").describe(
        "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
      ),
      'status?': type("'success' | 'failure' | 'pending' | 'all'").describe(
        "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
      ),
      'modifiedWithinSeconds?': type('number.integer > 0').describe(
        'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      success: type('boolean').describe('Whether the job was triggered successfully.'),
    })['~standard'],
  },
})

export const getBackupsHandler = defineHandler({
  response: {
    '~standard': type({
      backups: type(
        type({
          id: 'string',
          userId: 'string',
          assetId: 'string | null',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          size: 'number',
          bookmarkCount: 'number',
          status: "'pending' | 'success' | 'failure'",
          'errorMessage?': 'string | null',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postBackupsHandler = defineHandler({
  response: {
    '~standard': type({
      id: 'string',
      userId: 'string',
      assetId: 'string | null',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      size: 'number',
      bookmarkCount: 'number',
      status: "'pending' | 'success' | 'failure'",
      'errorMessage?': 'string | null',
    })['~standard'],
  },
})

export const getBackupsBackupIdHandler = defineHandler({
  param: { '~standard': type({ backupId: BackupIdSchema })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      userId: 'string',
      assetId: 'string | null',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      size: 'number',
      bookmarkCount: 'number',
      status: "'pending' | 'success' | 'failure'",
      'errorMessage?': 'string | null',
    })['~standard'],
  },
})

export const deleteBackupsBackupIdHandler = defineHandler({
  param: { '~standard': type({ backupId: BackupIdSchema })['~standard'] },
})

export const getBackupsBackupIdDownloadHandler = defineHandler({
  param: { '~standard': type({ backupId: BackupIdSchema })['~standard'] },
})

export const getFeedsHandler = defineHandler({
  response: { '~standard': type({ feeds: type(FeedSchema).array() })['~standard'] },
})

export const postFeedsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      url: type('string.url').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
      enabled: 'boolean',
      'importTags?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': FeedSchema['~standard'] },
})

export const getFeedsFeedIdHandler = defineHandler({
  param: { '~standard': type({ feedId: FeedIdSchema })['~standard'] },
  response: { '~standard': FeedSchema['~standard'] },
})

export const deleteFeedsFeedIdHandler = defineHandler({
  param: { '~standard': type({ feedId: FeedIdSchema })['~standard'] },
})

export const patchFeedsFeedIdHandler = defineHandler({
  param: { '~standard': type({ feedId: FeedIdSchema })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
      'enabled?': 'boolean',
      'importTags?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': FeedSchema['~standard'] },
})

export const postFeedsFeedIdFetchHandler = defineHandler({
  param: { '~standard': type({ feedId: FeedIdSchema })['~standard'] },
})
