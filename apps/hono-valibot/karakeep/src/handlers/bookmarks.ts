import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BookmarkIdSchema, AssetIdSchema, CursorSchema } from '../components'

export const bookmarksHandler = new Hono()
  .get(
    '/bookmarks',
    sValidator(
      'query',
      v.object({
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter by archived status.'),
          ),
        ),
        favourited: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter by favourited status.'),
          ),
        ),
        sortOrder: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description("Sort order by creation date. Defaults to 'desc'."),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of items to return per page.'),
          ),
        ),
        cursor: v.optional(CursorSchema),
        includeContent: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks',
    sValidator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            title: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
            archived: v.boolean(),
            favourited: v.boolean(),
            note: v.string(),
            summary: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            crawlPriority: v.picklist(['low', 'normal']),
            importSessionId: v.string(),
            source: v.picklist([
              'api',
              'web',
              'cli',
              'mobile',
              'extension',
              'singlefile',
              'rss',
              'import',
            ]),
          }),
        ),
        v.union([
          v.object({
            type: v.literal('link'),
            url: v.pipe(v.string(), v.url()),
            precrawledArchiveId: v.optional(v.string()),
          }),
          v.object({
            type: v.literal('text'),
            text: v.string(),
            sourceUrl: v.optional(v.string()),
          }),
          v.object({
            type: v.literal('asset'),
            assetType: v.picklist(['image', 'pdf']),
            assetId: v.string(),
            fileName: v.optional(v.string()),
            sourceUrl: v.optional(v.string()),
          }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/search',
    sValidator(
      'query',
      v.object({
        q: v.pipe(v.string(), v.description('The search query string.')),
        searchMode: v.pipe(
          v.optional(v.picklist(['fts', 'semantic', 'hybrid']), 'fts'),
          v.description(
            "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
          ),
        ),
        sortOrder: v.pipe(
          v.optional(v.picklist(['asc', 'desc', 'relevance']), 'relevance'),
          v.description(
            "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of items to return per page.'),
          ),
        ),
        cursor: v.optional(CursorSchema),
        includeContent: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/check-url',
    sValidator(
      'query',
      v.object({
        url: v.pipe(v.string(), v.description('The URL to check against existing bookmarks.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'query',
      v.object({
        includeContent: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bookmarks/:bookmarkId',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          archived: v.boolean(),
          favourited: v.boolean(),
          summary: v.nullable(v.string()),
          note: v.string(),
          title: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          url: v.pipe(v.string(), v.url()),
          description: v.nullable(v.string()),
          author: v.nullable(v.string()),
          publisher: v.nullable(v.string()),
          datePublished: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          dateModified: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          text: v.nullable(v.string()),
          assetContent: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/content',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'query',
      v.object({
        format: v.optional(
          v.pipe(
            v.picklist(['markdown', 'text']),
            v.description(
              "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
            ),
          ),
        ),
        maxChars: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '12000',
          ),
          v.description(
            'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
          ),
          v.metadata({ default: 12000 }),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Opaque continuation cursor returned as `nextCursor` by a previous response.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/summarize',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/tags',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      v.object({
        tags: v.array(
          v.object({
            tagId: v.optional(v.string()),
            tagName: v.optional(v.string()),
            attachedBy: v.optional(v.picklist(['ai', 'human']), 'human'),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/tags',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      v.object({
        tags: v.array(
          v.object({
            tagId: v.optional(v.string()),
            tagName: v.optional(v.string()),
            attachedBy: v.optional(v.picklist(['ai', 'human']), 'human'),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/lists',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/highlights',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/assets',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema })),
    sValidator(
      'json',
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the previously uploaded asset.')),
        assetType: v.pipe(
          v.picklist([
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
          v.description('The type classification for this asset.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookmarks/:bookmarkId/assets/:assetId',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    sValidator(
      'json',
      v.object({
        assetId: v.pipe(
          v.string(),
          v.description('The ID of the new asset to use as a replacement.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/assets/:assetId',
    sValidator('param', v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
