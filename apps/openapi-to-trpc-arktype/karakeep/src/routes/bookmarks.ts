import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssetIdSchema,
  BookmarkIdSchema,
  BookmarkReadableContentSchema,
  BookmarkSchema,
  CursorSchema,
  HighlightSchema,
  ListSchema,
  PaginatedBookmarksSchema,
  TagIdSchema,
} from '../components'

const t = initTRPC.create()

export const bookmarksRouter = t.router({
  getBookmarks: t.procedure
    .input(
      type({
        'archived?': type('boolean').describe('Filter by archived status.'),
        'favourited?': type('boolean').describe('Filter by favourited status.'),
        'sortOrder?': type("'asc' | 'desc'").describe(
          "Sort order by creation date. Defaults to 'desc'.",
        ),
        'limit?': type('number').describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type('boolean').describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarks: t.procedure
    .input(
      type(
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
      ),
    )
    .output(BookmarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksSearch: t.procedure
    .input(
      type({
        q: type('string').describe('The search query string.'),
        'searchMode?': type("'fts' | 'semantic' | 'hybrid'").describe(
          "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
        ),
        'sortOrder?': type("'asc' | 'desc' | 'relevance'").describe(
          "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
        ),
        'limit?': type('number').describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type('boolean').describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksCheckUrl: t.procedure
    .input(type({ url: type('string').describe('The URL to check against existing bookmarks.') }))
    .output(
      type({
        bookmarkId: type('string | null').describe(
          'The ID of the existing bookmark, or null if the URL is not bookmarked.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkId: t.procedure
    .input(
      type({
        bookmarkId: BookmarkIdSchema,
        'includeContent?': type('boolean').describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
      }),
    )
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkId: t.procedure
    .input(type({ bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBookmarksBookmarkId: t.procedure
    .input(
      type({
        bookmarkId: BookmarkIdSchema,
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdContent: t.procedure
    .input(
      type({
        bookmarkId: BookmarkIdSchema,
        'format?': type("'markdown' | 'text'").describe(
          "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
        ),
        'maxChars?': type('number.integer >= 1 & number.integer <= 50000').describe(
          'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
        ),
        'cursor?': type('string').describe(
          'Opaque continuation cursor returned as `nextCursor` by a previous response.',
        ),
      }),
    )
    .output(BookmarkReadableContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdSummarize: t.procedure
    .input(type({ bookmarkId: BookmarkIdSchema }))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdTags: t.procedure
    .input(
      type({
        bookmarkId: BookmarkIdSchema,
        tags: type(
          type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
        ).array(),
      }),
    )
    .output(type({ attached: type(TagIdSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkIdTags: t.procedure
    .input(
      type({
        bookmarkId: BookmarkIdSchema,
        tags: type(
          type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
        ).array(),
      }),
    )
    .output(type({ detached: type(TagIdSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdLists: t.procedure
    .input(type({ bookmarkId: BookmarkIdSchema }))
    .output(type({ lists: type(ListSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdHighlights: t.procedure
    .input(type({ bookmarkId: BookmarkIdSchema }))
    .output(type({ highlights: type(HighlightSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdAssets: t.procedure
    .input(
      type({
        bookmarkId: BookmarkIdSchema,
        id: type('string').describe('The ID of the previously uploaded asset.'),
        assetType: type(
          "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
        ).describe('The type classification for this asset.'),
      }),
    )
    .output(
      type({
        id: 'string',
        assetType:
          "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
        'fileName?': 'string | null',
        'size?': 'number | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookmarksBookmarkIdAssetsAssetId: t.procedure
    .input(type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkIdAssetsAssetId: t.procedure
    .input(type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
