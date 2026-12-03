import { t, type UnwrapSchema } from 'elysia'
import { HighlightSchema, ListSchema, TagIdSchema } from '../../components/schemas'

export const BookmarksModel = {
  listBookmarksQuery: t.Object({
    archived: t.Optional(t.Boolean({ description: 'Filter by archived status.' })),
    favourited: t.Optional(t.Boolean({ description: 'Filter by favourited status.' })),
    sortOrder: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: "Sort order by creation date. Defaults to 'desc'.",
        default: 'desc',
      }),
    ),
    limit: t.Optional(t.Number({ description: 'Maximum number of items to return per page.' })),
    cursor: t.Optional(
      t.String({ description: 'Cursor from a previous response to fetch the next page.' }),
    ),
    includeContent: t.Optional(
      t.Boolean({
        description:
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        default: false,
      }),
    ),
  }),
  createBookmarkBody: t.Intersect([
    t.Object({
      title: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()])),
      archived: t.Optional(t.Boolean()),
      favourited: t.Optional(t.Boolean()),
      note: t.Optional(t.String()),
      summary: t.Optional(t.String()),
      createdAt: t.Optional(t.Date()),
      crawlPriority: t.Optional(t.UnionEnum(['low', 'normal'], { default: undefined })),
      importSessionId: t.Optional(t.String()),
      source: t.Optional(
        t.UnionEnum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'], {
          default: undefined,
        }),
      ),
    }),
    t.Union([
      t.Object({
        type: t.Literal('link'),
        url: t.String({ format: 'uri' }),
        precrawledArchiveId: t.Optional(t.String()),
      }),
      t.Object({ type: t.Literal('text'), text: t.String(), sourceUrl: t.Optional(t.String()) }),
      t.Object({
        type: t.Literal('asset'),
        assetType: t.UnionEnum(['image', 'pdf'], { default: undefined }),
        assetId: t.String(),
        fileName: t.Optional(t.String()),
        sourceUrl: t.Optional(t.String()),
      }),
    ]),
  ]),
  searchBookmarksQuery: t.Object({
    q: t.String({ description: 'The search query string.' }),
    searchMode: t.Optional(
      t.UnionEnum(['fts', 'semantic', 'hybrid'], {
        description:
          "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
        default: 'fts',
      }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['asc', 'desc', 'relevance'], {
        description:
          "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
        default: 'relevance',
      }),
    ),
    limit: t.Optional(t.Number({ description: 'Maximum number of items to return per page.' })),
    cursor: t.Optional(
      t.String({ description: 'Cursor from a previous response to fetch the next page.' }),
    ),
    includeContent: t.Optional(
      t.Boolean({
        description:
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        default: false,
      }),
    ),
  }),
  checkBookmarkUrlQuery: t.Object({
    url: t.String({ description: 'The URL to check against existing bookmarks.' }),
  }),
  checkBookmarkUrlResponse200: t.Object({
    bookmarkId: t.Union([
      t.String({
        description: 'The ID of the existing bookmark, or null if the URL is not bookmarked.',
      }),
      t.Null(),
    ]),
  }),
  getBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  getBookmarkQuery: t.Object({
    includeContent: t.Optional(
      t.Boolean({
        description:
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        default: false,
      }),
    ),
  }),
  deleteBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  updateBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  updateBookmarkBody: t.Object({
    archived: t.Optional(t.Boolean()),
    favourited: t.Optional(t.Boolean()),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    note: t.Optional(t.String()),
    title: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()])),
    createdAt: t.Optional(t.Date()),
    url: t.Optional(t.String({ format: 'uri' })),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    author: t.Optional(t.Union([t.String(), t.Null()])),
    publisher: t.Optional(t.Union([t.String(), t.Null()])),
    datePublished: t.Optional(t.Union([t.Date(), t.Null()])),
    dateModified: t.Optional(t.Union([t.Date(), t.Null()])),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    assetContent: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  updateBookmarkResponse200: t.Object({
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
  }),
  getBookmarkReadableContentParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  getBookmarkReadableContentQuery: t.Object({
    format: t.Optional(
      t.UnionEnum(['markdown', 'text'], {
        description:
          "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
        default: undefined,
      }),
    ),
    maxChars: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50000,
        description:
          'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
        default: 12000,
      }),
    ),
    cursor: t.Optional(
      t.String({
        description: 'Opaque continuation cursor returned as `nextCursor` by a previous response.',
      }),
    ),
  }),
  summarizeBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  summarizeBookmarkResponse200: t.Object({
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
  }),
  attachTagsToBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  attachTagsToBookmarkBody: t.Object({
    tags: t.Array(
      t.Object({
        tagId: t.Optional(t.String()),
        tagName: t.Optional(t.String()),
        attachedBy: t.Optional(t.UnionEnum(['ai', 'human'], { default: 'human' })),
      }),
    ),
  }),
  attachTagsToBookmarkResponse200: t.Object({ attached: t.Array(TagIdSchema) }),
  detachTagsFromBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  detachTagsFromBookmarkBody: t.Object({
    tags: t.Array(
      t.Object({
        tagId: t.Optional(t.String()),
        tagName: t.Optional(t.String()),
        attachedBy: t.Optional(t.UnionEnum(['ai', 'human'], { default: 'human' })),
      }),
    ),
  }),
  detachTagsFromBookmarkResponse200: t.Object({ detached: t.Array(TagIdSchema) }),
  getBookmarkListsParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  getBookmarkListsResponse200: t.Object({ lists: t.Array(ListSchema) }),
  getBookmarkHighlightsParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  getBookmarkHighlightsResponse200: t.Object({ highlights: t.Array(HighlightSchema) }),
  attachAssetToBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  attachAssetToBookmarkBody: t.Object({
    id: t.String({ description: 'The ID of the previously uploaded asset.' }),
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
      { description: 'The type classification for this asset.', default: undefined },
    ),
  }),
  attachAssetToBookmarkResponse201: t.Object({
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
  replaceAssetOnBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
    assetId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the asset.',
    }),
  }),
  replaceAssetOnBookmarkBody: t.Object({
    assetId: t.String({ description: 'The ID of the new asset to use as a replacement.' }),
  }),
  detachAssetFromBookmarkParams: t.Object({
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
    assetId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the asset.',
    }),
  }),
} as const

export type BookmarksModel = {
  [k in keyof typeof BookmarksModel]: UnwrapSchema<(typeof BookmarksModel)[k]>
}
