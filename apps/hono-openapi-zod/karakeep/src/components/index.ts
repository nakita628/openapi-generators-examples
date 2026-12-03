import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BookmarkIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the bookmark.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })
  .meta({ ref: 'BookmarkId' })

export type BookmarkId = z.infer<typeof BookmarkIdSchema>

export const ListIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the list.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })
  .meta({ ref: 'ListId' })

export type ListId = z.infer<typeof ListIdSchema>

export const TagIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the tag.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })
  .meta({ ref: 'TagId' })

export type TagId = z.infer<typeof TagIdSchema>

export const HighlightIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the highlight.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })
  .meta({ ref: 'HighlightId' })

export type HighlightId = z.infer<typeof HighlightIdSchema>

export const AssetIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the asset.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })
  .meta({ ref: 'AssetId' })

export type AssetId = z.infer<typeof AssetIdSchema>

export const BackupIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the backup.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })
  .meta({ ref: 'BackupId' })

export type BackupId = z.infer<typeof BackupIdSchema>

export const FeedIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier of the feed.',
    examples: ['ieidlxygmwj87oxz5hxttoc8'],
  })
  .meta({ ref: 'FeedId' })

export type FeedId = z.infer<typeof FeedIdSchema>

export const BookmarkSchema = z
  .object({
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
  .meta({ ref: 'Bookmark' })

export type Bookmark = z.infer<typeof BookmarkSchema>

export const PaginatedBookmarksSchema = z
  .object({
    bookmarks: z.array(BookmarkSchema),
    nextCursor: z
      .string()
      .nullable()
      .meta({ description: 'Cursor for the next page, or null if no more results.' }),
  })
  .meta({ ref: 'PaginatedBookmarks' })

export type PaginatedBookmarks = z.infer<typeof PaginatedBookmarksSchema>

export const CursorSchema = z
  .string()
  .meta({ description: 'Cursor from a previous response to fetch the next page.' })
  .meta({ ref: 'Cursor' })

export type Cursor = z.infer<typeof CursorSchema>

export const ErrorSchema = z
  .object({
    code: z.string().meta({ description: 'A machine-readable error code.' }),
    message: z.string().meta({ description: 'A human-readable error message.' }),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const BookmarkReadableContentSchema = z
  .object({
    bookmarkId: z.string(),
    bookmarkType: z.enum(['link', 'text', 'asset']),
    format: z.enum(['markdown', 'text']),
    content: z.string(),
    contentVersion: z
      .string()
      .meta({
        description: 'A hash identifying the rendered content version used by this cursor.',
      }),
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
  .meta({ ref: 'BookmarkReadableContent' })

export type BookmarkReadableContent = z.infer<typeof BookmarkReadableContentSchema>

export const ListSchema = z
  .object({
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
  .meta({ ref: 'List' })

export type List = z.infer<typeof ListSchema>

export const HighlightSchema = z
  .object({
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
  .meta({ ref: 'Highlight' })

export type Highlight = z.infer<typeof HighlightSchema>

export const TagSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    numBookmarks: z.number(),
    numBookmarksByAttachedType: z.object({
      ai: z.number().exactOptional(),
      human: z.number().exactOptional(),
    }),
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const HighlightWithBookmarkSchema = z
  .object({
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
  .meta({ ref: 'HighlightWithBookmark' })

export type HighlightWithBookmark = z.infer<typeof HighlightWithBookmarkSchema>

export const PaginatedHighlightsSchema = z
  .object({
    highlights: z.array(HighlightWithBookmarkSchema),
    nextCursor: z
      .string()
      .nullable()
      .meta({ description: 'Cursor for the next page, or null if no more results.' }),
  })
  .meta({ ref: 'PaginatedHighlights' })

export type PaginatedHighlights = z.infer<typeof PaginatedHighlightsSchema>

export const UploadedAssetSchema = z
  .object({
    assetId: z
      .string()
      .meta({ description: 'The unique identifier assigned to the uploaded asset.' }),
    contentType: z.string().meta({ description: 'The MIME type of the uploaded file.' }),
    size: z.number().meta({ description: 'The size of the uploaded file in bytes.' }),
    fileName: z.string().meta({ description: 'The original file name of the uploaded file.' }),
  })
  .meta({ ref: 'UploadedAsset' })

export type UploadedAsset = z.infer<typeof UploadedAssetSchema>

export const SignedAssetUrlSchema = z
  .object({
    assetId: z.string().meta({ description: 'The unique identifier of the asset.' }),
    signedUrl: z.url().meta({ description: 'The temporary URL for downloading the asset.' }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the signed URL expires, in ISO 8601 format.' }),
  })
  .meta({ ref: 'SignedAssetUrl' })

export type SignedAssetUrl = z.infer<typeof SignedAssetUrlSchema>

export const FeedSchema = z
  .object({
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
  .meta({ ref: 'Feed' })

export type Feed = z.infer<typeof FeedSchema>

export const BookmarkIdParamsSchema = resolver(BookmarkIdSchema)
export const ListIdParamsSchema = resolver(ListIdSchema)
export const TagIdParamsSchema = resolver(TagIdSchema)
export const HighlightIdParamsSchema = resolver(HighlightIdSchema)
export const AssetIdParamsSchema = resolver(AssetIdSchema)
export const BackupIdParamsSchema = resolver(BackupIdSchema)
export const FeedIdParamsSchema = resolver(FeedIdSchema)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
