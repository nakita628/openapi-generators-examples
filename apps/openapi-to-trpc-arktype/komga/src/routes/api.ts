import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgeRestrictionUpdateDtoSchema,
  AlternateTitleUpdateDtoSchema,
  ApiKeyDtoSchema,
  ApiKeyRequestDtoSchema,
  AuthenticationActivityDtoSchema,
  AuthorDtoSchema,
  AuthorUpdateDtoSchema,
  BookDtoSchema,
  BookImportBatchDtoSchema,
  BookMetadataUpdateDtoSchema,
  ClaimStatusSchema,
  ClientSettingDtoSchema,
  ClientSettingGlobalUpdateDtoSchema,
  ClientSettingUserUpdateDtoSchema,
  CollectionCreationDtoSchema,
  CollectionDtoSchema,
  DirectoryListingDtoSchema,
  DirectoryRequestDtoSchema,
  GroupCountDtoSchema,
  JsonFeedDtoSchema,
  LibraryCreationDtoSchema,
  LibraryDtoSchema,
  NotableEntityUpdateDtoSchema,
  OAuth2ClientDtoSchema,
  PageAuthenticationActivityDtoSchema,
  PageAuthorDtoSchema,
  PageBookDtoSchema,
  PageCollectionDtoSchema,
  PageDtoSchema,
  PageHashCreationDtoSchema,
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
  R2DeviceSchema,
  R2LocatorSchema,
  R2PositionsSchema,
  R2ProgressionSchema,
  ReadListCreationDtoSchema,
  ReadListDtoSchema,
  ReadListRequestMatchDtoSchema,
  ReleaseDtoSchema,
  ScanRequestDtoSchema,
  SearchConditionBookSchema,
  SearchConditionSeriesSchema,
  SeriesDtoSchema,
  SeriesSearchSchema,
  SettingsDtoSchema,
  SettingsUpdateDtoSchema,
  SharedLibrariesUpdateDtoSchema,
  StreamingResponseBodySchema,
  TachiyomiReadProgressDtoSchema,
  TachiyomiReadProgressV2DtoSchema,
  ThumbnailBookDtoSchema,
  ThumbnailReadListDtoSchema,
  ThumbnailSeriesCollectionDtoSchema,
  ThumbnailSeriesDtoSchema,
  TransientBookDtoSchema,
  UserCreationDtoSchema,
  UserDtoSchema,
  WPPublicationDtoSchema,
  WebLinkUpdateDtoSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLogout: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AgeRatings: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': 'string',
      }),
    )
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Announcements: t.procedure.output(JsonFeedDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Announcements: t.procedure
    .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Authors: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': 'string',
        'collection_id?': 'string',
        'series_id?': 'string',
      }),
    )
    .output(type(AuthorDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorsNames: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorsRoles: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Books: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': 'string[]',
        'media_status?': type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
        'read_status?': type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
        'released_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'tag?': 'string[]',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksDuplicates: t.procedure
    .input(
      type({
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksImport: t.procedure.input(BookImportBatchDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksLatest: t.procedure
    .input(type({ 'unpaged?': 'boolean', 'page?': 'number.integer', 'size?': 'number.integer' }))
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksList: t.procedure
    .input(
      type({
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
        'condition?': SearchConditionBookSchema,
        'fullTextSearch?': 'string',
      }),
    )
    .output(PageBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksMetadata: t.procedure
    .input(
      type({ '[string]': BookMetadataUpdateDtoSchema }).describe(
        "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksOndeck: t.procedure
    .input(
      type({ 'library_id?': 'string[]', 'page?': 'number.integer', 'size?': 'number.integer' }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksThumbnails: t.procedure
    .input(type({ 'for_bigger_result_only?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookId: t.procedure
    .input(type({ bookId: 'string' }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdAnalyze: t.procedure.input(type({ bookId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdFile: t.procedure
    .input(type({ bookId: 'string' }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdFile: t.procedure.input(type({ bookId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdFile: t.procedure
    .input(type({ bookId: 'string' }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifest: t.procedure
    .input(type({ bookId: 'string' }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestDivina: t.procedure
    .input(type({ bookId: 'string' }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestEpub: t.procedure
    .input(type({ bookId: 'string' }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestPdf: t.procedure
    .input(type({ bookId: 'string' }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksBookIdMetadata: t.procedure
    .input(
      type({
        bookId: 'string',
        'authors?': type(AuthorUpdateDtoSchema).array(),
        'authorsLock?': 'boolean',
        'isbn?': 'string',
        'isbnLock?': 'boolean',
        'links?': type(WebLinkUpdateDtoSchema).array(),
        'linksLock?': 'boolean',
        'notableEntities?': type(NotableEntityUpdateDtoSchema).array(),
        'notableEntitiesLock?': 'boolean',
        'number?': 'string',
        'numberLock?': 'boolean',
        'numberSort?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'numberSortLock?': 'boolean',
        'releaseDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'releaseDateLock?': 'boolean',
        'summary?': 'string',
        'summaryLock?': 'boolean',
        'tags?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tagsLock?': 'boolean',
        'title?': 'string',
        'titleLock?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdMetadataRefresh: t.procedure
    .input(type({ bookId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdNext: t.procedure
    .input(type({ bookId: 'string' }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPages: t.procedure
    .input(type({ bookId: 'string' }))
    .output(type(PageDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumber: t.procedure
    .input(
      type({
        bookId: 'string',
        pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'convert?': "'jpeg' | 'png'",
        'zero_based?': 'boolean',
        'contentNegotiation?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumberRaw: t.procedure
    .input(
      type({
        bookId: 'string',
        pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumberThumbnail: t.procedure
    .input(
      type({
        bookId: 'string',
        pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPositions: t.procedure
    .input(type({ bookId: 'string' }))
    .output(R2PositionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPrevious: t.procedure
    .input(type({ bookId: 'string' }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdProgression: t.procedure
    .input(type({ bookId: 'string' }))
    .output(R2ProgressionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksBookIdProgression: t.procedure
    .input(
      type({
        bookId: 'string',
        device: R2DeviceSchema,
        locator: R2LocatorSchema,
        modified: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdReadProgress: t.procedure.input(type({ bookId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1BooksBookIdReadProgress: t.procedure
    .input(
      type({
        bookId: 'string',
        'completed?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdReadlists: t.procedure
    .input(type({ bookId: 'string' }))
    .output(type(ReadListDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdResourceResource: t.procedure
    .input(type({ bookId: 'string', resource: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnail: t.procedure.input(type({ bookId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdThumbnails: t.procedure
    .input(type({ bookId: 'string' }))
    .output(type(ThumbnailBookDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdThumbnails: t.procedure
    .input(type({ bookId: 'string', 'selected?': 'boolean' }))
    .output(ThumbnailBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnailsThumbnailId: t.procedure
    .input(type({ bookId: 'string', thumbnailId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdThumbnailsThumbnailId: t.procedure
    .input(type({ bookId: 'string', thumbnailId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksBookIdThumbnailsThumbnailIdSelected: t.procedure
    .input(type({ bookId: 'string', thumbnailId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Claim: t.procedure.output(ClaimStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Claim: t.procedure.output(UserDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ClientSettingsGlobal: t.procedure
    .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ClientSettingsGlobal: t.procedure
    .input(type({ '[string]': ClientSettingGlobalUpdateDtoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientSettingsGlobalList: t.procedure
    .output(type({ '[string]': ClientSettingDtoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientSettingsUser: t.procedure
    .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ClientSettingsUser: t.procedure
    .input(type({ '[string]': ClientSettingUserUpdateDtoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientSettingsUserList: t.procedure
    .output(type({ '[string]': ClientSettingDtoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Collections: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': 'string[]',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(PageCollectionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Collections: t.procedure
    .input(CollectionCreationDtoSchema)
    .output(CollectionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(CollectionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1CollectionsId: t.procedure
    .input(
      type({ id: 'string', 'name?': 'string', 'ordered?': 'boolean', 'seriesIds?': 'string[]' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdSeries: t.procedure
    .input(
      type({
        id: 'string',
        'library_id?': 'string[]',
        'status?': type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
        'read_status?': type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
        'publisher?': 'string[]',
        'language?': 'string[]',
        'genre?': 'string[]',
        'tag?': 'string[]',
        'age_rating?': 'string[]',
        'release_year?': 'string[]',
        'deleted?': 'boolean',
        'complete?': 'boolean',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'author?': 'string[]',
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnail: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CollectionsIdThumbnails: t.procedure
    .input(type({ id: 'string' }))
    .output(type(ThumbnailSeriesCollectionDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CollectionsIdThumbnails: t.procedure
    .input(type({ id: 'string', 'selected?': 'boolean' }))
    .output(ThumbnailSeriesCollectionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnailsThumbnailId: t.procedure
    .input(type({ id: 'string', thumbnailId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsIdThumbnailsThumbnailId: t.procedure
    .input(type({ id: 'string', thumbnailId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CollectionsIdThumbnailsThumbnailIdSelected: t.procedure
    .input(type({ id: 'string', thumbnailId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Filesystem: t.procedure
    .input(DirectoryRequestDtoSchema)
    .output(DirectoryListingDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsFamilies: t.procedure
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsResourceFontFamilyCss: t.procedure
    .input(type({ fontFamily: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsResourceFontFamilyFontFile: t.procedure
    .input(type({ fontFamily: 'string', fontFile: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Genres: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': 'string',
      }),
    )
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1History: t.procedure
    .input(type({ 'page?': 'number.integer', 'size?': 'number.integer', 'sort?': 'string[]' }))
    .output(PageHistoricalEventDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Languages: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': 'string',
      }),
    )
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Libraries: t.procedure.output(type(LibraryDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Libraries: t.procedure
    .input(LibraryCreationDtoSchema)
    .output(LibraryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LibrariesLibraryId: t.procedure
    .input(type({ libraryId: 'string' }))
    .output(LibraryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LibrariesLibraryId: t.procedure
    .input(
      type({
        libraryId: 'string',
        'analyzeDimensions?': 'boolean',
        'convertToCbz?': 'boolean',
        'emptyTrashAfterScan?': 'boolean',
        'hashFiles?': 'boolean',
        'hashKoreader?': 'boolean',
        'hashPages?': 'boolean',
        'importBarcodeIsbn?': 'boolean',
        'importComicInfoBook?': 'boolean',
        'importComicInfoCollection?': 'boolean',
        'importComicInfoReadList?': 'boolean',
        'importComicInfoSeries?': 'boolean',
        'importComicInfoSeriesAppendVolume?': 'boolean',
        'importEpubBook?': 'boolean',
        'importEpubSeries?': 'boolean',
        'importLocalArtwork?': 'boolean',
        'importMylarSeries?': 'boolean',
        'name?': 'string',
        'oneshotsDirectory?': 'string',
        'repairExtensions?': 'boolean',
        'root?': 'string',
        'scanCbx?': 'boolean',
        'scanDirectoryExclusions?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'scanEpub?': 'boolean',
        'scanForceModifiedTime?': 'boolean',
        'scanInterval?': "'DISABLED' | 'HOURLY' | 'EVERY_6H' | 'EVERY_12H' | 'DAILY' | 'WEEKLY'",
        'scanOnStartup?': 'boolean',
        'scanPdf?': 'boolean',
        'seriesCover?': "'FIRST' | 'FIRST_UNREAD_OR_FIRST' | 'FIRST_UNREAD_OR_LAST' | 'LAST'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LibrariesLibraryId: t.procedure.input(type({ libraryId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1LibrariesLibraryId: t.procedure
    .input(
      type({
        libraryId: 'string',
        'analyzeDimensions?': 'boolean',
        'convertToCbz?': 'boolean',
        'emptyTrashAfterScan?': 'boolean',
        'hashFiles?': 'boolean',
        'hashKoreader?': 'boolean',
        'hashPages?': 'boolean',
        'importBarcodeIsbn?': 'boolean',
        'importComicInfoBook?': 'boolean',
        'importComicInfoCollection?': 'boolean',
        'importComicInfoReadList?': 'boolean',
        'importComicInfoSeries?': 'boolean',
        'importComicInfoSeriesAppendVolume?': 'boolean',
        'importEpubBook?': 'boolean',
        'importEpubSeries?': 'boolean',
        'importLocalArtwork?': 'boolean',
        'importMylarSeries?': 'boolean',
        'name?': 'string',
        'oneshotsDirectory?': 'string',
        'repairExtensions?': 'boolean',
        'root?': 'string',
        'scanCbx?': 'boolean',
        'scanDirectoryExclusions?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'scanEpub?': 'boolean',
        'scanForceModifiedTime?': 'boolean',
        'scanInterval?': "'DISABLED' | 'HOURLY' | 'EVERY_6H' | 'EVERY_12H' | 'DAILY' | 'WEEKLY'",
        'scanOnStartup?': 'boolean',
        'scanPdf?': 'boolean',
        'seriesCover?': "'FIRST' | 'FIRST_UNREAD_OR_FIRST' | 'FIRST_UNREAD_OR_LAST' | 'LAST'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdAnalyze: t.procedure
    .input(type({ libraryId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdEmptyTrash: t.procedure
    .input(type({ libraryId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdMetadataRefresh: t.procedure
    .input(type({ libraryId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdScan: t.procedure
    .input(type({ libraryId: 'string', 'deep?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LoginSetCookie: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Oauth2Providers: t.procedure.output(type(OAuth2ClientDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PageHashes: t.procedure
    .input(
      type({
        'action?': type("'DELETE_AUTO' | 'DELETE_MANUAL' | 'IGNORE'").array(),
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(PagePageHashKnownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PageHashes: t.procedure.input(PageHashCreationDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PageHashesUnknown: t.procedure
    .input(type({ 'page?': 'number.integer', 'size?': 'number.integer', 'sort?': 'string[]' }))
    .output(PagePageHashUnknownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesUnknownPageHashThumbnail: t.procedure
    .input(
      type({
        pageHash: 'string',
        'resize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesPageHash: t.procedure
    .input(
      type({
        pageHash: 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(PagePageHashMatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PageHashesPageHashDeleteAll: t.procedure
    .input(type({ pageHash: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PageHashesPageHashDeleteMatch: t.procedure
    .input(
      type({
        pageHash: 'string',
        bookId: 'string',
        fileName: 'string',
        fileSize: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mediaType: 'string',
        pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        url: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesPageHashThumbnail: t.procedure.input(type({ pageHash: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Publishers: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': 'string',
      }),
    )
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Readlists: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': 'string[]',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(PageReadListDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Readlists: t.procedure
    .input(ReadListCreationDtoSchema)
    .output(ReadListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReadlistsMatchComicrack: t.procedure
    .output(ReadListRequestMatchDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ReadListDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReadlistsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1ReadlistsId: t.procedure
    .input(
      type({
        id: 'string',
        'bookIds?': 'string[]',
        'name?': 'string',
        'ordered?': 'boolean',
        'summary?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooks: t.procedure
    .input(
      type({
        id: 'string',
        'library_id?': 'string[]',
        'read_status?': type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
        'tag?': 'string[]',
        'media_status?': type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
        'deleted?': 'boolean',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'author?': 'string[]',
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooksBookIdNext: t.procedure
    .input(type({ id: 'string', bookId: 'string' }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooksBookIdPrevious: t.procedure
    .input(type({ id: 'string', bookId: 'string' }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdFile: t.procedure
    .input(type({ id: 'string' }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdReadProgressTachiyomi: t.procedure
    .input(type({ id: 'string' }))
    .output(TachiyomiReadProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReadlistsIdReadProgressTachiyomi: t.procedure
    .input(
      type({
        id: 'string',
        lastBookRead: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnail: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ReadlistsIdThumbnails: t.procedure
    .input(type({ id: 'string' }))
    .output(type(ThumbnailReadListDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReadlistsIdThumbnails: t.procedure
    .input(type({ id: 'string', 'selected?': 'boolean' }))
    .output(ThumbnailReadListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnailsThumbnailId: t.procedure
    .input(type({ id: 'string', thumbnailId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReadlistsIdThumbnailsThumbnailId: t.procedure
    .input(type({ id: 'string', thumbnailId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReadlistsIdThumbnailsThumbnailIdSelected: t.procedure
    .input(type({ id: 'string', thumbnailId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Releases: t.procedure.output(type(ReleaseDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Series: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': 'string[]',
        'collection_id?': 'string[]',
        'status?': type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
        'read_status?': type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
        'publisher?': 'string[]',
        'language?': 'string[]',
        'genre?': 'string[]',
        'tag?': 'string[]',
        'age_rating?': 'string[]',
        'release_year?': 'string[]',
        'sharing_label?': 'string[]',
        'deleted?': 'boolean',
        'complete?': 'boolean',
        'oneshot?': 'boolean',
        'unpaged?': 'boolean',
        'search_regex?': 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
        'author?': 'string[]',
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesAlphabeticalGroups: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': 'string[]',
        'collection_id?': 'string[]',
        'status?': type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
        'read_status?': type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
        'publisher?': 'string[]',
        'language?': 'string[]',
        'genre?': 'string[]',
        'tag?': 'string[]',
        'age_rating?': 'string[]',
        'release_year?': 'string[]',
        'sharing_label?': 'string[]',
        'deleted?': 'boolean',
        'complete?': 'boolean',
        'oneshot?': 'boolean',
        'search_regex?': 'string',
        'author?': 'string[]',
      }),
    )
    .output(type(GroupCountDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesLatest: t.procedure
    .input(
      type({
        'library_id?': 'string[]',
        'deleted?': 'boolean',
        'oneshot?': 'boolean',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesList: t.procedure
    .input(
      type({
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
        'condition?': SearchConditionSeriesSchema,
        'fullTextSearch?': 'string',
      }),
    )
    .output(PageSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesListAlphabeticalGroups: t.procedure
    .input(SeriesSearchSchema)
    .output(type(GroupCountDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesNew: t.procedure
    .input(
      type({
        'library_id?': 'string[]',
        'deleted?': 'boolean',
        'oneshot?': 'boolean',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesReleaseDates: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': 'string',
      }),
    )
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesUpdated: t.procedure
    .input(
      type({
        'library_id?': 'string[]',
        'deleted?': 'boolean',
        'oneshot?': 'boolean',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesId: t.procedure
    .input(type({ seriesId: 'string' }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdAnalyze: t.procedure.input(type({ seriesId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SeriesSeriesIdBooks: t.procedure
    .input(
      type({
        seriesId: 'string',
        'media_status?': type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
        'read_status?': type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
        'tag?': 'string[]',
        'deleted?': 'boolean',
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
        'author?': 'string[]',
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdCollections: t.procedure
    .input(type({ seriesId: 'string' }))
    .output(type(CollectionDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdFile: t.procedure
    .input(type({ seriesId: 'string' }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdFile: t.procedure.input(type({ seriesId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1SeriesSeriesIdMetadata: t.procedure
    .input(
      type({
        seriesId: 'string',
        'ageRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ageRatingLock?': 'boolean',
        'alternateTitles?': type(AlternateTitleUpdateDtoSchema).array(),
        'alternateTitlesLock?': 'boolean',
        'genres?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'genresLock?': 'boolean',
        'language?': 'string',
        'languageLock?': 'boolean',
        'links?': type(WebLinkUpdateDtoSchema).array(),
        'linksLock?': 'boolean',
        'publisher?': 'string',
        'publisherLock?': 'boolean',
        'readingDirection?': "'LEFT_TO_RIGHT' | 'RIGHT_TO_LEFT' | 'VERTICAL' | 'WEBTOON'",
        'readingDirectionLock?': 'boolean',
        'sharingLabels?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'sharingLabelsLock?': 'boolean',
        'status?': "'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'",
        'statusLock?': 'boolean',
        'summary?': 'string',
        'summaryLock?': 'boolean',
        'tags?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tagsLock?': 'boolean',
        'title?': 'string',
        'titleLock?': 'boolean',
        'titleSort?': 'string',
        'titleSortLock?': 'boolean',
        'totalBookCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'totalBookCountLock?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdMetadataRefresh: t.procedure
    .input(type({ seriesId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdReadProgress: t.procedure
    .input(type({ seriesId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdReadProgress: t.procedure
    .input(type({ seriesId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnail: t.procedure.input(type({ seriesId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SeriesSeriesIdThumbnails: t.procedure
    .input(type({ seriesId: 'string' }))
    .output(type(ThumbnailSeriesDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdThumbnails: t.procedure
    .input(type({ seriesId: 'string', 'selected?': 'boolean' }))
    .output(ThumbnailSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnailsThumbnailId: t.procedure
    .input(type({ seriesId: 'string', thumbnailId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdThumbnailsThumbnailId: t.procedure
    .input(type({ seriesId: 'string', thumbnailId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelected: t.procedure
    .input(type({ seriesId: 'string', thumbnailId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Settings: t.procedure.output(SettingsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1Settings: t.procedure.input(SettingsUpdateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SharingLabels: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': 'string',
      }),
    )
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SyncpointsMe: t.procedure.input(type({ 'key_id?': 'string[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Tags: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': 'string',
      }),
    )
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsBook: t.procedure
    .input(
      type({
        'series_id?': 'string',
        'readlist_id?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsSeries: t.procedure
    .input(type({ 'library_id?': 'string', 'collection_id?': 'string' }))
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Tasks: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TransientBooks: t.procedure
    .input(ScanRequestDtoSchema)
    .output(type(TransientBookDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TransientBooksIdAnalyze: t.procedure
    .input(type({ id: 'string' }))
    .output(TransientBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TransientBooksIdPagesPageNumber: t.procedure
    .input(
      type({
        id: 'string',
        pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgeRatings: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageIntegerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Authors: t.procedure
    .input(
      type({
        'search?': 'string',
        'role?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'series_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'readlist_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageAuthorDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorsNames: t.procedure
    .input(
      type({
        'search?': 'string',
        'role?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'series_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'readlist_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorsRoles: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'series_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'readlist_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Genres: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Languages: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Publishers: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SeriesReleaseYears: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SeriesSeriesIdReadProgressTachiyomi: t.procedure
    .input(type({ seriesId: 'string' }))
    .output(TachiyomiReadProgressV2DtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SeriesSeriesIdReadProgressTachiyomi: t.procedure
    .input(
      type({
        seriesId: 'string',
        lastBookNumberSortRead: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingLabels: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      type({
        'search?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'series_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'readlist_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'include?': "'SERIES' | 'BOOK' | 'BOTH'",
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure.output(type(UserDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Users: t.procedure
    .input(UserCreationDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersAuthenticationActivity: t.procedure
    .input(
      type({
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(PageAuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMe: t.procedure
    .input(type({ 'remember-me?': 'boolean' }))
    .output(UserDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeApiKeys: t.procedure.output(type(ApiKeyDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2UsersMeApiKeys: t.procedure
    .input(ApiKeyRequestDtoSchema)
    .output(ApiKeyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersMeApiKeysKeyId: t.procedure.input(type({ keyId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeAuthenticationActivity: t.procedure
    .input(
      type({
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
        'sort?': 'string[]',
      }),
    )
    .output(PageAuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersMePassword: t.procedure.input(PasswordUpdateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2UsersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2UsersId: t.procedure
    .input(
      type({
        id: 'string',
        'ageRestriction?': AgeRestrictionUpdateDtoSchema,
        'labelsAllow?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'labelsExclude?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'roles?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'sharedLibraries?': SharedLibrariesUpdateDtoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdAuthenticationActivityLatest: t.procedure
    .input(type({ id: 'string', 'apikey_id?': 'string' }))
    .output(AuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersIdPassword: t.procedure
    .input(
      type({
        id: 'string',
        password: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntities: t.procedure
    .input(
      type({
        'search?': 'string',
        'kind?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'series_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'readlist_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageResponseNotableEntityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntitiesKinds: t.procedure
    .input(
      type({
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'series_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'readlist_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageResponseStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntitiesNames: t.procedure
    .input(
      type({
        'search?': 'string',
        'kind?': 'string',
        'library_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'collection_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'series_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'readlist_id?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unpaged?': 'boolean',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(PageResponseStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
