import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BookmarkIdSchema, AssetIdSchema, CursorSchema } from '../components'

export const bookmarksHandler = new Hono()
  .get(
    '/bookmarks',
    sValidator(
      'query',
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by archived status.'),
        'favourited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by favourited status.'),
        'sortOrder?': type("'asc' | 'desc'").describe(
          "Sort order by creation date. Defaults to 'desc'.",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/search',
    sValidator(
      'query',
      type({
        q: type('string').describe('The search query string.'),
        'searchMode?': type("'fts' | 'semantic' | 'hybrid'").describe(
          "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
        ),
        'sortOrder?': type("'asc' | 'desc' | 'relevance'").describe(
          "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/check-url',
    sValidator(
      'query',
      type({ url: type('string').describe('The URL to check against existing bookmarks.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'query',
      type({
        'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bookmarks/:bookmarkId',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/content',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'query',
      type({
        'format?': type("'markdown' | 'text'").describe(
          "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
        ),
        'maxChars?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50000')
          .describe(
            'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
          ),
        'cursor?': type('string').describe(
          'Opaque continuation cursor returned as `nextCursor` by a previous response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/summarize',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/tags',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      type({
        tags: type(
          type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/tags',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      type({
        tags: type(
          type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/lists',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/highlights',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/assets',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      type({
        id: type('string').describe('The ID of the previously uploaded asset.'),
        assetType: type(
          "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
        ).describe('The type classification for this asset.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookmarks/:bookmarkId/assets/:assetId',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    sValidator(
      'json',
      type({
        assetId: type('string').describe('The ID of the new asset to use as a replacement.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/assets/:assetId',
    sValidator('param', type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
