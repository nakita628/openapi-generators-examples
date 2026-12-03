import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BookmarkIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique identifier of the bookmark.'),
    v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
  ),
  v.metadata({ ref: 'BookmarkId' }),
)

export type BookmarkId = v.InferOutput<typeof BookmarkIdSchema>

export const ListIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique identifier of the list.'),
    v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
  ),
  v.metadata({ ref: 'ListId' }),
)

export type ListId = v.InferOutput<typeof ListIdSchema>

export const TagIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique identifier of the tag.'),
    v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
  ),
  v.metadata({ ref: 'TagId' }),
)

export type TagId = v.InferOutput<typeof TagIdSchema>

export const HighlightIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique identifier of the highlight.'),
    v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
  ),
  v.metadata({ ref: 'HighlightId' }),
)

export type HighlightId = v.InferOutput<typeof HighlightIdSchema>

export const AssetIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique identifier of the asset.'),
    v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
  ),
  v.metadata({ ref: 'AssetId' }),
)

export type AssetId = v.InferOutput<typeof AssetIdSchema>

export const BackupIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique identifier of the backup.'),
    v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
  ),
  v.metadata({ ref: 'BackupId' }),
)

export type BackupId = v.InferOutput<typeof BackupIdSchema>

export const FeedIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique identifier of the feed.'),
    v.metadata({ examples: ['ieidlxygmwj87oxz5hxttoc8'] }),
  ),
  v.metadata({ ref: 'FeedId' }),
)

export type FeedId = v.InferOutput<typeof FeedIdSchema>

export const BookmarkSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Bookmark' }),
)

export type Bookmark = v.InferOutput<typeof BookmarkSchema>

export const PaginatedBookmarksSchema = v.pipe(
  v.object({
    bookmarks: v.array(BookmarkSchema),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('Cursor for the next page, or null if no more results.'),
    ),
  }),
  v.metadata({ ref: 'PaginatedBookmarks' }),
)

export type PaginatedBookmarks = v.InferOutput<typeof PaginatedBookmarksSchema>

export const CursorSchema = v.pipe(
  v.pipe(v.string(), v.description('Cursor from a previous response to fetch the next page.')),
  v.metadata({ ref: 'Cursor' }),
)

export type Cursor = v.InferOutput<typeof CursorSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('A machine-readable error code.')),
    message: v.pipe(v.string(), v.description('A human-readable error message.')),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const BookmarkReadableContentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BookmarkReadableContent' }),
)

export type BookmarkReadableContent = v.InferOutput<typeof BookmarkReadableContentSchema>

export const ListSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'List' }),
)

export type List = v.InferOutput<typeof ListSchema>

export const HighlightSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Highlight' }),
)

export type Highlight = v.InferOutput<typeof HighlightSchema>

export const TagSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.string(),
    numBookmarks: v.number(),
    numBookmarksByAttachedType: v.partial(v.object({ ai: v.number(), human: v.number() })),
  }),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const HighlightWithBookmarkSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HighlightWithBookmark' }),
)

export type HighlightWithBookmark = v.InferOutput<typeof HighlightWithBookmarkSchema>

export const PaginatedHighlightsSchema = v.pipe(
  v.object({
    highlights: v.array(HighlightWithBookmarkSchema),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('Cursor for the next page, or null if no more results.'),
    ),
  }),
  v.metadata({ ref: 'PaginatedHighlights' }),
)

export type PaginatedHighlights = v.InferOutput<typeof PaginatedHighlightsSchema>

export const UploadedAssetSchema = v.pipe(
  v.object({
    assetId: v.pipe(
      v.string(),
      v.description('The unique identifier assigned to the uploaded asset.'),
    ),
    contentType: v.pipe(v.string(), v.description('The MIME type of the uploaded file.')),
    size: v.pipe(v.number(), v.description('The size of the uploaded file in bytes.')),
    fileName: v.pipe(v.string(), v.description('The original file name of the uploaded file.')),
  }),
  v.metadata({ ref: 'UploadedAsset' }),
)

export type UploadedAsset = v.InferOutput<typeof UploadedAssetSchema>

export const SignedAssetUrlSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SignedAssetUrl' }),
)

export type SignedAssetUrl = v.InferOutput<typeof SignedAssetUrlSchema>

export const FeedSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Feed' }),
)

export type Feed = v.InferOutput<typeof FeedSchema>

export const BookmarkIdParamsSchema = resolver(BookmarkIdSchema)
export const ListIdParamsSchema = resolver(ListIdSchema)
export const TagIdParamsSchema = resolver(TagIdSchema)
export const HighlightIdParamsSchema = resolver(HighlightIdSchema)
export const AssetIdParamsSchema = resolver(AssetIdSchema)
export const BackupIdParamsSchema = resolver(BackupIdSchema)
export const FeedIdParamsSchema = resolver(FeedIdSchema)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
