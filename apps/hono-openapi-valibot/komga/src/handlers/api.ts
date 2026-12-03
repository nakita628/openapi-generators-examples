import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiKeyDtoSchema,
  ApiKeyRequestDtoSchema,
  AuthenticationActivityDtoSchema,
  AuthorDtoSchema,
  BookDtoSchema,
  BookImportBatchDtoSchema,
  BookMetadataUpdateDtoSchema,
  BookSearchSchema,
  ClaimStatusSchema,
  ClientSettingDtoSchema,
  ClientSettingGlobalUpdateDtoSchema,
  ClientSettingUserUpdateDtoSchema,
  CollectionCreationDtoSchema,
  CollectionDtoSchema,
  CollectionUpdateDtoSchema,
  DirectoryListingDtoSchema,
  DirectoryRequestDtoSchema,
  GroupCountDtoSchema,
  JsonFeedDtoSchema,
  LibraryCreationDtoSchema,
  LibraryDtoSchema,
  LibraryUpdateDtoSchema,
  OAuth2ClientDtoSchema,
  PageAuthenticationActivityDtoSchema,
  PageAuthorDtoSchema,
  PageBookDtoSchema,
  PageCollectionDtoSchema,
  PageDtoSchema,
  PageHashCreationDtoSchema,
  PageHashMatchDtoSchema,
  PageHistoricalEventDtoSchema,
  PageIntegerSchema,
  PagePageHashKnownDtoSchema,
  PagePageHashMatchDtoSchema,
  PagePageHashUnknownDtoSchema,
  PageReadListDtoSchema,
  PageResponseNotableEntityDtoSchema,
  PageResponseStringSchema,
  PageSeriesDtoSchema,
  PageStringSchema,
  PasswordUpdateDtoSchema,
  R2PositionsSchema,
  R2ProgressionSchema,
  ReadListCreationDtoSchema,
  ReadListDtoSchema,
  ReadListRequestMatchDtoSchema,
  ReadListUpdateDtoSchema,
  ReadProgressUpdateDtoSchema,
  ReleaseDtoSchema,
  ScanRequestDtoSchema,
  SeriesDtoSchema,
  SeriesMetadataUpdateDtoSchema,
  SeriesSearchSchema,
  SettingsDtoSchema,
  SettingsUpdateDtoSchema,
  StreamingResponseBodySchema,
  TachiyomiReadProgressDtoSchema,
  TachiyomiReadProgressUpdateDtoSchema,
  TachiyomiReadProgressUpdateV2DtoSchema,
  TachiyomiReadProgressV2DtoSchema,
  ThumbnailBookDtoSchema,
  ThumbnailReadListDtoSchema,
  ThumbnailSeriesCollectionDtoSchema,
  ThumbnailSeriesDtoSchema,
  TransientBookDtoSchema,
  UserCreationDtoSchema,
  UserDtoSchema,
  UserUpdateDtoSchema,
  ValidationErrorResponseSchema,
  WPPublicationDtoSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/logout',
    describeRoute({
      description: 'Invalidates the current session and clean up any remember-me authentication.',
      operationId: 'postLogout',
      responses: { '204': { description: 'No Content' } },
      summary: 'Logout',
      tags: ['User session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    describeRoute({
      description: 'Invalidates the current session and clean up any remember-me authentication.',
      operationId: 'postLogout_1',
      responses: { '204': { description: 'No Content' } },
      summary: 'Logout',
      tags: ['User session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/age-ratings',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/age-ratings instead. Deprecated since 1.26.0',
      operationId: 'getAgeRatings_1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List age ratings',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/announcements',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getAnnouncements',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JsonFeedDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve announcements',
      tags: ['Announcements'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/announcements',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'markAnnouncementsRead',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark announcements as read',
      tags: ['Announcements'],
    }),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/authors',
    describeRoute({
      deprecated: true,
      description: 'Use GET /api/v2/authors instead. Deprecated since 1.20.0.',
      operationId: 'getAuthorsDeprecated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AuthorDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List authors',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.object({
        search: v.optional(v.string(), ''),
        library_id: v.optional(v.string()),
        collection_id: v.optional(v.string()),
        series_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/authors/names',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/authors/names instead. Deprecated since 1.26.0',
      operationId: 'getAuthorsNames_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List authors' names",
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator('query', v.object({ search: v.optional(v.string(), '') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/authors/roles',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/authors/roles instead. Deprecated since 1.26.0',
      operationId: 'getAuthorsRoles_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List authors' roles",
      tags: ['Deprecated', 'Referential metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books',
    describeRoute({
      deprecated: true,
      description: 'Use POST /api/v1/books/list instead. Deprecated since 1.19.0.',
      operationId: 'getAllBooksDeprecated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List books',
      tags: ['Books', 'Deprecated'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          media_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
          read_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          released_after: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          tag: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/duplicates',
    describeRoute({
      description: 'Return books that have the same file hash.\n\nRequired role: **ADMIN**',
      operationId: 'getBooksDuplicates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List duplicate books',
      tags: ['Books'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/books/import',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'importBooks',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Import books',
      tags: ['Import'],
    }),
    validator('json', BookImportBatchDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/latest',
    describeRoute({
      description: 'Return newly added or updated books.',
      operationId: 'getBooksLatest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List latest books',
      tags: ['Books'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/books/list',
    describeRoute({
      operationId: 'getBooks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List books',
      tags: ['Books'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', BookSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/books/metadata',
    describeRoute({
      description:
        "Set a field to null to unset the metadata. You can omit fields you don't want to update.\n\nRequired role: **ADMIN**",
      operationId: 'updateBookMetadataByBatch',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update book metadata in bulk',
      tags: ['Books'],
    }),
    validator(
      'json',
      v.pipe(
        v.record(v.string(), BookMetadataUpdateDtoSchema),
        v.description(
          "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/ondeck',
    describeRoute({
      description:
        'Return first unread book of series with at least one book read and no books in progress.',
      operationId: 'getBooksOnDeck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List books on deck',
      tags: ['Books'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/books/thumbnails',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'booksRegenerateThumbnails',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Regenerate books posters',
      tags: ['Book Poster'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          for_bigger_result_only: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId',
    describeRoute({
      operationId: 'getBookById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get book details',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/books/:bookId/analyze',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'bookAnalyze',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Analyze book',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/file',
    describeRoute({
      description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
      operationId: 'downloadBookFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StreamingResponseBodySchema) },
            'application/octet-stream': { schema: resolver(StreamingResponseBodySchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Download book file',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/books/:bookId/file',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteBookFile',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete book file',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/file/*',
    describeRoute({
      description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
      operationId: 'downloadBookFile_1',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StreamingResponseBodySchema) },
            'application/octet-stream': { schema: resolver(StreamingResponseBodySchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Download book file',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/manifest',
    describeRoute({
      operationId: 'getBookWebPubManifest',
      responses: {
        '200': {
          content: {
            'application/divina+json': { schema: resolver(WPPublicationDtoSchema) },
            'application/json': { schema: resolver(WPPublicationDtoSchema) },
            'application/webpub+json': { schema: resolver(WPPublicationDtoSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "Get book's WebPub manifest",
      tags: ['WebPub Manifest'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/manifest/divina',
    describeRoute({
      operationId: 'getBookWebPubManifestDivina',
      responses: {
        '200': {
          content: {
            'application/divina+json': { schema: resolver(WPPublicationDtoSchema) },
            'application/json': { schema: resolver(WPPublicationDtoSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "Get book's WebPub manifest (DiViNa)",
      tags: ['WebPub Manifest'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/manifest/epub',
    describeRoute({
      operationId: 'getBookWebPubManifestEpub',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(WPPublicationDtoSchema) },
            'application/webpub+json': { schema: resolver(WPPublicationDtoSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "Get book's WebPub manifest (Epub)",
      tags: ['WebPub Manifest'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/manifest/pdf',
    describeRoute({
      operationId: 'getBookWebPubManifestPdf',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(WPPublicationDtoSchema) },
            'application/webpub+json': { schema: resolver(WPPublicationDtoSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "Get book's WebPub manifest (PDF)",
      tags: ['WebPub Manifest'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/books/:bookId/metadata',
    describeRoute({
      description:
        "Set a field to null to unset the metadata. You can omit fields you don't want to update.\n\nRequired role: **ADMIN**",
      operationId: 'updateBookMetadata',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update book metadata',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    validator('json', BookMetadataUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/books/:bookId/metadata/refresh',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'bookRefreshMetadata',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Refresh book metadata',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/next',
    describeRoute({
      operationId: 'getBookSiblingNext',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get next book in series',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/pages',
    describeRoute({
      operationId: 'getBookPages',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PageDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List book pages',
      tags: ['Book Pages'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber',
    describeRoute({
      description: 'Required role: **PAGE_STREAMING**',
      operationId: 'getBookPageByNumber',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: { 'image/*': { schema: resolver(v.file()) } },
          description: 'default response',
        },
      },
      summary: 'Get book page image',
      tags: ['Book Pages'],
    }),
    validator(
      'param',
      v.object({
        bookId: v.string(),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        convert: v.optional(v.picklist(['jpeg', 'png'])),
        zero_based: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        contentNegotiation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          accept: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  charset: v.string(),
                  concrete: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  parameters: v.record(v.string(), v.string()),
                  qualityValue: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  subtype: v.string(),
                  subtypeSuffix: v.string(),
                  type: v.string(),
                  wildcardSubtype: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  wildcardType: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber/raw',
    describeRoute({
      description:
        'Returns the book page in raw format, without content negotiation.\n\nRequired role: **PAGE_STREAMING**',
      operationId: 'getBookPageRawByNumber',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get raw book page',
      tags: ['Book Pages'],
    }),
    validator(
      'param',
      v.object({
        bookId: v.string(),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber/thumbnail',
    describeRoute({
      description: 'The image is resized to 300px on the largest dimension.',
      operationId: 'getBookPageThumbnailByNumber',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: 'Get book page thumbnail',
      tags: ['Book Pages'],
    }),
    validator(
      'param',
      v.object({
        bookId: v.string(),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/positions',
    describeRoute({
      description:
        'The Positions API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
      operationId: 'getBookPositions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(R2PositionsSchema) },
            'application/vnd.readium.position-list+json': { schema: resolver(R2PositionsSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List book's positions",
      tags: ['WebPub Manifest'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/previous',
    describeRoute({
      operationId: 'getBookSiblingPrevious',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get previous book in series',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/progression',
    describeRoute({
      description:
        'The Progression API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
      operationId: 'getBookProgression',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(R2ProgressionSchema) },
            'application/vnd.readium.progression+json': { schema: resolver(R2ProgressionSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get book progression',
      tags: ['WebPub Manifest'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/books/:bookId/progression',
    describeRoute({
      description:
        'The Progression API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
      operationId: 'updateBookProgression',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark book progression',
      tags: ['WebPub Manifest'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    validator('json', R2ProgressionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/books/:bookId/read-progress',
    describeRoute({
      description: 'Mark book as unread',
      operationId: 'deleteBookReadProgress',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark book as unread',
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/books/:bookId/read-progress',
    describeRoute({
      description: 'Mark book as read and/or change page progress.',
      operationId: 'markBookReadProgress',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "Mark book's read progress",
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    validator('json', ReadProgressUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/readlists',
    describeRoute({
      operationId: 'getReadListsByBookId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ReadListDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List book's readlists",
      tags: ['Books'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/resource/:resource',
    describeRoute({
      description: 'Return a resource from within an Epub book.',
      operationId: 'getBookEpubResource',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      security: [],
      summary: 'Get Epub resource',
      tags: ['WebPub Manifest'],
    }),
    validator('param', v.object({ bookId: v.string(), resource: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/thumbnail',
    describeRoute({
      operationId: 'getBookThumbnail',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: "Get book's poster image",
      tags: ['Book Poster'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/thumbnails',
    describeRoute({
      operationId: 'getBookThumbnails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ThumbnailBookDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List book posters',
      tags: ['Book Poster'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/books/:bookId/thumbnails',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'addUserUploadedBookThumbnail',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThumbnailBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Add book poster',
      tags: ['Book Poster'],
    }),
    validator('param', v.object({ bookId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          selected: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('form', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId',
    describeRoute({
      operationId: 'getBookThumbnailById',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: 'Get book poster image',
      tags: ['Book Poster'],
    }),
    validator('param', v.object({ bookId: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId',
    describeRoute({
      description: 'Only uploaded posters can be deleted.\n\nRequired role: **ADMIN**',
      operationId: 'deleteUserUploadedBookThumbnail',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete book poster',
      tags: ['Book Poster'],
    }),
    validator('param', v.object({ bookId: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId/selected',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'markBookThumbnailSelected',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark book poster as selected',
      tags: ['Book Poster'],
    }),
    validator('param', v.object({ bookId: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/claim',
    describeRoute({
      description: 'Check whether this server has already been claimed.',
      operationId: 'getClaimStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClaimStatusSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      security: [],
      summary: 'Retrieve claim status',
      tags: ['Claim'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/claim',
    describeRoute({
      description: 'Creates an admin user with the provided credentials.',
      operationId: 'claimServer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      security: [],
      summary: 'Claim server',
      tags: ['Claim'],
    }),
    validator(
      'header',
      v.object({
        'x-komga-email': v.string(),
        'x-komga-password': v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client-settings/global',
    describeRoute({
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'\n\nRequired role: **ADMIN**",
      operationId: 'deleteGlobalSettings',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete global settings',
      tags: ['Client settings'],
    }),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/client-settings/global',
    describeRoute({
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'\n\nRequired role: **ADMIN**",
      operationId: 'saveGlobalSetting',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Save global settings',
      tags: ['Client settings'],
    }),
    validator('json', v.record(v.string(), ClientSettingGlobalUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client-settings/global/list',
    describeRoute({
      description:
        "For unauthenticated users, only settings with 'allowUnauthorized=true' will be returned.",
      operationId: 'getGlobalSettings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.record(v.string(), ClientSettingDtoSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      security: [],
      summary: 'Retrieve global client settings',
      tags: ['Client settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client-settings/user',
    describeRoute({
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'",
      operationId: 'deleteUserSettings',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete user settings',
      tags: ['Client settings'],
    }),
    validator(
      'json',
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/client-settings/user',
    describeRoute({
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'",
      operationId: 'saveUserSetting',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Save user settings',
      tags: ['Client settings'],
    }),
    validator('json', v.record(v.string(), ClientSettingUserUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/client-settings/user/list',
    describeRoute({
      operationId: 'getUserSettings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.record(v.string(), ClientSettingDtoSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve user client settings',
      tags: ['Client settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections',
    describeRoute({
      operationId: 'getCollections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageCollectionDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List collections',
      tags: ['Collections'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/collections',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'createCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollectionDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create collection',
      tags: ['Collections'],
    }),
    validator('json', CollectionCreationDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id',
    describeRoute({
      operationId: 'getCollectionById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollectionDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get collection details',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/collections/:id',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteCollectionById',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/collections/:id',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'updateCollectionById',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update collection',
      tags: ['Collections'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', CollectionUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id/series',
    describeRoute({
      operationId: 'getSeriesByCollectionId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSeriesDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List collection's series",
      tags: ['Collection Series'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
          read_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          publisher: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          language: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          genre: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tag: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          age_rating: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          release_year: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          complete: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          author: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id/thumbnail',
    describeRoute({
      operationId: 'getCollectionThumbnail',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: "Get collection's poster image",
      tags: ['Collection Poster'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id/thumbnails',
    describeRoute({
      operationId: 'getCollectionThumbnails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ThumbnailSeriesCollectionDtoSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List collection's posters",
      tags: ['Collection Poster'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/collections/:id/thumbnails',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'addUserUploadedCollectionThumbnail',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThumbnailSeriesCollectionDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Add collection poster',
      tags: ['Collection Poster'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          selected: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('form', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id/thumbnails/:thumbnailId',
    describeRoute({
      operationId: 'getCollectionThumbnailById',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: 'Get collection poster image',
      tags: ['Collection Poster'],
    }),
    validator('param', v.object({ id: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/collections/:id/thumbnails/:thumbnailId',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteUserUploadedCollectionThumbnail',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete collection poster',
      tags: ['Collection Poster'],
    }),
    validator('param', v.object({ id: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/collections/:id/thumbnails/:thumbnailId/selected',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'markCollectionThumbnailSelected',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark collection poster as selected',
      tags: ['Collection Poster'],
    }),
    validator('param', v.object({ id: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/filesystem',
    describeRoute({
      description:
        "List folders and files from the host server's file system. If no request body is passed then the root directories are returned.\n\nRequired role: **ADMIN**",
      operationId: 'getDirectoryListing',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DirectoryListingDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Directory listing',
      tags: ['File system'],
    }),
    validator('json', DirectoryRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/fonts/families',
    describeRoute({
      description: 'List all available font families.',
      operationId: 'getFonts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List font families',
      tags: ['Fonts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/fonts/resource/:fontFamily/css',
    describeRoute({
      description:
        'Download a CSS file with the @font-face block for the font family. This is used by the Epub Reader to change fonts.',
      operationId: 'getFontFamilyAsCss',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'text/css': { schema: resolver(v.file()) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      security: [],
      summary: 'Download CSS file',
      tags: ['Fonts'],
    }),
    validator('param', v.object({ fontFamily: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/fonts/resource/:fontFamily/:fontFile',
    describeRoute({
      operationId: 'getFontFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.file()) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      security: [],
      summary: 'Download font file',
      tags: ['Fonts'],
    }),
    validator('param', v.object({ fontFamily: v.string(), fontFile: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genres',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/genres instead. Deprecated since 1.26.0',
      operationId: 'getGenres_1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List genres',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getHistoricalEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageHistoricalEventDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List historical events',
      tags: ['History'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/languages',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/languages instead. Deprecated since 1.26.0',
      operationId: 'getLanguages_1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List languages',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/libraries',
    describeRoute({
      description: "The libraries are filtered based on the current user's permissions",
      operationId: 'getLibraries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(LibraryDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List all libraries',
      tags: ['Libraries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'addLibrary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LibraryDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create a library',
      tags: ['Libraries'],
    }),
    validator('json', LibraryCreationDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/libraries/:libraryId',
    describeRoute({
      operationId: 'getLibraryById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LibraryDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get details for a single library',
      tags: ['Libraries'],
    }),
    validator('param', v.object({ libraryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/libraries/:libraryId',
    describeRoute({
      deprecated: true,
      description:
        'Use PATCH /api/v1/libraries/{libraryId} instead. Deprecated since 1.3.0.\n\nRequired role: **ADMIN**',
      operationId: 'updateLibraryByIdDeprecated',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update a library',
      tags: ['Deprecated', 'Libraries'],
    }),
    validator('param', v.object({ libraryId: v.string() })),
    validator('json', LibraryUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/libraries/:libraryId',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteLibraryById',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete a library',
      tags: ['Libraries'],
    }),
    validator('param', v.object({ libraryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/libraries/:libraryId',
    describeRoute({
      description: "You can omit fields you don't want to update\n\nRequired role: **ADMIN**",
      operationId: 'updateLibraryById',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update a library',
      tags: ['Libraries'],
    }),
    validator('param', v.object({ libraryId: v.string() })),
    validator('json', LibraryUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries/:libraryId/analyze',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'libraryAnalyze',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Analyze a library',
      tags: ['Libraries'],
    }),
    validator('param', v.object({ libraryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries/:libraryId/empty-trash',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'libraryEmptyTrash',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Empty trash for a library',
      tags: ['Libraries'],
    }),
    validator('param', v.object({ libraryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries/:libraryId/metadata/refresh',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'libraryRefreshMetadata',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Refresh metadata for a library',
      tags: ['Libraries'],
    }),
    validator('param', v.object({ libraryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries/:libraryId/scan',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'libraryScan',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Scan a library',
      tags: ['Libraries'],
    }),
    validator('param', v.object({ libraryId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          deep: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/login/set-cookie',
    describeRoute({
      description:
        'Forcefully return Set-Cookie header, even if the session is contained in the X-Auth-Token header.',
      operationId: 'convertHeaderSessionToCookie',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Set cookie',
      tags: ['User session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/oauth2/providers',
    describeRoute({
      operationId: 'getOAuth2Providers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(OAuth2ClientDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      security: [],
      summary: 'List registered OAuth2 providers',
      tags: ['OAuth2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/page-hashes',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getKnownPageHashes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PagePageHashKnownDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List known duplicates',
      tags: ['Duplicate Pages'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          action: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/page-hashes',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'createOrUpdateKnownPageHash',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark duplicate page as known',
      tags: ['Duplicate Pages'],
    }),
    validator('json', PageHashCreationDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/page-hashes/unknown',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getUnknownPageHashes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PagePageHashUnknownDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List unknown duplicates',
      tags: ['Duplicate Pages'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/page-hashes/unknown/:pageHash/thumbnail',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getUnknownPageHashThumbnail',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: 'Get unknown duplicate image thumbnail',
      tags: ['Duplicate Pages'],
    }),
    validator('param', v.object({ pageHash: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          resize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/page-hashes/:pageHash',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getPageHashMatches',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PagePageHashMatchDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List duplicate matches',
      tags: ['Duplicate Pages'],
    }),
    validator('param', v.object({ pageHash: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/page-hashes/:pageHash/delete-all',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteDuplicatePagesByPageHash',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete all duplicate pages by hash',
      tags: ['Duplicate Pages'],
    }),
    validator('param', v.object({ pageHash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/page-hashes/:pageHash/delete-match',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteSingleMatchByPageHash',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete specific duplicate page',
      tags: ['Duplicate Pages'],
    }),
    validator('param', v.object({ pageHash: v.string() })),
    validator('json', PageHashMatchDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/page-hashes/:pageHash/thumbnail',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getKnownPageHashThumbnail',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: 'Get known duplicate image thumbnail',
      tags: ['Duplicate Pages'],
    }),
    validator('param', v.object({ pageHash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/publishers',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/publishers instead. Deprecated since 1.26.0',
      operationId: 'getPublishers_1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List publishers',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists',
    describeRoute({
      operationId: 'getReadLists',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageReadListDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List readlists',
      tags: ['Readlists'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/readlists',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'createReadList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReadListDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create readlist',
      tags: ['Readlists'],
    }),
    validator('json', ReadListCreationDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/readlists/match/comicrack',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'matchComicRackList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReadListRequestMatchDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Match ComicRack list',
      tags: ['ComicRack'],
    }),
    validator('form', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id',
    describeRoute({
      operationId: 'getReadListById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReadListDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get readlist details',
      tags: ['Readlists'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/readlists/:id',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteReadListById',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete readlist',
      tags: ['Readlists'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/readlists/:id',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'updateReadListById',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update readlist',
      tags: ['Readlists'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ReadListUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/books',
    describeRoute({
      operationId: 'getBooksByReadListId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List readlist's books",
      tags: ['Readlist Books'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          read_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          tag: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          media_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          author: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/books/:bookId/next',
    describeRoute({
      operationId: 'getBookSiblingNextInReadList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get next book in readlist',
      tags: ['Readlist Books'],
    }),
    validator('param', v.object({ id: v.string(), bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/books/:bookId/previous',
    describeRoute({
      operationId: 'getBookSiblingPreviousInReadList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get previous book in readlist',
      tags: ['Readlist Books'],
    }),
    validator('param', v.object({ id: v.string(), bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/file',
    describeRoute({
      description: 'Download the whole readlist as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
      operationId: 'downloadReadListAsZip',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StreamingResponseBodySchema) },
            'application/octet-stream': { schema: resolver(StreamingResponseBodySchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Download readlist',
      tags: ['Readlists'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/read-progress/tachiyomi',
    describeRoute({
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
      operationId: 'getMihonReadProgressByReadListId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TachiyomiReadProgressDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get readlist read progress (Mihon)',
      tags: ['Mihon'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/readlists/:id/read-progress/tachiyomi',
    describeRoute({
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
      operationId: 'updateMihonReadProgressByReadListId',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update readlist read progress (Mihon)',
      tags: ['Mihon'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', TachiyomiReadProgressUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/thumbnail',
    describeRoute({
      operationId: 'getReadListThumbnail',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: "Get readlist's poster image",
      tags: ['Readlist Poster'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/thumbnails',
    describeRoute({
      operationId: 'getReadListThumbnails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ThumbnailReadListDtoSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List readlist's posters",
      tags: ['Readlist Poster'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/readlists/:id/thumbnails',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'addUserUploadedReadListThumbnail',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThumbnailReadListDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Add readlist poster',
      tags: ['Readlist Poster'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          selected: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('form', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId',
    describeRoute({
      operationId: 'getReadListThumbnailById',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: 'Get readlist poster image',
      tags: ['Readlist Poster'],
    }),
    validator('param', v.object({ id: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteUserUploadedReadListThumbnail',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete readlist poster',
      tags: ['Readlist Poster'],
    }),
    validator('param', v.object({ id: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId/selected',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'markReadListThumbnailSelected',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark readlist poster as selected',
      tags: ['Readlist Poster'],
    }),
    validator('param', v.object({ id: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/releases',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getReleases',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ReleaseDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List releases',
      tags: ['Releases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series',
    describeRoute({
      deprecated: true,
      description: 'Use POST /api/v1/series/list instead. Deprecated since 1.19.0.',
      operationId: 'getSeriesDeprecated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSeriesDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List series',
      tags: ['Series', 'Deprecated'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
          read_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          publisher: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          language: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          genre: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tag: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          age_rating: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          release_year: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sharing_label: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          complete: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          oneshot: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search_regex: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          author: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/alphabetical-groups',
    describeRoute({
      deprecated: true,
      description:
        'Use POST /api/v1/series/list/alphabetical-groups instead. Deprecated since 1.19.0.',
      operationId: 'getSeriesAlphabeticalGroupsDeprecated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GroupCountDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List series groups',
      tags: ['Series', 'Deprecated'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
          read_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          publisher: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          language: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          genre: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tag: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          age_rating: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          release_year: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sharing_label: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          complete: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          oneshot: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search_regex: v.string(),
          author: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/latest',
    describeRoute({
      description: 'Return recently added or updated series.',
      operationId: 'getSeriesLatest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSeriesDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List latest series',
      tags: ['Series'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          oneshot: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/list',
    describeRoute({
      operationId: 'getSeries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSeriesDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List series',
      tags: ['Series'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', SeriesSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/list/alphabetical-groups',
    describeRoute({
      description: 'List series grouped by the first character of their sort title.',
      operationId: 'getSeriesAlphabeticalGroups',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(GroupCountDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List series groups',
      tags: ['Series'],
    }),
    validator('json', SeriesSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/new',
    describeRoute({
      description: 'Return newly added series.',
      operationId: 'getSeriesNew',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSeriesDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List new series',
      tags: ['Series'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          oneshot: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/release-dates',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/series/release-years instead. Deprecated since 1.26.0',
      operationId: 'getSeriesReleaseDates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List series release dates',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/updated',
    describeRoute({
      description: 'Return recently updated series, but not newly added ones.',
      operationId: 'getSeriesUpdated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageSeriesDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List updated series',
      tags: ['Series'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          oneshot: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId',
    describeRoute({
      operationId: 'getSeriesById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SeriesDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get series details',
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/:seriesId/analyze',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'seriesAnalyze',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Analyze series',
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/books',
    describeRoute({
      deprecated: true,
      description: 'Use POST /api/v1/books/list instead. Deprecated since 1.19.0.',
      operationId: 'getBooksBySeriesId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List series' books",
      tags: ['Series', 'Deprecated'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          media_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
          read_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          tag: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          author: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/collections',
    describeRoute({
      operationId: 'getCollectionsBySeriesId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CollectionDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "List series' collections",
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/file',
    describeRoute({
      description: 'Download the whole series as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
      operationId: 'downloadSeriesAsZip',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StreamingResponseBodySchema) },
            'application/octet-stream': { schema: resolver(StreamingResponseBodySchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Download series',
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/series/:seriesId/file',
    describeRoute({
      description: "Delete all of the series' books files on disk.\n\nRequired role: **ADMIN**",
      operationId: 'deleteSeriesFile',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete series files',
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/series/:seriesId/metadata',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'updateSeriesMetadata',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update series metadata',
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    validator('json', SeriesMetadataUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/:seriesId/metadata/refresh',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'seriesRefreshMetadata',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Refresh series metadata',
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/:seriesId/read-progress',
    describeRoute({
      description: 'Mark all book for series as read',
      operationId: 'markSeriesAsRead',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark series as read',
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/series/:seriesId/read-progress',
    describeRoute({
      description: 'Mark all book for series as unread',
      operationId: 'markSeriesAsUnread',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark series as unread',
      tags: ['Series'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/thumbnail',
    describeRoute({
      operationId: 'getSeriesThumbnail',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: "Get series' poster image",
      tags: ['Series Poster'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/thumbnails',
    describeRoute({
      operationId: 'getSeriesThumbnails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ThumbnailSeriesDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List series posters',
      tags: ['Series Poster'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/:seriesId/thumbnails',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'addUserUploadedSeriesThumbnail',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThumbnailSeriesDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Add series poster',
      tags: ['Series Poster'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          selected: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('form', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId',
    describeRoute({
      operationId: 'getSeriesThumbnailById',
      responses: {
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
          },
          description: 'default response',
        },
      },
      summary: 'Get series poster image',
      tags: ['Series Poster'],
    }),
    validator('param', v.object({ seriesId: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteUserUploadedSeriesThumbnail',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete series poster',
      tags: ['Series Poster'],
    }),
    validator('param', v.object({ seriesId: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId/selected',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'markSeriesThumbnailSelected',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Mark series poster as selected',
      tags: ['Series Poster'],
    }),
    validator('param', v.object({ seriesId: v.string(), thumbnailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/settings',
    describeRoute({
      operationId: 'getServerSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve server settings',
      tags: ['Server settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/settings',
    describeRoute({
      description: "You can omit fields you don't want to update\n\nRequired role: **ADMIN**",
      operationId: 'updateServerSettings',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update server settings',
      tags: ['Server settings'],
    }),
    validator('json', SettingsUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sharing-labels',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/sharing-labels instead. Deprecated since 1.26.0',
      operationId: 'getSharingLabels_1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List sharing labels',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/syncpoints/me',
    describeRoute({
      description:
        'If an API Key ID is passed, deletes only the sync points associated with that API Key. Deleting sync points will allow a Kobo to sync from scratch upon the next sync.',
      operationId: 'deleteSyncPointsForCurrentUser',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete all sync points',
      tags: ['Sync points'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          key_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
      operationId: 'getTags_1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List tags',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/book',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
      operationId: 'getBookTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List book tags',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          series_id: v.string(),
          readlist_id: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/series',
    describeRoute({
      deprecated: true,
      description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
      operationId: 'getSeriesTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.array(v.string()),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List series tags',
      tags: ['Deprecated', 'Referential metadata'],
    }),
    validator('query', v.partial(v.object({ library_id: v.string(), collection_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tasks',
    describeRoute({
      description: 'Cancel all tasks queued\n\nRequired role: **ADMIN**',
      operationId: 'emptyTaskQueue',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Clear task queue',
      tags: ['Tasks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/transient-books',
    describeRoute({
      description: 'Scan provided folder for transient books.\n\nRequired role: **ADMIN**',
      operationId: 'scanTransientBooks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TransientBookDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Scan folder for transient books',
      tags: ['Import'],
    }),
    validator('json', ScanRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/transient-books/:id/analyze',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'analyzeTransientBook',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransientBookDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Analyze transient book',
      tags: ['Import'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/transient-books/:id/pages/:pageNumber',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getPageByTransientBookId',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get transient book page',
      tags: ['Import'],
    }),
    validator(
      'param',
      v.object({
        id: v.string(),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/age-ratings',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getAgeRatings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageIntegerSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List age ratings',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/authors',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getAuthors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageAuthorDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List authors',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          role: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/authors/names',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getAuthorsNames',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List authors names',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          role: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/authors/roles',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getAuthorsRoles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List authors roles',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/genres',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getGenres',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List genres',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/languages',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getLanguages',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List languages',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/publishers',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getPublishers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List publishers',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/series/release-years',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getSeriesReleaseYears',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List series release years',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/series/:seriesId/read-progress/tachiyomi',
    describeRoute({
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
      operationId: 'getMihonReadProgressBySeriesId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TachiyomiReadProgressV2DtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Get series read progress (Mihon)',
      tags: ['Mihon'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/series/:seriesId/read-progress/tachiyomi',
    describeRoute({
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
      operationId: 'updateMihonReadProgressBySeriesId',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update series read progress (Mihon)',
      tags: ['Mihon'],
    }),
    validator('param', v.object({ seriesId: v.string() })),
    validator('json', TachiyomiReadProgressUpdateV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sharing-labels',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getSharingLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List sharing labels',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List tags',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          include: v.picklist(['SERIES', 'BOOK', 'BOTH']),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(UserDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List users',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'addUser',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserDtoSchema) } },
          description: 'Created',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create user',
      tags: ['Users'],
    }),
    validator('json', UserCreationDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/authentication-activity',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getAuthenticationActivity',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PageAuthenticationActivityDtoSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve authentication activity',
      tags: ['Users'],
    }),
    validator(
      'query',
      v.object({
        unpaged: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me',
    describeRoute({
      operationId: 'getCurrentUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve current user',
      tags: ['Current user'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'remember-me': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me/api-keys',
    describeRoute({
      operationId: 'getApiKeysForCurrentUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ApiKeyDtoSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve API keys',
      tags: ['API Keys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/users/me/api-keys',
    describeRoute({
      operationId: 'createApiKeyForCurrentUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create API key',
      tags: ['API Keys'],
    }),
    validator('json', ApiKeyRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/me/api-keys/:keyId',
    describeRoute({
      operationId: 'deleteApiKeyByKeyId',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete API key',
      tags: ['API Keys'],
    }),
    validator('param', v.object({ keyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me/authentication-activity',
    describeRoute({
      operationId: 'getAuthenticationActivityForCurrentUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PageAuthenticationActivityDtoSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve authentication activity for the current user',
      tags: ['Current user'],
    }),
    validator(
      'query',
      v.object({
        unpaged: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/me/password',
    describeRoute({
      operationId: 'updatePasswordForCurrentUser',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "Update current user's password",
      tags: ['Current user'],
    }),
    validator('json', PasswordUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/users/:id',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'deleteUserById',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Delete user',
      tags: ['Users'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/:id',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'updateUserById',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update user',
      tags: ['Users'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', UserUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:id/authentication-activity/latest',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'getLatestAuthenticationActivityByUserId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticationActivityDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve latest authentication activity for a user',
      tags: ['Users'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ apikey_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/:id/password',
    describeRoute({
      description: 'Required role: **ADMIN**',
      operationId: 'updatePasswordByUserId',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: "Update user's password",
      tags: ['Users'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', PasswordUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/notable-entities',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getNotableEntities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageResponseNotableEntityDtoSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List notable entities',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          kind: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/notable-entities/kinds',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getNotableEntitiesKinds',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageResponseStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List notable entities kinds',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/notable-entities/names',
    describeRoute({
      description: 'Can be filtered by various criteria',
      operationId: 'getNotableEntitiesNames',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageResponseStringSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(ValidationErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List notable entities names',
      tags: ['Referential metadata'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          kind: v.string(),
          library_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
