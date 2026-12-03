import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BookmarkIdSchema, AssetIdSchema, CursorSchema } from '../components'

export const bookmarksHandler = new Hono()
  .get(
    '/bookmarks',
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        favourited: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: "Sort order by creation date. Defaults to 'desc'.",
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(CursorSchema),
        includeContent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks',
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          title: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
          archived: Type.Optional(Type.Boolean()),
          favourited: Type.Optional(Type.Boolean()),
          note: Type.Optional(Type.String()),
          summary: Type.Optional(Type.String()),
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          crawlPriority: Type.Optional(Type.Union([Type.Literal('low'), Type.Literal('normal')])),
          importSessionId: Type.Optional(Type.String()),
          source: Type.Optional(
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
          ),
        }),
        Type.Union([
          Type.Object({
            type: Type.Literal('link'),
            url: Type.String({ format: 'uri' }),
            precrawledArchiveId: Type.Optional(Type.String()),
          }),
          Type.Object({
            type: Type.Literal('text'),
            text: Type.String(),
            sourceUrl: Type.Optional(Type.String()),
          }),
          Type.Object({
            type: Type.Literal('asset'),
            assetType: Type.Union([Type.Literal('image'), Type.Literal('pdf')]),
            assetId: Type.String(),
            fileName: Type.Optional(Type.String()),
            sourceUrl: Type.Optional(Type.String()),
          }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/search',
    tbValidator(
      'query',
      Type.Object({
        q: Type.String({ description: 'The search query string.' }),
        searchMode: Type.Optional(
          Type.Union([Type.Literal('fts'), Type.Literal('semantic'), Type.Literal('hybrid')], {
            description:
              "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
            default: 'fts',
          }),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc'), Type.Literal('relevance')], {
            description:
              "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
            default: 'relevance',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(CursorSchema),
        includeContent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/check-url',
    tbValidator(
      'query',
      Type.Object({
        url: Type.String({ description: 'The URL to check against existing bookmarks.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        includeContent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bookmarks/:bookmarkId',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        archived: Type.Optional(Type.Boolean()),
        favourited: Type.Optional(Type.Boolean()),
        summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        note: Type.Optional(Type.String()),
        title: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
        createdAt: Type.Optional(Type.String({ format: 'date-time' })),
        url: Type.Optional(Type.String({ format: 'uri' })),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        datePublished: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        dateModified: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        assetContent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/content',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('markdown'), Type.Literal('text')], {
            description:
              "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
          }),
        ),
        maxChars: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.String({
            description:
              'Opaque continuation cursor returned as `nextCursor` by a previous response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/summarize',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/tags',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Array(
          Type.Object({
            tagId: Type.Optional(Type.String()),
            tagName: Type.Optional(Type.String()),
            attachedBy: Type.Optional(
              Type.Union([Type.Literal('ai'), Type.Literal('human')], { default: 'human' }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/tags',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Array(
          Type.Object({
            tagId: Type.Optional(Type.String()),
            tagName: Type.Optional(Type.String()),
            attachedBy: Type.Optional(
              Type.Union([Type.Literal('ai'), Type.Literal('human')], { default: 'human' }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/lists',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:bookmarkId/highlights',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:bookmarkId/assets',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({ description: 'The ID of the previously uploaded asset.' }),
        assetType: Type.Union(
          [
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
          ],
          { description: 'The type classification for this asset.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookmarks/:bookmarkId/assets/:assetId',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        assetId: Type.String({ description: 'The ID of the new asset to use as a replacement.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:bookmarkId/assets/:assetId',
    tbValidator('param', Type.Object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
