import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const BookmarkIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the bookmark.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
}).annotate({ identifier: 'BookmarkId' })

export type BookmarkId = Schema.Schema.Type<typeof BookmarkIdSchema>

export const ListIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the list.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
}).annotate({ identifier: 'ListId' })

export type ListId = Schema.Schema.Type<typeof ListIdSchema>

export const TagIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the tag.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
}).annotate({ identifier: 'TagId' })

export type TagId = Schema.Schema.Type<typeof TagIdSchema>

export const HighlightIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the highlight.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
}).annotate({ identifier: 'HighlightId' })

export type HighlightId = Schema.Schema.Type<typeof HighlightIdSchema>

export const AssetIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the asset.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
}).annotate({ identifier: 'AssetId' })

export type AssetId = Schema.Schema.Type<typeof AssetIdSchema>

export const BackupIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the backup.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
}).annotate({ identifier: 'BackupId' })

export type BackupId = Schema.Schema.Type<typeof BackupIdSchema>

export const FeedIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the feed.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
}).annotate({ identifier: 'FeedId' })

export type FeedId = Schema.Schema.Type<typeof FeedIdSchema>

export const BookmarkSchema = Schema.Struct({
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
  taggingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
  summarizationStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
  embeddingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
  note: Schema.optionalKey(Schema.NullOr(Schema.String)),
  summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  source: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import']),
    ),
  ),
  userId: Schema.String,
  tags: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      attachedBy: Schema.Literals(['ai', 'human']),
    }),
  ),
  content: Schema.Union([
    Schema.Struct({
      type: Schema.Literal('link'),
      url: Schema.String,
      title: Schema.optionalKey(Schema.NullOr(Schema.String)),
      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
      imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      imageAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      screenshotAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      pdfAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fullPageArchiveAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      precrawledArchiveAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      videoAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      favicon: Schema.optionalKey(Schema.NullOr(Schema.String)),
      htmlContent: Schema.optionalKey(Schema.NullOr(Schema.String)),
      contentAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      readerViewStatus: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['readable', 'not_readable', 'uncertain', 'unavailable'])),
      ),
      readerViewScore: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ),
        ),
      ),
      preferredPreview: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['reader_view', 'screenshot', 'overview'])),
      ),
      crawledAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      crawlStatus: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
      ),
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
    }),
    Schema.Struct({
      type: Schema.Literal('text'),
      text: Schema.String,
      sourceUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    Schema.Struct({
      type: Schema.Literal('asset'),
      assetType: Schema.Literals(['image', 'pdf']),
      assetId: Schema.String,
      fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      sourceUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      size: Schema.optionalKey(Schema.NullOr(Schema.Number)),
      content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    Schema.Struct({ type: Schema.Literal('unknown') }),
  ]),
  assets: Schema.Array(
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
}).annotate({ identifier: 'Bookmark' })

export type Bookmark = Schema.Schema.Type<typeof BookmarkSchema>

export const PaginatedBookmarksSchema = Schema.Struct({
  bookmarks: Schema.Array(BookmarkSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor for the next page, or null if no more results.',
  }),
}).annotate({ identifier: 'PaginatedBookmarks' })

export type PaginatedBookmarks = Schema.Schema.Type<typeof PaginatedBookmarksSchema>

export const CursorSchema = Schema.String.annotate({
  description: 'Cursor from a previous response to fetch the next page.',
}).annotate({ identifier: 'Cursor' })

export type Cursor = Schema.Schema.Type<typeof CursorSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'A machine-readable error code.' }),
  message: Schema.String.annotate({ description: 'A human-readable error message.' }),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const BookmarkReadableContentSchema = Schema.Struct({
  bookmarkId: Schema.String,
  bookmarkType: Schema.Literals(['link', 'text', 'asset']),
  format: Schema.Literals(['markdown', 'text']),
  content: Schema.String,
  contentVersion: Schema.String.annotate({
    description: 'A hash identifying the rendered content version used by this cursor.',
  }),
  range: Schema.Struct({
    start: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Zero-based start offset in Unicode characters, inclusive.',
    }),
    end: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Zero-based end offset in Unicode characters, exclusive.',
    }),
    total: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of Unicode characters in the rendered content.',
    }),
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor for the next chunk, or null when all content has been returned.',
  }),
  truncated: Schema.Boolean.annotate({
    description: 'Whether more readable content remains after this chunk.',
  }),
}).annotate({ identifier: 'BookmarkReadableContent' })

export type BookmarkReadableContent = Schema.Schema.Type<typeof BookmarkReadableContentSchema>

export const ListSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  icon: Schema.String,
  parentId: Schema.NullOr(Schema.String),
  type: Schema.Literals(['manual', 'smart']).pipe(
    Schema.withDecodingDefault(Effect.succeed('manual')),
  ),
  query: Schema.optionalKey(Schema.NullOr(Schema.String)),
  public: Schema.Boolean,
  hasCollaborators: Schema.Boolean,
  userRole: Schema.Literals(['owner', 'editor', 'viewer', 'public']),
}).annotate({ identifier: 'List' })

export type List = Schema.Schema.Type<typeof ListSchema>

export const HighlightSchema = Schema.Struct({
  bookmarkId: Schema.String,
  startOffset: Schema.Number,
  endOffset: Schema.Number,
  color: Schema.Literals(['yellow', 'red', 'green', 'blue']).pipe(
    Schema.withDecodingDefault(Effect.succeed('yellow')),
  ),
  text: Schema.NullOr(Schema.String),
  prefix: Schema.NullOr(Schema.String),
  suffix: Schema.NullOr(Schema.String),
  note: Schema.NullOr(Schema.String),
  id: Schema.String,
  userId: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'Highlight' })

export type Highlight = Schema.Schema.Type<typeof HighlightSchema>

export const TagSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  numBookmarks: Schema.Number,
  numBookmarksByAttachedType: Schema.Struct({
    ai: Schema.optionalKey(Schema.Number),
    human: Schema.optionalKey(Schema.Number),
  }),
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const HighlightWithBookmarkSchema = Schema.Struct({
  bookmarkId: Schema.String,
  startOffset: Schema.Number,
  endOffset: Schema.Number,
  color: Schema.Literals(['yellow', 'red', 'green', 'blue']).pipe(
    Schema.withDecodingDefault(Effect.succeed('yellow')),
  ),
  text: Schema.NullOr(Schema.String),
  prefix: Schema.NullOr(Schema.String),
  suffix: Schema.NullOr(Schema.String),
  note: Schema.NullOr(Schema.String),
  id: Schema.String,
  userId: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  bookmark: Schema.Struct({
    title: Schema.NullOr(Schema.String),
    url: Schema.NullOr(Schema.String),
  }),
}).annotate({ identifier: 'HighlightWithBookmark' })

export type HighlightWithBookmark = Schema.Schema.Type<typeof HighlightWithBookmarkSchema>

export const PaginatedHighlightsSchema = Schema.Struct({
  highlights: Schema.Array(HighlightWithBookmarkSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor for the next page, or null if no more results.',
  }),
}).annotate({ identifier: 'PaginatedHighlights' })

export type PaginatedHighlights = Schema.Schema.Type<typeof PaginatedHighlightsSchema>

export const UploadedAssetSchema = Schema.Struct({
  assetId: Schema.String.annotate({
    description: 'The unique identifier assigned to the uploaded asset.',
  }),
  contentType: Schema.String.annotate({ description: 'The MIME type of the uploaded file.' }),
  size: Schema.Number.annotate({ description: 'The size of the uploaded file in bytes.' }),
  fileName: Schema.String.annotate({ description: 'The original file name of the uploaded file.' }),
}).annotate({ identifier: 'UploadedAsset' })

export type UploadedAsset = Schema.Schema.Type<typeof UploadedAssetSchema>

export const SignedAssetUrlSchema = Schema.Struct({
  assetId: Schema.String.annotate({ description: 'The unique identifier of the asset.' }),
  signedUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The temporary URL for downloading the asset.',
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the signed URL expires, in ISO 8601 format.' }),
}).annotate({ identifier: 'SignedAssetUrl' })

export type SignedAssetUrl = Schema.Schema.Type<typeof SignedAssetUrlSchema>

export const FeedSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  enabled: Schema.Boolean,
  importTags: Schema.Boolean,
  lastFetchedStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
  lastFetchedAt: Schema.NullOr(Schema.String).annotate({
    description: 'ISO 8601 timestamp of the last fetch attempt, or null if never fetched.',
    jsonSchemaExamples: ['2025-01-15T12:00:00.000Z'],
  }),
  lastSuccessfulFetchAt: Schema.NullOr(Schema.String).annotate({
    description:
      'ISO 8601 timestamp of the last successful fetch, or null if the feed has never been fetched successfully.',
    jsonSchemaExamples: ['2025-01-15T12:00:00.000Z'],
  }),
}).annotate({ identifier: 'Feed' })

export type Feed = Schema.Schema.Type<typeof FeedSchema>

export const BookmarkIdParamsSchema = resolver(Schema.toStandardSchemaV1(BookmarkIdSchema))
export const ListIdParamsSchema = resolver(Schema.toStandardSchemaV1(ListIdSchema))
export const TagIdParamsSchema = resolver(Schema.toStandardSchemaV1(TagIdSchema))
export const HighlightIdParamsSchema = resolver(Schema.toStandardSchemaV1(HighlightIdSchema))
export const AssetIdParamsSchema = resolver(Schema.toStandardSchemaV1(AssetIdSchema))
export const BackupIdParamsSchema = resolver(Schema.toStandardSchemaV1(BackupIdSchema))
export const FeedIdParamsSchema = resolver(Schema.toStandardSchemaV1(FeedIdSchema))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
