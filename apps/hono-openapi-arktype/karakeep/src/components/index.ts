import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BookmarkIdSchema = type('string')
  .describe('The unique identifier of the bookmark.')
  .configure({ ref: 'BookmarkId' })

export type BookmarkId = typeof BookmarkIdSchema.infer

export const ListIdSchema = type('string')
  .describe('The unique identifier of the list.')
  .configure({ ref: 'ListId' })

export type ListId = typeof ListIdSchema.infer

export const TagIdSchema = type('string')
  .describe('The unique identifier of the tag.')
  .configure({ ref: 'TagId' })

export type TagId = typeof TagIdSchema.infer

export const HighlightIdSchema = type('string')
  .describe('The unique identifier of the highlight.')
  .configure({ ref: 'HighlightId' })

export type HighlightId = typeof HighlightIdSchema.infer

export const AssetIdSchema = type('string')
  .describe('The unique identifier of the asset.')
  .configure({ ref: 'AssetId' })

export type AssetId = typeof AssetIdSchema.infer

export const BackupIdSchema = type('string')
  .describe('The unique identifier of the backup.')
  .configure({ ref: 'BackupId' })

export type BackupId = typeof BackupIdSchema.infer

export const FeedIdSchema = type('string')
  .describe('The unique identifier of the feed.')
  .configure({ ref: 'FeedId' })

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
}).configure({ ref: 'Bookmark' })

export type Bookmark = typeof BookmarkSchema.infer

export const PaginatedBookmarksSchema = type({
  bookmarks: type(BookmarkSchema).array(),
  nextCursor: type('string | null').describe(
    'Cursor for the next page, or null if no more results.',
  ),
}).configure({ ref: 'PaginatedBookmarks' })

export type PaginatedBookmarks = typeof PaginatedBookmarksSchema.infer

export const CursorSchema = type('string')
  .describe('Cursor from a previous response to fetch the next page.')
  .configure({ ref: 'Cursor' })

export type Cursor = typeof CursorSchema.infer

export const ErrorSchema = type({
  code: type('string').describe('A machine-readable error code.'),
  message: type('string').describe('A human-readable error message.'),
}).configure({ ref: 'Error' })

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
}).configure({ ref: 'BookmarkReadableContent' })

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
}).configure({ ref: 'List' })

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
}).configure({ ref: 'Highlight' })

export type Highlight = typeof HighlightSchema.infer

export const TagSchema = type({
  id: 'string',
  name: 'string',
  numBookmarks: 'number',
  numBookmarksByAttachedType: type({ 'ai?': 'number', 'human?': 'number' }),
}).configure({ ref: 'Tag' })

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
}).configure({ ref: 'HighlightWithBookmark' })

export type HighlightWithBookmark = typeof HighlightWithBookmarkSchema.infer

export const PaginatedHighlightsSchema = type({
  highlights: type(HighlightWithBookmarkSchema).array(),
  nextCursor: type('string | null').describe(
    'Cursor for the next page, or null if no more results.',
  ),
}).configure({ ref: 'PaginatedHighlights' })

export type PaginatedHighlights = typeof PaginatedHighlightsSchema.infer

export const UploadedAssetSchema = type({
  assetId: type('string').describe('The unique identifier assigned to the uploaded asset.'),
  contentType: type('string').describe('The MIME type of the uploaded file.'),
  size: type('number').describe('The size of the uploaded file in bytes.'),
  fileName: type('string').describe('The original file name of the uploaded file.'),
}).configure({ ref: 'UploadedAsset' })

export type UploadedAsset = typeof UploadedAssetSchema.infer

export const SignedAssetUrlSchema = type({
  assetId: type('string').describe('The unique identifier of the asset.'),
  signedUrl: type('string.url').describe('The temporary URL for downloading the asset.'),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the signed URL expires, in ISO 8601 format.'),
}).configure({ ref: 'SignedAssetUrl' })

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
}).configure({ ref: 'Feed' })

export type Feed = typeof FeedSchema.infer

export const BookmarkIdParamsSchema = resolver(BookmarkIdSchema)
export const ListIdParamsSchema = resolver(ListIdSchema)
export const TagIdParamsSchema = resolver(TagIdSchema)
export const HighlightIdParamsSchema = resolver(HighlightIdSchema)
export const AssetIdParamsSchema = resolver(AssetIdSchema)
export const BackupIdParamsSchema = resolver(BackupIdSchema)
export const FeedIdParamsSchema = resolver(FeedIdSchema)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
