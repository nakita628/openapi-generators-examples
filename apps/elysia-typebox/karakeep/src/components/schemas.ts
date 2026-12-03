import { t } from 'elysia'

export const BookmarkIdSchema = t.String({
  example: 'ieidlxygmwj87oxz5hxttoc8',
  description: 'The unique identifier of the bookmark.',
})

export const ListIdSchema = t.String({
  example: 'ieidlxygmwj87oxz5hxttoc8',
  description: 'The unique identifier of the list.',
})

export const TagIdSchema = t.String({
  example: 'ieidlxygmwj87oxz5hxttoc8',
  description: 'The unique identifier of the tag.',
})

export const HighlightIdSchema = t.String({
  example: 'ieidlxygmwj87oxz5hxttoc8',
  description: 'The unique identifier of the highlight.',
})

export const AssetIdSchema = t.String({
  example: 'ieidlxygmwj87oxz5hxttoc8',
  description: 'The unique identifier of the asset.',
})

export const BackupIdSchema = t.String({
  example: 'ieidlxygmwj87oxz5hxttoc8',
  description: 'The unique identifier of the backup.',
})

export const FeedIdSchema = t.String({
  example: 'ieidlxygmwj87oxz5hxttoc8',
  description: 'The unique identifier of the feed.',
})

export const BookmarkSchema = t.Object({
  id: t.String(),
  firstCreatedAt: t.Optional(t.Date()),
  createdAt: t.Date(),
  modifiedAt: t.Union([t.Date(), t.Null()]),
  title: t.Optional(t.Union([t.String(), t.Null()])),
  archived: t.Boolean(),
  favourited: t.Boolean(),
  taggingStatus: t.Union([
    t.Union([t.Literal('success'), t.Literal('failure'), t.Literal('pending'), t.Null()]),
    t.Null(),
  ]),
  summarizationStatus: t.Union([
    t.Union([t.Literal('success'), t.Literal('failure'), t.Literal('pending'), t.Null()]),
    t.Null(),
  ]),
  embeddingStatus: t.Union([
    t.Union([t.Literal('success'), t.Literal('failure'), t.Literal('pending'), t.Null()]),
    t.Null(),
  ]),
  note: t.Optional(t.Union([t.String(), t.Null()])),
  summary: t.Optional(t.Union([t.String(), t.Null()])),
  source: t.Optional(
    t.Union([
      t.Union([
        t.Literal('api'),
        t.Literal('web'),
        t.Literal('cli'),
        t.Literal('mobile'),
        t.Literal('extension'),
        t.Literal('singlefile'),
        t.Literal('rss'),
        t.Literal('import'),
        t.Null(),
      ]),
      t.Null(),
    ]),
  ),
  userId: t.String(),
  tags: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      attachedBy: t.UnionEnum(['ai', 'human'], { default: undefined }),
    }),
  ),
  content: t.Union([
    t.Object({
      type: t.Literal('link'),
      url: t.String(),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
      imageAssetId: t.Optional(t.Union([t.String(), t.Null()])),
      screenshotAssetId: t.Optional(t.Union([t.String(), t.Null()])),
      pdfAssetId: t.Optional(t.Union([t.String(), t.Null()])),
      fullPageArchiveAssetId: t.Optional(t.Union([t.String(), t.Null()])),
      precrawledArchiveAssetId: t.Optional(t.Union([t.String(), t.Null()])),
      videoAssetId: t.Optional(t.Union([t.String(), t.Null()])),
      favicon: t.Optional(t.Union([t.String(), t.Null()])),
      htmlContent: t.Optional(t.Union([t.String(), t.Null()])),
      contentAssetId: t.Optional(t.Union([t.String(), t.Null()])),
      readerViewStatus: t.Optional(
        t.Union([
          t.Union([
            t.Literal('readable'),
            t.Literal('not_readable'),
            t.Literal('uncertain'),
            t.Literal('unavailable'),
            t.Null(),
          ]),
          t.Null(),
        ]),
      ),
      readerViewScore: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 100 }), t.Null()])),
      preferredPreview: t.Optional(
        t.Union([
          t.Union([
            t.Literal('reader_view'),
            t.Literal('screenshot'),
            t.Literal('overview'),
            t.Null(),
          ]),
          t.Null(),
        ]),
      ),
      crawledAt: t.Optional(t.Union([t.Date(), t.Null()])),
      crawlStatus: t.Optional(
        t.Union([
          t.Union([t.Literal('success'), t.Literal('failure'), t.Literal('pending'), t.Null()]),
          t.Null(),
        ]),
      ),
      author: t.Optional(t.Union([t.String(), t.Null()])),
      publisher: t.Optional(t.Union([t.String(), t.Null()])),
      datePublished: t.Optional(t.Union([t.Date(), t.Null()])),
      dateModified: t.Optional(t.Union([t.Date(), t.Null()])),
    }),
    t.Object({
      type: t.Literal('text'),
      text: t.String(),
      sourceUrl: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    t.Object({
      type: t.Literal('asset'),
      assetType: t.UnionEnum(['image', 'pdf'], { default: undefined }),
      assetId: t.String(),
      fileName: t.Optional(t.Union([t.String(), t.Null()])),
      sourceUrl: t.Optional(t.Union([t.String(), t.Null()])),
      size: t.Optional(t.Union([t.Number(), t.Null()])),
      content: t.Optional(t.Union([t.String(), t.Null()])),
    }),
    t.Object({ type: t.Literal('unknown') }),
  ]),
  assets: t.Array(
    t.Object({
      id: t.String(),
      assetType: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      fileName: t.Optional(t.Union([t.String(), t.Null()])),
      size: t.Optional(t.Union([t.Number(), t.Null()])),
    }),
  ),
})

export const PaginatedBookmarksSchema = t.Object({
  bookmarks: t.Array(BookmarkSchema),
  nextCursor: t.Union([
    t.String({ description: 'Cursor for the next page, or null if no more results.' }),
    t.Null(),
  ]),
})

export const CursorSchema = t.String({
  description: 'Cursor from a previous response to fetch the next page.',
})

export const ErrorSchema = t.Object({
  code: t.String({ description: 'A machine-readable error code.' }),
  message: t.String({ description: 'A human-readable error message.' }),
})

export const BookmarkReadableContentSchema = t.Object({
  bookmarkId: t.String(),
  bookmarkType: t.UnionEnum(['link', 'text', 'asset'], { default: undefined }),
  format: t.UnionEnum(['markdown', 'text'], { default: undefined }),
  content: t.String(),
  contentVersion: t.String({
    description: 'A hash identifying the rendered content version used by this cursor.',
  }),
  range: t.Object({
    start: t.Integer({
      maximum: 9007199254740991,
      description: 'Zero-based start offset in Unicode characters, inclusive.',
    }),
    end: t.Integer({
      maximum: 9007199254740991,
      description: 'Zero-based end offset in Unicode characters, exclusive.',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of Unicode characters in the rendered content.',
    }),
  }),
  nextCursor: t.Union([
    t.String({
      description: 'Cursor for the next chunk, or null when all content has been returned.',
    }),
    t.Null(),
  ]),
  truncated: t.Boolean({ description: 'Whether more readable content remains after this chunk.' }),
})

export const ListSchema = t.Object({
  id: t.String(),
  name: t.String(),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  icon: t.String(),
  parentId: t.Union([t.String(), t.Null()]),
  type: t.Optional(t.UnionEnum(['manual', 'smart'], { default: 'manual' })),
  query: t.Optional(t.Union([t.String(), t.Null()])),
  public: t.Boolean(),
  hasCollaborators: t.Boolean(),
  userRole: t.UnionEnum(['owner', 'editor', 'viewer', 'public'], { default: undefined }),
})

export const HighlightSchema = t.Object({
  bookmarkId: t.String(),
  startOffset: t.Number(),
  endOffset: t.Number(),
  color: t.Optional(t.UnionEnum(['yellow', 'red', 'green', 'blue'], { default: 'yellow' })),
  text: t.Union([t.String(), t.Null()]),
  prefix: t.Union([t.String(), t.Null()]),
  suffix: t.Union([t.String(), t.Null()]),
  note: t.Union([t.String(), t.Null()]),
  id: t.String(),
  userId: t.String(),
  createdAt: t.Date(),
})

export const TagSchema = t.Object({
  id: t.String(),
  name: t.String(),
  numBookmarks: t.Number(),
  numBookmarksByAttachedType: t.Object({
    ai: t.Optional(t.Number()),
    human: t.Optional(t.Number()),
  }),
})

export const HighlightWithBookmarkSchema = t.Object({
  bookmarkId: t.String(),
  startOffset: t.Number(),
  endOffset: t.Number(),
  color: t.Optional(t.UnionEnum(['yellow', 'red', 'green', 'blue'], { default: 'yellow' })),
  text: t.Union([t.String(), t.Null()]),
  prefix: t.Union([t.String(), t.Null()]),
  suffix: t.Union([t.String(), t.Null()]),
  note: t.Union([t.String(), t.Null()]),
  id: t.String(),
  userId: t.String(),
  createdAt: t.Date(),
  bookmark: t.Object({
    title: t.Union([t.String(), t.Null()]),
    url: t.Union([t.String(), t.Null()]),
  }),
})

export const PaginatedHighlightsSchema = t.Object({
  highlights: t.Array(HighlightWithBookmarkSchema),
  nextCursor: t.Union([
    t.String({ description: 'Cursor for the next page, or null if no more results.' }),
    t.Null(),
  ]),
})

export const UploadedAssetSchema = t.Object({
  assetId: t.String({ description: 'The unique identifier assigned to the uploaded asset.' }),
  contentType: t.String({ description: 'The MIME type of the uploaded file.' }),
  size: t.Number({ description: 'The size of the uploaded file in bytes.' }),
  fileName: t.String({ description: 'The original file name of the uploaded file.' }),
})

export const SignedAssetUrlSchema = t.Object({
  assetId: t.String({ description: 'The unique identifier of the asset.' }),
  signedUrl: t.String({
    format: 'uri',
    description: 'The temporary URL for downloading the asset.',
  }),
  expiresAt: t.Date({ description: 'When the signed URL expires, in ISO 8601 format.' }),
})

export const FeedSchema = t.Object({
  id: t.String(),
  name: t.String({ minLength: 1, maxLength: 100 }),
  url: t.String({ format: 'uri' }),
  enabled: t.Boolean(),
  importTags: t.Boolean(),
  lastFetchedStatus: t.Union([
    t.Union([t.Literal('success'), t.Literal('failure'), t.Literal('pending'), t.Null()]),
    t.Null(),
  ]),
  lastFetchedAt: t.Union([
    t.String({
      example: '2025-01-15T12:00:00.000Z',
      description: 'ISO 8601 timestamp of the last fetch attempt, or null if never fetched.',
    }),
    t.Null(),
  ]),
  lastSuccessfulFetchAt: t.Union([
    t.String({
      example: '2025-01-15T12:00:00.000Z',
      description:
        'ISO 8601 timestamp of the last successful fetch, or null if the feed has never been fetched successfully.',
    }),
    t.Null(),
  ]),
})
