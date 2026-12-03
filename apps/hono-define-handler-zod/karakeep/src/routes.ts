import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BookmarkIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the bookmark.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })

export type BookmarkId = z.infer<typeof BookmarkIdSchema>

export const ListIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the list.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })

export type ListId = z.infer<typeof ListIdSchema>

export const TagIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the tag.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })

export type TagId = z.infer<typeof TagIdSchema>

export const HighlightIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the highlight.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })

export type HighlightId = z.infer<typeof HighlightIdSchema>

export const AssetIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the asset.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })

export type AssetId = z.infer<typeof AssetIdSchema>

export const BackupIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the backup.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })

export type BackupId = z.infer<typeof BackupIdSchema>

export const FeedIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the feed.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })

export type FeedId = z.infer<typeof FeedIdSchema>

export const BookmarkSchema = z.object({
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
    .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
    .nullable()
    .exactOptional(),
  userId: z.string(),
  tags: z.array(
    z.object({ id: z.string(), name: z.string(), attachedBy: z.enum(['ai', 'human']) }),
  ),
  content: z.xor([
    z.object({
      type: z.literal('link'),
      url: z.string(),
      title: z.string().nullable().exactOptional(),
      description: z.string().nullable().exactOptional(),
      imageUrl: z.string().nullable().exactOptional(),
      imageAssetId: z.string().nullable().exactOptional(),
      screenshotAssetId: z.string().nullable().exactOptional(),
      pdfAssetId: z.string().nullable().exactOptional(),
      fullPageArchiveAssetId: z.string().nullable().exactOptional(),
      precrawledArchiveAssetId: z.string().nullable().exactOptional(),
      videoAssetId: z.string().nullable().exactOptional(),
      favicon: z.string().nullable().exactOptional(),
      htmlContent: z.string().nullable().exactOptional(),
      contentAssetId: z.string().nullable().exactOptional(),
      readerViewStatus: z
        .enum(['readable', 'not_readable', 'uncertain', 'unavailable'])
        .nullable()
        .exactOptional(),
      readerViewScore: z.int().min(0).max(100).nullable().exactOptional(),
      preferredPreview: z
        .enum(['reader_view', 'screenshot', 'overview'])
        .nullable()
        .exactOptional(),
      crawledAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      crawlStatus: z.enum(['success', 'failure', 'pending']).nullable().exactOptional(),
      author: z.string().nullable().exactOptional(),
      publisher: z.string().nullable().exactOptional(),
      datePublished: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      dateModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    }),
    z.object({
      type: z.literal('text'),
      text: z.string(),
      sourceUrl: z.string().nullable().exactOptional(),
    }),
    z.object({
      type: z.literal('asset'),
      assetType: z.enum(['image', 'pdf']),
      assetId: z.string(),
      fileName: z.string().nullable().exactOptional(),
      sourceUrl: z.string().nullable().exactOptional(),
      size: z.number().nullable().exactOptional(),
      content: z.string().nullable().exactOptional(),
    }),
    z.object({ type: z.literal('unknown') }),
  ]),
  assets: z.array(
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
})

export type Bookmark = z.infer<typeof BookmarkSchema>

export const PaginatedBookmarksSchema = z.object({
  bookmarks: z.array(BookmarkSchema),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'Cursor for the next page, or null if no more results.' }),
})

export type PaginatedBookmarks = z.infer<typeof PaginatedBookmarksSchema>

export const CursorSchema = z
  .string()
  .meta({ description: 'Cursor from a previous response to fetch the next page.' })

export type Cursor = z.infer<typeof CursorSchema>

export const ErrorSchema = z.object({
  code: z.string().meta({ description: 'A machine-readable error code.' }),
  message: z.string().meta({ description: 'A human-readable error message.' }),
})

export type Error = z.infer<typeof ErrorSchema>

export const BookmarkReadableContentSchema = z.object({
  bookmarkId: z.string(),
  bookmarkType: z.enum(['link', 'text', 'asset']),
  format: z.enum(['markdown', 'text']),
  content: z.string(),
  contentVersion: z
    .string()
    .meta({ description: 'A hash identifying the rendered content version used by this cursor.' }),
  range: z.object({
    start: z
      .int()
      .meta({ description: 'Zero-based start offset in Unicode characters, inclusive.' }),
    end: z.int().meta({ description: 'Zero-based end offset in Unicode characters, exclusive.' }),
    total: z
      .int()
      .meta({ description: 'Total number of Unicode characters in the rendered content.' }),
  }),
  nextCursor: z
    .string()
    .nullable()
    .meta({
      description: 'Cursor for the next chunk, or null when all content has been returned.',
    }),
  truncated: z
    .boolean()
    .meta({ description: 'Whether more readable content remains after this chunk.' }),
})

export type BookmarkReadableContent = z.infer<typeof BookmarkReadableContentSchema>

export const ListSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable().exactOptional(),
  icon: z.string(),
  parentId: z.string().nullable(),
  type: z.enum(['manual', 'smart']).default('manual').exactOptional(),
  query: z.string().nullable().exactOptional(),
  public: z.boolean(),
  hasCollaborators: z.boolean(),
  userRole: z.enum(['owner', 'editor', 'viewer', 'public']),
})

export type List = z.infer<typeof ListSchema>

export const HighlightSchema = z.object({
  bookmarkId: z.string(),
  startOffset: z.number(),
  endOffset: z.number(),
  color: z.enum(['yellow', 'red', 'green', 'blue']).default('yellow').exactOptional(),
  text: z.string().nullable(),
  prefix: z.string().nullable(),
  suffix: z.string().nullable(),
  note: z.string().nullable(),
  id: z.string(),
  userId: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
})

export type Highlight = z.infer<typeof HighlightSchema>

export const TagSchema = z.object({
  id: z.string(),
  name: z.string(),
  numBookmarks: z.number(),
  numBookmarksByAttachedType: z.object({
    ai: z.number().exactOptional(),
    human: z.number().exactOptional(),
  }),
})

export type Tag = z.infer<typeof TagSchema>

export const HighlightWithBookmarkSchema = z.object({
  bookmarkId: z.string(),
  startOffset: z.number(),
  endOffset: z.number(),
  color: z.enum(['yellow', 'red', 'green', 'blue']).default('yellow').exactOptional(),
  text: z.string().nullable(),
  prefix: z.string().nullable(),
  suffix: z.string().nullable(),
  note: z.string().nullable(),
  id: z.string(),
  userId: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  bookmark: z.object({ title: z.string().nullable(), url: z.string().nullable() }),
})

export type HighlightWithBookmark = z.infer<typeof HighlightWithBookmarkSchema>

export const PaginatedHighlightsSchema = z.object({
  highlights: z.array(HighlightWithBookmarkSchema),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'Cursor for the next page, or null if no more results.' }),
})

export type PaginatedHighlights = z.infer<typeof PaginatedHighlightsSchema>

export const UploadedAssetSchema = z.object({
  assetId: z
    .string()
    .meta({ description: 'The unique identifier assigned to the uploaded asset.' }),
  contentType: z.string().meta({ description: 'The MIME type of the uploaded file.' }),
  size: z.number().meta({ description: 'The size of the uploaded file in bytes.' }),
  fileName: z.string().meta({ description: 'The original file name of the uploaded file.' }),
})

export type UploadedAsset = z.infer<typeof UploadedAssetSchema>

export const SignedAssetUrlSchema = z.object({
  assetId: z.string().meta({ description: 'The unique identifier of the asset.' }),
  signedUrl: z.url().meta({ description: 'The temporary URL for downloading the asset.' }),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the signed URL expires, in ISO 8601 format.' }),
})

export type SignedAssetUrl = z.infer<typeof SignedAssetUrlSchema>

export const FeedSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  url: z.url(),
  enabled: z.boolean(),
  importTags: z.boolean(),
  lastFetchedStatus: z.enum(['success', 'failure', 'pending']).nullable(),
  lastFetchedAt: z
    .string()
    .nullable()
    .meta({
      description: 'ISO 8601 timestamp of the last fetch attempt, or null if never fetched.',
      examples: ['2025-01-15T12:00:00.000Z'],
    }),
  lastSuccessfulFetchAt: z
    .string()
    .nullable()
    .meta({
      description:
        'ISO 8601 timestamp of the last successful fetch, or null if the feed has never been fetched successfully.',
      examples: ['2025-01-15T12:00:00.000Z'],
    }),
})

export type Feed = z.infer<typeof FeedSchema>

export const BookmarkIdParamsSchema = BookmarkIdSchema
export const ListIdParamsSchema = ListIdSchema
export const TagIdParamsSchema = TagIdSchema
export const HighlightIdParamsSchema = HighlightIdSchema
export const AssetIdParamsSchema = AssetIdSchema
export const BackupIdParamsSchema = BackupIdSchema
export const FeedIdParamsSchema = FeedIdSchema

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const getBookmarksHandler = defineHandler({
  query: z.object({
    archived: z.stringbool().meta({ description: 'Filter by archived status.' }).exactOptional(),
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
  response: PaginatedBookmarksSchema,
})

export const postBookmarksHandler = defineHandler({
  json: z.intersection(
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
  response: BookmarkSchema,
})

export const getBookmarksSearchHandler = defineHandler({
  query: z.object({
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
  response: PaginatedBookmarksSchema,
})

export const getBookmarksCheckUrlHandler = defineHandler({
  query: z.object({
    url: z.string().meta({ description: 'The URL to check against existing bookmarks.' }),
  }),
  response: z.object({
    bookmarkId: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the existing bookmark, or null if the URL is not bookmarked.',
      }),
  }),
})

export const getBookmarksBookmarkIdHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  query: z.object({
    includeContent: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
      })
      .exactOptional(),
  }),
  response: BookmarkSchema,
})

export const deleteBookmarksBookmarkIdHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
})

export const patchBookmarksBookmarkIdHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  json: z.object({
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
  response: z.object({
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
      .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
      .nullable()
      .exactOptional(),
    userId: z.string(),
  }),
})

export const getBookmarksBookmarkIdContentHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  query: z.object({
    format: z
      .enum(['markdown', 'text'])
      .meta({
        description:
          "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
      })
      .exactOptional(),
    maxChars: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        description: 'Opaque continuation cursor returned as `nextCursor` by a previous response.',
      })
      .exactOptional(),
  }),
  response: BookmarkReadableContentSchema,
})

export const postBookmarksBookmarkIdSummarizeHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  response: z.object({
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
      .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
      .nullable()
      .exactOptional(),
    userId: z.string(),
  }),
})

export const postBookmarksBookmarkIdTagsHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  json: z.object({
    tags: z.array(
      z.object({
        tagId: z.string().exactOptional(),
        tagName: z.string().exactOptional(),
        attachedBy: z.enum(['ai', 'human']).default('human').exactOptional(),
      }),
    ),
  }),
  response: z.object({ attached: z.array(TagIdSchema) }),
})

export const deleteBookmarksBookmarkIdTagsHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  json: z.object({
    tags: z.array(
      z.object({
        tagId: z.string().exactOptional(),
        tagName: z.string().exactOptional(),
        attachedBy: z.enum(['ai', 'human']).default('human').exactOptional(),
      }),
    ),
  }),
  response: z.object({ detached: z.array(TagIdSchema) }),
})

export const getBookmarksBookmarkIdListsHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  response: z.object({ lists: z.array(ListSchema) }),
})

export const getBookmarksBookmarkIdHighlightsHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  response: z.object({ highlights: z.array(HighlightSchema) }),
})

export const postBookmarksBookmarkIdAssetsHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema }),
  json: z.object({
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
  response: z.object({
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
})

export const putBookmarksBookmarkIdAssetsAssetIdHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
  json: z.object({
    assetId: z.string().meta({ description: 'The ID of the new asset to use as a replacement.' }),
  }),
})

export const deleteBookmarksBookmarkIdAssetsAssetIdHandler = defineHandler({
  param: z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
})

export const getListsHandler = defineHandler({ response: z.object({ lists: z.array(ListSchema) }) })

export const postListsHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(100),
    description: z.string().min(0).max(500).exactOptional(),
    icon: z.string(),
    type: z.enum(['manual', 'smart']).default('manual').exactOptional(),
    query: z.string().min(1).exactOptional(),
    parentId: z.string().nullable().exactOptional(),
  }),
  response: ListSchema,
})

export const getListsListIdHandler = defineHandler({
  param: z.object({ listId: ListIdSchema }),
  response: ListSchema,
})

export const deleteListsListIdHandler = defineHandler({ param: z.object({ listId: ListIdSchema }) })

export const patchListsListIdHandler = defineHandler({
  param: z.object({ listId: ListIdSchema }),
  json: z.object({
    name: z.string().min(1).max(100).exactOptional(),
    description: z.string().min(0).max(500).nullable().exactOptional(),
    icon: z.string().exactOptional(),
    parentId: z.string().nullable().exactOptional(),
    query: z.string().min(1).exactOptional(),
    public: z.boolean().exactOptional(),
  }),
  response: ListSchema,
})

export const getListsListIdBookmarksHandler = defineHandler({
  param: z.object({ listId: ListIdSchema }),
  query: z.object({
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
  response: PaginatedBookmarksSchema,
})

export const putListsListIdBookmarksBookmarkIdHandler = defineHandler({
  param: z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }),
})

export const deleteListsListIdBookmarksBookmarkIdHandler = defineHandler({
  param: z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }),
})

export const getTagsHandler = defineHandler({
  query: z.object({
    nameContains: z.string().exactOptional(),
    sort: z.enum(['name', 'usage', 'relevance']).default('usage').exactOptional(),
    attachedBy: z.enum(['ai', 'human', 'none']).exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({
    tags: z.array(TagSchema),
    nextCursor: z
      .string()
      .nullable()
      .meta({ description: 'Cursor for the next page, or null if no more results.' }),
  }),
})

export const postTagsHandler = defineHandler({
  json: z.object({ name: z.string() }),
  response: z.object({ id: z.string(), name: z.string() }),
})

export const getTagsTagIdHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
  response: TagSchema,
})

export const deleteTagsTagIdHandler = defineHandler({ param: z.object({ tagId: TagIdSchema }) })

export const patchTagsTagIdHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
  json: z.object({ name: z.string().exactOptional() }),
  response: z.object({ id: z.string(), name: z.string() }),
})

export const getTagsTagIdBookmarksHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
  query: z.object({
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
  response: PaginatedBookmarksSchema,
})

export const getHighlightsHandler = defineHandler({
  query: z.object({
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
  }),
  response: PaginatedHighlightsSchema,
})

export const postHighlightsHandler = defineHandler({
  json: z.object({
    bookmarkId: z.string(),
    startOffset: z.number(),
    endOffset: z.number(),
    color: z.enum(['yellow', 'red', 'green', 'blue']).default('yellow').exactOptional(),
    text: z.string().nullable(),
    prefix: z.string().nullable().exactOptional(),
    suffix: z.string().nullable().exactOptional(),
    note: z.string().nullable(),
  }),
  response: HighlightSchema,
})

export const getHighlightsHighlightIdHandler = defineHandler({
  param: z.object({ highlightId: HighlightIdSchema }),
  response: HighlightSchema,
})

export const deleteHighlightsHighlightIdHandler = defineHandler({
  param: z.object({ highlightId: HighlightIdSchema }),
  response: HighlightSchema,
})

export const patchHighlightsHighlightIdHandler = defineHandler({
  param: z.object({ highlightId: HighlightIdSchema }),
  json: z.object({
    color: z.enum(['yellow', 'red', 'green', 'blue']).exactOptional(),
    note: z.string().nullable().exactOptional(),
  }),
  response: HighlightSchema,
})

export const getUsersMeHandler = defineHandler({
  response: z.object({
    id: z.string(),
    name: z.string().nullable().exactOptional(),
    email: z.string().nullable().exactOptional(),
    image: z.string().nullable().exactOptional(),
    localUser: z.boolean(),
  }),
})

export const getUsersMeStatsHandler = defineHandler({
  response: z.object({
    numBookmarks: z.number(),
    numFavorites: z.number(),
    numArchived: z.number(),
    numTags: z.number(),
    numLists: z.number(),
    numHighlights: z.number(),
    bookmarksByType: z.object({ link: z.number(), text: z.number(), asset: z.number() }),
    topDomains: z.array(z.object({ domain: z.string(), count: z.number() })).max(10),
    totalAssetSize: z.number(),
    assetsByType: z.array(z.object({ type: z.string(), count: z.number(), totalSize: z.number() })),
    bookmarkingActivity: z.object({
      thisWeek: z.number(),
      thisMonth: z.number(),
      thisYear: z.number(),
      byHour: z.array(z.object({ hour: z.number(), count: z.number() })),
      byDayOfWeek: z.array(z.object({ day: z.number(), count: z.number() })),
    }),
    tagUsage: z.array(z.object({ name: z.string(), count: z.number() })).max(10),
    bookmarksBySource: z.array(
      z.object({
        source: z
          .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
          .nullable(),
        count: z.number(),
      }),
    ),
  }),
})

export const postAssetsHandler = defineHandler({
  form: z.object({ file: z.file().meta({ description: 'File to be uploaded' }) }),
  response: UploadedAssetSchema,
})

export const getAssetsAssetIdHandler = defineHandler({
  param: z.object({ assetId: AssetIdSchema }),
})

export const getAssetsAssetIdSignedUrlHandler = defineHandler({
  param: z.object({ assetId: AssetIdSchema }),
  response: SignedAssetUrlSchema,
})

export const putAdminUsersUserIdHandler = defineHandler({
  param: z.object({
    userId: z
      .string()
      .meta({ description: 'The ID of the user to update.', examples: ['user_123'] }),
  }),
  json: z
    .object({
      role: z.enum(['user', 'admin']).exactOptional(),
      bookmarkQuota: z.int().min(0).nullable().exactOptional(),
      storageQuota: z.int().min(0).nullable().exactOptional(),
      browserCrawlingEnabled: z.boolean().nullable().exactOptional(),
    })
    .meta({
      description: 'User update data',
      examples: [{ role: 'admin', bookmarkQuota: 1000, storageQuota: 5000000000 }],
    }),
  response: z.object({
    success: z.boolean().meta({ description: 'Whether the update was successful.' }),
  }),
})

export const postAdminJobsTriggerRecrawlHandler = defineHandler({
  json: z
    .object({
      crawlStatus: z
        .enum(['success', 'failure', 'pending', 'all'])
        .default('all')
        .meta({
          description:
            "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
        })
        .exactOptional(),
      runInference: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether to run AI inference after crawling.' })
        .exactOptional(),
      modifiedWithinSeconds: z
        .int()
        .positive()
        .meta({
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        })
        .exactOptional(),
    })
    .meta({
      examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
    }),
  response: z.object({
    success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
  }),
})

export const postAdminJobsTriggerReindexHandler = defineHandler({
  json: z
    .object({
      modifiedWithinSeconds: z
        .int()
        .positive()
        .meta({
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ modifiedWithinSeconds: 3600 }] }),
  response: z.object({
    success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
  }),
})

export const postAdminJobsTriggerInferenceHandler = defineHandler({
  json: z
    .object({
      type: z
        .enum(['tag', 'summarize'])
        .meta({
          description:
            "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
        }),
      status: z
        .enum(['success', 'failure', 'pending', 'all'])
        .default('all')
        .meta({
          description:
            "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
        })
        .exactOptional(),
      modifiedWithinSeconds: z
        .int()
        .positive()
        .meta({
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        })
        .exactOptional(),
    })
    .meta({ examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] }),
  response: z.object({
    success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
  }),
})

export const getBackupsHandler = defineHandler({
  response: z.object({
    backups: z.array(
      z.object({
        id: z.string(),
        userId: z.string(),
        assetId: z.string().nullable(),
        createdAt: z.iso.datetime({ offset: true }),
        size: z.number(),
        bookmarkCount: z.number(),
        status: z.enum(['pending', 'success', 'failure']),
        errorMessage: z.string().nullable().exactOptional(),
      }),
    ),
  }),
})

export const postBackupsHandler = defineHandler({
  response: z.object({
    id: z.string(),
    userId: z.string(),
    assetId: z.string().nullable(),
    createdAt: z.iso.datetime({ offset: true }),
    size: z.number(),
    bookmarkCount: z.number(),
    status: z.enum(['pending', 'success', 'failure']),
    errorMessage: z.string().nullable().exactOptional(),
  }),
})

export const getBackupsBackupIdHandler = defineHandler({
  param: z.object({ backupId: BackupIdSchema }),
  response: z.object({
    id: z.string(),
    userId: z.string(),
    assetId: z.string().nullable(),
    createdAt: z.iso.datetime({ offset: true }),
    size: z.number(),
    bookmarkCount: z.number(),
    status: z.enum(['pending', 'success', 'failure']),
    errorMessage: z.string().nullable().exactOptional(),
  }),
})

export const deleteBackupsBackupIdHandler = defineHandler({
  param: z.object({ backupId: BackupIdSchema }),
})

export const getBackupsBackupIdDownloadHandler = defineHandler({
  param: z.object({ backupId: BackupIdSchema }),
})

export const getFeedsHandler = defineHandler({ response: z.object({ feeds: z.array(FeedSchema) }) })

export const postFeedsHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(100),
    url: z.url().max(2000),
    enabled: z.boolean(),
    importTags: z.boolean().default(false).exactOptional(),
  }),
  response: FeedSchema,
})

export const getFeedsFeedIdHandler = defineHandler({
  param: z.object({ feedId: FeedIdSchema }),
  response: FeedSchema,
})

export const deleteFeedsFeedIdHandler = defineHandler({ param: z.object({ feedId: FeedIdSchema }) })

export const patchFeedsFeedIdHandler = defineHandler({
  param: z.object({ feedId: FeedIdSchema }),
  json: z.object({
    name: z.string().min(1).max(100).exactOptional(),
    url: z.url().max(2000).exactOptional(),
    enabled: z.boolean().exactOptional(),
    importTags: z.boolean().exactOptional(),
  }),
  response: FeedSchema,
})

export const postFeedsFeedIdFetchHandler = defineHandler({
  param: z.object({ feedId: FeedIdSchema }),
})
