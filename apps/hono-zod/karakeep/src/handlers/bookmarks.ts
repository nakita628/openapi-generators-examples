import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BookmarkIdSchema, AssetIdSchema, CursorSchema } from '../components'

export const bookmarksHandler = new Hono()
  .get(
    '/bookmarks',
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ description: 'Filter by archived status.' })
          .exactOptional(),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks',
    sValidator(
      'json',
      z.intersection(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/search',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/check-url',
    sValidator(
      'query',
      z.object({
        url: z.string().meta({ description: 'The URL to check against existing bookmarks.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'query',
      z.object({
        includeContent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bookmarks/:bookmarkId',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/content',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'query',
      z.object({
        format: z
          .enum(['markdown', 'text'])
          .meta({
            description:
              "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
          })
          .exactOptional(),
        maxChars: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            description:
              'Opaque continuation cursor returned as `nextCursor` by a previous response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/summarize',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/tags',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      z.object({
        tags: z.array(
          z.object({
            tagId: z.string().exactOptional(),
            tagName: z.string().exactOptional(),
            attachedBy: z.enum(['ai', 'human']).default('human').exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/tags',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      z.object({
        tags: z.array(
          z.object({
            tagId: z.string().exactOptional(),
            tagName: z.string().exactOptional(),
            attachedBy: z.enum(['ai', 'human']).default('human').exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/lists',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/highlights',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/assets',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookmarks/:bookmarkId/assets/:assetId',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    sValidator(
      'json',
      z.object({
        assetId: z
          .string()
          .meta({ description: 'The ID of the new asset to use as a replacement.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/assets/:assetId',
    sValidator('param', z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
