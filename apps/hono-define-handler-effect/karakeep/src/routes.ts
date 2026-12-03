import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BookmarkIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the bookmark.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type BookmarkId = Schema.Schema.Type<typeof BookmarkIdSchema>

export const ListIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the list.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type ListId = Schema.Schema.Type<typeof ListIdSchema>

export const TagIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the tag.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type TagId = Schema.Schema.Type<typeof TagIdSchema>

export const HighlightIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the highlight.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type HighlightId = Schema.Schema.Type<typeof HighlightIdSchema>

export const AssetIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the asset.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type AssetId = Schema.Schema.Type<typeof AssetIdSchema>

export const BackupIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the backup.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type BackupId = Schema.Schema.Type<typeof BackupIdSchema>

export const FeedIdSchema = Schema.String.annotate({
  description: 'The unique identifier of the feed.',
  jsonSchemaExamples: ['ieidlxygmwj87oxz5hxttoc8'],
})

export type FeedId = Schema.Schema.Type<typeof FeedIdSchema>

export const BookmarkSchema = Schema.Struct({
  id: Schema.String,
  firstCreatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  modifiedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  archived: Schema.Boolean,
  favourited: Schema.Boolean,
  taggingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
  summarizationStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
  embeddingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
  note: Schema.optionalKey(Schema.NullOr(Schema.String)),
  summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  source: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import']),
    ),
  ),
  userId: Schema.String,
  tags: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      attachedBy: Schema.Literals(['ai', 'human']),
    }),
  ),
  content: Schema.Union([
    Schema.Struct({
      type: Schema.Literal('link'),
      url: Schema.String,
      title: Schema.optionalKey(Schema.NullOr(Schema.String)),
      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
      imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      imageAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      screenshotAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      pdfAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fullPageArchiveAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      precrawledArchiveAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      videoAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      favicon: Schema.optionalKey(Schema.NullOr(Schema.String)),
      htmlContent: Schema.optionalKey(Schema.NullOr(Schema.String)),
      contentAssetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      readerViewStatus: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['readable', 'not_readable', 'uncertain', 'unavailable'])),
      ),
      readerViewScore: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ),
        ),
      ),
      preferredPreview: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['reader_view', 'screenshot', 'overview'])),
      ),
      crawledAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      crawlStatus: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
      ),
      author: Schema.optionalKey(Schema.NullOr(Schema.String)),
      publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
      datePublished: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      dateModified: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }),
    Schema.Struct({
      type: Schema.Literal('text'),
      text: Schema.String,
      sourceUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    Schema.Struct({
      type: Schema.Literal('asset'),
      assetType: Schema.Literals(['image', 'pdf']),
      assetId: Schema.String,
      fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      sourceUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      size: Schema.optionalKey(Schema.NullOr(Schema.Number)),
      content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    Schema.Struct({ type: Schema.Literal('unknown') }),
  ]),
  assets: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      assetType: Schema.Literals([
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
      fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      size: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    }),
  ),
})

export type Bookmark = Schema.Schema.Type<typeof BookmarkSchema>

export const PaginatedBookmarksSchema = Schema.Struct({
  bookmarks: Schema.Array(BookmarkSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor for the next page, or null if no more results.',
  }),
})

export type PaginatedBookmarks = Schema.Schema.Type<typeof PaginatedBookmarksSchema>

export const CursorSchema = Schema.String.annotate({
  description: 'Cursor from a previous response to fetch the next page.',
})

export type Cursor = Schema.Schema.Type<typeof CursorSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'A machine-readable error code.' }),
  message: Schema.String.annotate({ description: 'A human-readable error message.' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const BookmarkReadableContentSchema = Schema.Struct({
  bookmarkId: Schema.String,
  bookmarkType: Schema.Literals(['link', 'text', 'asset']),
  format: Schema.Literals(['markdown', 'text']),
  content: Schema.String,
  contentVersion: Schema.String.annotate({
    description: 'A hash identifying the rendered content version used by this cursor.',
  }),
  range: Schema.Struct({
    start: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Zero-based start offset in Unicode characters, inclusive.',
    }),
    end: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Zero-based end offset in Unicode characters, exclusive.',
    }),
    total: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of Unicode characters in the rendered content.',
    }),
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor for the next chunk, or null when all content has been returned.',
  }),
  truncated: Schema.Boolean.annotate({
    description: 'Whether more readable content remains after this chunk.',
  }),
})

export type BookmarkReadableContent = Schema.Schema.Type<typeof BookmarkReadableContentSchema>

export const ListSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  icon: Schema.String,
  parentId: Schema.NullOr(Schema.String),
  type: Schema.Literals(['manual', 'smart']).pipe(
    Schema.withDecodingDefault(Effect.succeed('manual')),
  ),
  query: Schema.optionalKey(Schema.NullOr(Schema.String)),
  public: Schema.Boolean,
  hasCollaborators: Schema.Boolean,
  userRole: Schema.Literals(['owner', 'editor', 'viewer', 'public']),
})

export type List = Schema.Schema.Type<typeof ListSchema>

export const HighlightSchema = Schema.Struct({
  bookmarkId: Schema.String,
  startOffset: Schema.Number,
  endOffset: Schema.Number,
  color: Schema.Literals(['yellow', 'red', 'green', 'blue']).pipe(
    Schema.withDecodingDefault(Effect.succeed('yellow')),
  ),
  text: Schema.NullOr(Schema.String),
  prefix: Schema.NullOr(Schema.String),
  suffix: Schema.NullOr(Schema.String),
  note: Schema.NullOr(Schema.String),
  id: Schema.String,
  userId: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Highlight = Schema.Schema.Type<typeof HighlightSchema>

export const TagSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  numBookmarks: Schema.Number,
  numBookmarksByAttachedType: Schema.Struct({
    ai: Schema.optionalKey(Schema.Number),
    human: Schema.optionalKey(Schema.Number),
  }),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const HighlightWithBookmarkSchema = Schema.Struct({
  bookmarkId: Schema.String,
  startOffset: Schema.Number,
  endOffset: Schema.Number,
  color: Schema.Literals(['yellow', 'red', 'green', 'blue']).pipe(
    Schema.withDecodingDefault(Effect.succeed('yellow')),
  ),
  text: Schema.NullOr(Schema.String),
  prefix: Schema.NullOr(Schema.String),
  suffix: Schema.NullOr(Schema.String),
  note: Schema.NullOr(Schema.String),
  id: Schema.String,
  userId: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  bookmark: Schema.Struct({
    title: Schema.NullOr(Schema.String),
    url: Schema.NullOr(Schema.String),
  }),
})

export type HighlightWithBookmark = Schema.Schema.Type<typeof HighlightWithBookmarkSchema>

export const PaginatedHighlightsSchema = Schema.Struct({
  highlights: Schema.Array(HighlightWithBookmarkSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor for the next page, or null if no more results.',
  }),
})

export type PaginatedHighlights = Schema.Schema.Type<typeof PaginatedHighlightsSchema>

export const UploadedAssetSchema = Schema.Struct({
  assetId: Schema.String.annotate({
    description: 'The unique identifier assigned to the uploaded asset.',
  }),
  contentType: Schema.String.annotate({ description: 'The MIME type of the uploaded file.' }),
  size: Schema.Number.annotate({ description: 'The size of the uploaded file in bytes.' }),
  fileName: Schema.String.annotate({ description: 'The original file name of the uploaded file.' }),
})

export type UploadedAsset = Schema.Schema.Type<typeof UploadedAssetSchema>

export const SignedAssetUrlSchema = Schema.Struct({
  assetId: Schema.String.annotate({ description: 'The unique identifier of the asset.' }),
  signedUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The temporary URL for downloading the asset.',
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the signed URL expires, in ISO 8601 format.' }),
})

export type SignedAssetUrl = Schema.Schema.Type<typeof SignedAssetUrlSchema>

export const FeedSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  enabled: Schema.Boolean,
  importTags: Schema.Boolean,
  lastFetchedStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
  lastFetchedAt: Schema.NullOr(Schema.String).annotate({
    description: 'ISO 8601 timestamp of the last fetch attempt, or null if never fetched.',
    jsonSchemaExamples: ['2025-01-15T12:00:00.000Z'],
  }),
  lastSuccessfulFetchAt: Schema.NullOr(Schema.String).annotate({
    description:
      'ISO 8601 timestamp of the last successful fetch, or null if the feed has never been fetched successfully.',
    jsonSchemaExamples: ['2025-01-15T12:00:00.000Z'],
  }),
})

export type Feed = Schema.Schema.Type<typeof FeedSchema>

export const BookmarkIdParamsSchema = BookmarkIdSchema
export const ListIdParamsSchema = ListIdSchema
export const TagIdParamsSchema = TagIdSchema
export const HighlightIdParamsSchema = HighlightIdSchema
export const AssetIdParamsSchema = AssetIdSchema
export const BackupIdParamsSchema = BackupIdSchema
export const FeedIdParamsSchema = FeedIdSchema

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const getBookmarksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Filter by archived status.' }),
      ),
      favourited: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Filter by favourited status.' }),
      ),
      sortOrder: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ description: "Sort order by creation date. Defaults to 'desc'." }),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Maximum number of items to return per page.' }),
      ),
      cursor: Schema.optionalKey(CursorSchema),
      includeContent: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedBookmarksSchema),
})

export const postBookmarksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        ),
      ),
      archived: Schema.optionalKey(Schema.Boolean),
      favourited: Schema.optionalKey(Schema.Boolean),
      note: Schema.optionalKey(Schema.String),
      summary: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      crawlPriority: Schema.optionalKey(Schema.Literals(['low', 'normal'])),
      importSessionId: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(
        Schema.Literals([
          'api',
          'web',
          'cli',
          'mobile',
          'extension',
          'singlefile',
          'rss',
          'import',
        ]),
      ),
    }).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Union([
            Schema.Struct({
              type: Schema.Literal('link'),
              url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              precrawledArchiveId: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              type: Schema.Literal('text'),
              text: Schema.String,
              sourceUrl: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              type: Schema.Literal('asset'),
              assetType: Schema.Literals(['image', 'pdf']),
              assetId: Schema.String,
              fileName: Schema.optionalKey(Schema.String),
              sourceUrl: Schema.optionalKey(Schema.String),
            }),
          ]),
        )(input),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(BookmarkSchema),
})

export const getBookmarksSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.annotate({ description: 'The search query string.' }),
      searchMode: Schema.Literals(['fts', 'semantic', 'hybrid'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('fts')))
        .annotate({
          description:
            "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
        }),
      sortOrder: Schema.Literals(['asc', 'desc', 'relevance'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance')))
        .annotate({
          description:
            "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
        }),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Maximum number of items to return per page.' }),
      ),
      cursor: Schema.optionalKey(CursorSchema),
      includeContent: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedBookmarksSchema),
})

export const getBookmarksCheckUrlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({ description: 'The URL to check against existing bookmarks.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookmarkId: Schema.NullOr(Schema.String).annotate({
        description: 'The ID of the existing bookmark, or null if the URL is not bookmarked.',
      }),
    }),
  ),
})

export const getBookmarksBookmarkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeContent: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookmarkSchema),
})

export const deleteBookmarksBookmarkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
})

export const patchBookmarksBookmarkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(Schema.Boolean),
      favourited: Schema.optionalKey(Schema.Boolean),
      summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
      note: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        ),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
      author: Schema.optionalKey(Schema.NullOr(Schema.String)),
      publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
      datePublished: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      dateModified: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      text: Schema.optionalKey(Schema.NullOr(Schema.String)),
      assetContent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      firstCreatedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      modifiedAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      title: Schema.optionalKey(Schema.NullOr(Schema.String)),
      archived: Schema.Boolean,
      favourited: Schema.Boolean,
      taggingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
      summarizationStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
      embeddingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
      note: Schema.optionalKey(Schema.NullOr(Schema.String)),
      summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
      source: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals([
            'api',
            'web',
            'cli',
            'mobile',
            'extension',
            'singlefile',
            'rss',
            'import',
          ]),
        ),
      ),
      userId: Schema.String,
    }),
  ),
})

export const getBookmarksBookmarkIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(
        Schema.Literals(['markdown', 'text']).annotate({
          description:
            "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
        }),
      ),
      maxChars: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12000)))
        .annotate({
          description:
            'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
        }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Opaque continuation cursor returned as `nextCursor` by a previous response.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookmarkReadableContentSchema),
})

export const postBookmarksBookmarkIdSummarizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      firstCreatedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      modifiedAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      title: Schema.optionalKey(Schema.NullOr(Schema.String)),
      archived: Schema.Boolean,
      favourited: Schema.Boolean,
      taggingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
      summarizationStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
      embeddingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
      note: Schema.optionalKey(Schema.NullOr(Schema.String)),
      summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
      source: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals([
            'api',
            'web',
            'cli',
            'mobile',
            'extension',
            'singlefile',
            'rss',
            'import',
          ]),
        ),
      ),
      userId: Schema.String,
    }),
  ),
})

export const postBookmarksBookmarkIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.Array(
        Schema.Struct({
          tagId: Schema.optionalKey(Schema.String),
          tagName: Schema.optionalKey(Schema.String),
          attachedBy: Schema.Literals(['ai', 'human']).pipe(
            Schema.withDecodingDefault(Effect.succeed('human')),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ attached: Schema.Array(TagIdSchema) })),
})

export const deleteBookmarksBookmarkIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.Array(
        Schema.Struct({
          tagId: Schema.optionalKey(Schema.String),
          tagName: Schema.optionalKey(Schema.String),
          attachedBy: Schema.Literals(['ai', 'human']).pipe(
            Schema.withDecodingDefault(Effect.succeed('human')),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ detached: Schema.Array(TagIdSchema) })),
})

export const getBookmarksBookmarkIdListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ lists: Schema.Array(ListSchema) })),
})

export const getBookmarksBookmarkIdHighlightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ highlights: Schema.Array(HighlightSchema) })),
})

export const postBookmarksBookmarkIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The ID of the previously uploaded asset.' }),
      assetType: Schema.Literals([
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
      ]).annotate({ description: 'The type classification for this asset.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      assetType: Schema.Literals([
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
      fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      size: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    }),
  ),
})

export const putBookmarksBookmarkIdAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetId: Schema.String.annotate({
        description: 'The ID of the new asset to use as a replacement.',
      }),
    }),
  ),
})

export const deleteBookmarksBookmarkIdAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
  ),
})

export const getListsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ lists: Schema.Array(ListSchema) })),
})

export const postListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      icon: Schema.String,
      type: Schema.Literals(['manual', 'smart']).pipe(
        Schema.withDecodingDefault(Effect.succeed('manual')),
      ),
      query: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      parentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSchema),
})

export const getListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listId: ListIdSchema })),
  response: Schema.toStandardSchemaV1(ListSchema),
})

export const deleteListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listId: ListIdSchema })),
})

export const patchListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listId: ListIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ),
        ),
      ),
      icon: Schema.optionalKey(Schema.String),
      parentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      query: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      public: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSchema),
})

export const getListsListIdBookmarksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listId: ListIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sortOrder: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ description: "Sort order by creation date. Defaults to 'desc'." }),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Maximum number of items to return per page.' }),
      ),
      cursor: Schema.optionalKey(CursorSchema),
      includeContent: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedBookmarksSchema),
})

export const putListsListIdBookmarksBookmarkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }),
  ),
})

export const deleteListsListIdBookmarksBookmarkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }),
  ),
})

export const getTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nameContains: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['name', 'usage', 'relevance']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('usage')),
      ),
      attachedBy: Schema.optionalKey(Schema.Literals(['ai', 'human', 'none'])),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.Array(TagSchema),
      nextCursor: Schema.NullOr(Schema.String).annotate({
        description: 'Cursor for the next page, or null if no more results.',
      }),
    }),
  ),
})

export const postTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const getTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })),
})

export const patchTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const getTagsTagIdBookmarksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sortOrder: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
        .annotate({ description: "Sort order by creation date. Defaults to 'desc'." }),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Maximum number of items to return per page.' }),
      ),
      cursor: Schema.optionalKey(CursorSchema),
      includeContent: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedBookmarksSchema),
})

export const getHighlightsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Maximum number of items to return per page.' }),
      ),
      cursor: Schema.optionalKey(CursorSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedHighlightsSchema),
})

export const postHighlightsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookmarkId: Schema.String,
      startOffset: Schema.Number,
      endOffset: Schema.Number,
      color: Schema.Literals(['yellow', 'red', 'green', 'blue']).pipe(
        Schema.withDecodingDefault(Effect.succeed('yellow')),
      ),
      text: Schema.NullOr(Schema.String),
      prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
      suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
      note: Schema.NullOr(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HighlightSchema),
})

export const getHighlightsHighlightIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
  response: Schema.toStandardSchemaV1(HighlightSchema),
})

export const deleteHighlightsHighlightIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
  response: Schema.toStandardSchemaV1(HighlightSchema),
})

export const patchHighlightsHighlightIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      color: Schema.optionalKey(Schema.Literals(['yellow', 'red', 'green', 'blue'])),
      note: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(HighlightSchema),
})

export const getUsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      email: Schema.optionalKey(Schema.NullOr(Schema.String)),
      image: Schema.optionalKey(Schema.NullOr(Schema.String)),
      localUser: Schema.Boolean,
    }),
  ),
})

export const getUsersMeStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      numBookmarks: Schema.Number,
      numFavorites: Schema.Number,
      numArchived: Schema.Number,
      numTags: Schema.Number,
      numLists: Schema.Number,
      numHighlights: Schema.Number,
      bookmarksByType: Schema.Struct({
        link: Schema.Number,
        text: Schema.Number,
        asset: Schema.Number,
      }),
      topDomains: Schema.Array(
        Schema.Struct({ domain: Schema.String, count: Schema.Number }),
      ).check(Schema.isMaxLength(10)),
      totalAssetSize: Schema.Number,
      assetsByType: Schema.Array(
        Schema.Struct({ type: Schema.String, count: Schema.Number, totalSize: Schema.Number }),
      ),
      bookmarkingActivity: Schema.Struct({
        thisWeek: Schema.Number,
        thisMonth: Schema.Number,
        thisYear: Schema.Number,
        byHour: Schema.Array(Schema.Struct({ hour: Schema.Number, count: Schema.Number })),
        byDayOfWeek: Schema.Array(Schema.Struct({ day: Schema.Number, count: Schema.Number })),
      }),
      tagUsage: Schema.Array(Schema.Struct({ name: Schema.String, count: Schema.Number })).check(
        Schema.isMaxLength(10),
      ),
      bookmarksBySource: Schema.Array(
        Schema.Struct({
          source: Schema.NullOr(
            Schema.Literals([
              'api',
              'web',
              'cli',
              'mobile',
              'extension',
              'singlefile',
              'rss',
              'import',
            ]),
          ),
          count: Schema.Number,
        }),
      ),
    }),
  ),
})

export const postAssetsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'File to be uploaded' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UploadedAssetSchema),
})

export const getAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ assetId: AssetIdSchema })),
})

export const getAssetsAssetIdSignedUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ assetId: AssetIdSchema })),
  response: Schema.toStandardSchemaV1(SignedAssetUrlSchema),
})

export const putAdminUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description: 'The ID of the user to update.',
        jsonSchemaExamples: ['user_123'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(Schema.Literals(['user', 'admin'])),
      bookmarkQuota: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
      ),
      storageQuota: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
      ),
      browserCrawlingEnabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    }).annotate({
      description: 'User update data',
      jsonSchemaExamples: [{ role: 'admin', bookmarkQuota: 1000, storageQuota: 5000000000 }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.Boolean.annotate({ description: 'Whether the update was successful.' }),
    }),
  ),
})

export const postAdminJobsTriggerRecrawlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      crawlStatus: Schema.Literals(['success', 'failure', 'pending', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
        .annotate({
          description:
            "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
        }),
      runInference: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
        { description: 'Whether to run AI inference after crawling.' },
      ),
      modifiedWithinSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.Boolean.annotate({
        description: 'Whether the job was triggered successfully.',
      }),
    }),
  ),
})

export const postAdminJobsTriggerReindexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      modifiedWithinSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ modifiedWithinSeconds: 3600 }] }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.Boolean.annotate({
        description: 'Whether the job was triggered successfully.',
      }),
    }),
  ),
})

export const postAdminJobsTriggerInferenceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['tag', 'summarize']).annotate({
        description:
          "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
      }),
      status: Schema.Literals(['success', 'failure', 'pending', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
        .annotate({
          description:
            "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
        }),
      modifiedWithinSeconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
          description:
            'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.Boolean.annotate({
        description: 'Whether the job was triggered successfully.',
      }),
    }),
  ),
})

export const getBackupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      backups: Schema.Array(
        Schema.Struct({
          id: Schema.String,
          userId: Schema.String,
          assetId: Schema.NullOr(Schema.String),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          size: Schema.Number,
          bookmarkCount: Schema.Number,
          status: Schema.Literals(['pending', 'success', 'failure']),
          errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    }),
  ),
})

export const postBackupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      userId: Schema.String,
      assetId: Schema.NullOr(Schema.String),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      size: Schema.Number,
      bookmarkCount: Schema.Number,
      status: Schema.Literals(['pending', 'success', 'failure']),
      errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
})

export const getBackupsBackupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ backupId: BackupIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      userId: Schema.String,
      assetId: Schema.NullOr(Schema.String),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      size: Schema.Number,
      bookmarkCount: Schema.Number,
      status: Schema.Literals(['pending', 'success', 'failure']),
      errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
})

export const deleteBackupsBackupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ backupId: BackupIdSchema })),
})

export const getBackupsBackupIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ backupId: BackupIdSchema })),
})

export const getFeedsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ feeds: Schema.Array(FeedSchema) })),
})

export const postFeedsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
      url: Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
      enabled: Schema.Boolean,
      importTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FeedSchema),
})

export const getFeedsFeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema })),
  response: Schema.toStandardSchemaV1(FeedSchema),
})

export const deleteFeedsFeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema })),
})

export const patchFeedsFeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
      url: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length <= 2000, {
            expected: 'a string of at most 2000 characters',
          }),
        ),
      ),
      enabled: Schema.optionalKey(Schema.Boolean),
      importTags: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(FeedSchema),
})

export const postFeedsFeedIdFetchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema })),
})
