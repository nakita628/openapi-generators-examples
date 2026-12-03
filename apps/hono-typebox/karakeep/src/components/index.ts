import { Type, type Static } from 'typebox'

export const BookmarkIdSchema = Type.String({
  description: 'The unique identifier of the bookmark.',
  examples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type BookmarkId = Static<typeof BookmarkIdSchema>

export const ListIdSchema = Type.String({
  description: 'The unique identifier of the list.',
  examples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type ListId = Static<typeof ListIdSchema>

export const TagIdSchema = Type.String({
  description: 'The unique identifier of the tag.',
  examples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type TagId = Static<typeof TagIdSchema>

export const HighlightIdSchema = Type.String({
  description: 'The unique identifier of the highlight.',
  examples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type HighlightId = Static<typeof HighlightIdSchema>

export const AssetIdSchema = Type.String({
  description: 'The unique identifier of the asset.',
  examples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type AssetId = Static<typeof AssetIdSchema>

export const BackupIdSchema = Type.String({
  description: 'The unique identifier of the backup.',
  examples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type BackupId = Static<typeof BackupIdSchema>

export const FeedIdSchema = Type.String({
  description: 'The unique identifier of the feed.',
  examples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type FeedId = Static<typeof FeedIdSchema>

export const BookmarkSchema = Type.Object({
  id: Type.String(),
  firstCreatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  createdAt: Type.String({ format: 'date-time' }),
  modifiedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
  title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  archived: Type.Boolean(),
  favourited: Type.Boolean(),
  taggingStatus: Type.Union([
    Type.Union([Type.Literal('success'), Type.Literal('failure'), Type.Literal('pending')]),
    Type.Null(),
  ]),
  summarizationStatus: Type.Union([
    Type.Union([Type.Literal('success'), Type.Literal('failure'), Type.Literal('pending')]),
    Type.Null(),
  ]),
  embeddingStatus: Type.Union([
    Type.Union([Type.Literal('success'), Type.Literal('failure'), Type.Literal('pending')]),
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
  tags: Type.Array(
    Type.Object({
      id: Type.String(),
      name: Type.String(),
      attachedBy: Type.Union([Type.Literal('ai'), Type.Literal('human')]),
    }),
  ),
  content: Type.Union([
    Type.Object({
      type: Type.Literal('link'),
      url: Type.String(),
      title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      imageAssetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      screenshotAssetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      pdfAssetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      fullPageArchiveAssetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      precrawledArchiveAssetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      videoAssetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      favicon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      htmlContent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      contentAssetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      readerViewStatus: Type.Optional(
        Type.Union([
          Type.Union([
            Type.Literal('readable'),
            Type.Literal('not_readable'),
            Type.Literal('uncertain'),
            Type.Literal('unavailable'),
          ]),
          Type.Null(),
        ]),
      ),
      readerViewScore: Type.Optional(
        Type.Union([Type.Integer({ minimum: 0, maximum: 100 }), Type.Null()]),
      ),
      preferredPreview: Type.Optional(
        Type.Union([
          Type.Union([
            Type.Literal('reader_view'),
            Type.Literal('screenshot'),
            Type.Literal('overview'),
          ]),
          Type.Null(),
        ]),
      ),
      crawledAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      crawlStatus: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('success'), Type.Literal('failure'), Type.Literal('pending')]),
          Type.Null(),
        ]),
      ),
      author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      datePublished: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      dateModified: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    }),
    Type.Object({
      type: Type.Literal('text'),
      text: Type.String(),
      sourceUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
    Type.Object({
      type: Type.Literal('asset'),
      assetType: Type.Union([Type.Literal('image'), Type.Literal('pdf')]),
      assetId: Type.String(),
      fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      sourceUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      size: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
      content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
    Type.Object({ type: Type.Literal('unknown') }),
  ]),
  assets: Type.Array(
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
})

export type Bookmark = Static<typeof BookmarkSchema>

export const PaginatedBookmarksSchema = Type.Object({
  bookmarks: Type.Array(BookmarkSchema),
  nextCursor: Type.Union([
    Type.String({ description: 'Cursor for the next page, or null if no more results.' }),
    Type.Null(),
  ]),
})

export type PaginatedBookmarks = Static<typeof PaginatedBookmarksSchema>

export const CursorSchema = Type.String({
  description: 'Cursor from a previous response to fetch the next page.',
})

export type Cursor = Static<typeof CursorSchema>

export const ErrorSchema = Type.Object({
  code: Type.String({ description: 'A machine-readable error code.' }),
  message: Type.String({ description: 'A human-readable error message.' }),
})

export type Error = Static<typeof ErrorSchema>

export const BookmarkReadableContentSchema = Type.Object({
  bookmarkId: Type.String(),
  bookmarkType: Type.Union([Type.Literal('link'), Type.Literal('text'), Type.Literal('asset')]),
  format: Type.Union([Type.Literal('markdown'), Type.Literal('text')]),
  content: Type.String(),
  contentVersion: Type.String({
    description: 'A hash identifying the rendered content version used by this cursor.',
  }),
  range: Type.Object({
    start: Type.Integer({
      description: 'Zero-based start offset in Unicode characters, inclusive.',
    }),
    end: Type.Integer({ description: 'Zero-based end offset in Unicode characters, exclusive.' }),
    total: Type.Integer({
      description: 'Total number of Unicode characters in the rendered content.',
    }),
  }),
  nextCursor: Type.Union([
    Type.String({
      description: 'Cursor for the next chunk, or null when all content has been returned.',
    }),
    Type.Null(),
  ]),
  truncated: Type.Boolean({
    description: 'Whether more readable content remains after this chunk.',
  }),
})

export type BookmarkReadableContent = Static<typeof BookmarkReadableContentSchema>

export const ListSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  icon: Type.String(),
  parentId: Type.Union([Type.String(), Type.Null()]),
  type: Type.Optional(
    Type.Union([Type.Literal('manual'), Type.Literal('smart')], { default: 'manual' }),
  ),
  query: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  public: Type.Boolean(),
  hasCollaborators: Type.Boolean(),
  userRole: Type.Union([
    Type.Literal('owner'),
    Type.Literal('editor'),
    Type.Literal('viewer'),
    Type.Literal('public'),
  ]),
})

export type List = Static<typeof ListSchema>

export const HighlightSchema = Type.Object({
  bookmarkId: Type.String(),
  startOffset: Type.Number(),
  endOffset: Type.Number(),
  color: Type.Optional(
    Type.Union(
      [Type.Literal('yellow'), Type.Literal('red'), Type.Literal('green'), Type.Literal('blue')],
      { default: 'yellow' },
    ),
  ),
  text: Type.Union([Type.String(), Type.Null()]),
  prefix: Type.Union([Type.String(), Type.Null()]),
  suffix: Type.Union([Type.String(), Type.Null()]),
  note: Type.Union([Type.String(), Type.Null()]),
  id: Type.String(),
  userId: Type.String(),
  createdAt: Type.String({ format: 'date-time' }),
})

export type Highlight = Static<typeof HighlightSchema>

export const TagSchema = Type.Object({
  id: Type.String(),
  name: Type.String(),
  numBookmarks: Type.Number(),
  numBookmarksByAttachedType: Type.Object({
    ai: Type.Optional(Type.Number()),
    human: Type.Optional(Type.Number()),
  }),
})

export type Tag = Static<typeof TagSchema>

export const HighlightWithBookmarkSchema = Type.Object({
  bookmarkId: Type.String(),
  startOffset: Type.Number(),
  endOffset: Type.Number(),
  color: Type.Optional(
    Type.Union(
      [Type.Literal('yellow'), Type.Literal('red'), Type.Literal('green'), Type.Literal('blue')],
      { default: 'yellow' },
    ),
  ),
  text: Type.Union([Type.String(), Type.Null()]),
  prefix: Type.Union([Type.String(), Type.Null()]),
  suffix: Type.Union([Type.String(), Type.Null()]),
  note: Type.Union([Type.String(), Type.Null()]),
  id: Type.String(),
  userId: Type.String(),
  createdAt: Type.String({ format: 'date-time' }),
  bookmark: Type.Object({
    title: Type.Union([Type.String(), Type.Null()]),
    url: Type.Union([Type.String(), Type.Null()]),
  }),
})

export type HighlightWithBookmark = Static<typeof HighlightWithBookmarkSchema>

export const PaginatedHighlightsSchema = Type.Object({
  highlights: Type.Array(HighlightWithBookmarkSchema),
  nextCursor: Type.Union([
    Type.String({ description: 'Cursor for the next page, or null if no more results.' }),
    Type.Null(),
  ]),
})

export type PaginatedHighlights = Static<typeof PaginatedHighlightsSchema>

export const UploadedAssetSchema = Type.Object({
  assetId: Type.String({ description: 'The unique identifier assigned to the uploaded asset.' }),
  contentType: Type.String({ description: 'The MIME type of the uploaded file.' }),
  size: Type.Number({ description: 'The size of the uploaded file in bytes.' }),
  fileName: Type.String({ description: 'The original file name of the uploaded file.' }),
})

export type UploadedAsset = Static<typeof UploadedAssetSchema>

export const SignedAssetUrlSchema = Type.Object({
  assetId: Type.String({ description: 'The unique identifier of the asset.' }),
  signedUrl: Type.String({
    format: 'uri',
    description: 'The temporary URL for downloading the asset.',
  }),
  expiresAt: Type.String({
    format: 'date-time',
    description: 'When the signed URL expires, in ISO 8601 format.',
  }),
})

export type SignedAssetUrl = Static<typeof SignedAssetUrlSchema>

export const FeedSchema = Type.Object({
  id: Type.String(),
  name: Type.String({ minLength: 1, maxLength: 100 }),
  url: Type.String({ format: 'uri' }),
  enabled: Type.Boolean(),
  importTags: Type.Boolean(),
  lastFetchedStatus: Type.Union([
    Type.Union([Type.Literal('success'), Type.Literal('failure'), Type.Literal('pending')]),
    Type.Null(),
  ]),
  lastFetchedAt: Type.Union([
    Type.String({
      description: 'ISO 8601 timestamp of the last fetch attempt, or null if never fetched.',
      examples: ['2025-01-15T12:00:00.000Z'],
    }),
    Type.Null(),
  ]),
  lastSuccessfulFetchAt: Type.Union([
    Type.String({
      description:
        'ISO 8601 timestamp of the last successful fetch, or null if the feed has never been fetched successfully.',
      examples: ['2025-01-15T12:00:00.000Z'],
    }),
    Type.Null(),
  ]),
})

export type Feed = Static<typeof FeedSchema>

export const BookmarkIdParamsSchema = BookmarkIdSchema
export const ListIdParamsSchema = ListIdSchema
export const TagIdParamsSchema = TagIdSchema
export const HighlightIdParamsSchema = HighlightIdSchema
export const AssetIdParamsSchema = AssetIdSchema
export const BackupIdParamsSchema = BackupIdSchema
export const FeedIdParamsSchema = FeedIdSchema

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
