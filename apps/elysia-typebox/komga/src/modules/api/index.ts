import { Elysia, t } from 'elysia'
import {
  AgeRestrictionDtoSchema,
  AgeRestrictionUpdateDtoSchema,
  AlternateTitleDtoSchema,
  AlternateTitleUpdateDtoSchema,
  ApiKeyDtoSchema,
  ApiKeyRequestDtoSchema,
  AuthenticationActivityDtoSchema,
  AuthorDtoSchema,
  AuthorUpdateDtoSchema,
  BookDtoSchema,
  BookImportBatchDtoSchema,
  BookImportDtoSchema,
  BookMetadataAggregationDtoSchema,
  BookMetadataDtoSchema,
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
  HistoricalEventDtoSchema,
  ItemAuthorDtoSchema,
  ItemDtoSchema,
  JsonFeedDtoSchema,
  KomgaExtensionDtoSchema,
  LibraryCreationDtoSchema,
  LibraryDtoSchema,
  LibraryUpdateDtoSchema,
  LocationSchema,
  MediaDtoSchema,
  MediaTypeSchema,
  NotableEntityDtoSchema,
  NotableEntityUpdateDtoSchema,
  OAuth2ClientDtoSchema,
  PageAuthenticationActivityDtoSchema,
  PageAuthorDtoSchema,
  PageBookDtoSchema,
  PageCollectionDtoSchema,
  PageDtoSchema,
  PageHashCreationDtoSchema,
  PageHashKnownDtoSchema,
  PageHashMatchDtoSchema,
  PageHashUnknownDtoSchema,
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
  PageableObjectSchema,
  PasswordUpdateDtoSchema,
  PathDtoSchema,
  R2DeviceSchema,
  R2LocatorSchema,
  R2PositionsSchema,
  R2ProgressionSchema,
  ReadListCreationDtoSchema,
  ReadListDtoSchema,
  ReadListMatchDtoSchema,
  ReadListRequestBookDtoSchema,
  ReadListRequestBookMatchBookDtoSchema,
  ReadListRequestBookMatchDtoSchema,
  ReadListRequestBookMatchSeriesDtoSchema,
  ReadListRequestBookMatchesDtoSchema,
  ReadListRequestMatchDtoSchema,
  ReadListUpdateDtoSchema,
  ReadProgressDtoSchema,
  ReadProgressUpdateDtoSchema,
  ReleaseDtoSchema,
  ScanRequestDtoSchema,
  SearchConditionAgeRatingSchema,
  SearchConditionAllOfBookSchema,
  SearchConditionAllOfSeriesSchema,
  SearchConditionAnyOfBookSchema,
  SearchConditionAnyOfSeriesSchema,
  SearchConditionAuthorSchema,
  SearchConditionBookSchema,
  SearchConditionCollectionIdSchema,
  SearchConditionCompleteSchema,
  SearchConditionDeletedSchema,
  SearchConditionGenreSchema,
  SearchConditionLanguageSchema,
  SearchConditionLibraryIdSchema,
  SearchConditionMediaProfileSchema,
  SearchConditionMediaStatusSchema,
  SearchConditionNotableEntitySchema,
  SearchConditionNumberSortSchema,
  SearchConditionOneShotSchema,
  SearchConditionPosterSchema,
  SearchConditionPublisherSchema,
  SearchConditionReadListIdSchema,
  SearchConditionReadStatusSchema,
  SearchConditionReleaseDateSchema,
  SearchConditionSeriesSchema,
  SearchConditionSeriesIdSchema,
  SearchConditionSeriesStatusSchema,
  SearchConditionSharingLabelSchema,
  SearchConditionTagSchema,
  SearchConditionTitleSchema,
  SearchConditionTitleSortSchema,
  SearchOperatorAfterSchema,
  SearchOperatorBeforeSchema,
  SearchOperatorBeginsWithSchema,
  SearchOperatorBooleanSchema,
  SearchOperatorContainsSchema,
  SearchOperatorDateSchema,
  SearchOperatorDoesNotBeginWithSchema,
  SearchOperatorDoesNotContainSchema,
  SearchOperatorDoesNotEndWithSchema,
  SearchOperatorEndsWithSchema,
  SearchOperatorEqualityAuthorMatchSchema,
  SearchOperatorEqualityMediaProfileSchema,
  SearchOperatorEqualityNotableEntityMatchSchema,
  SearchOperatorEqualityNullableStringSchema,
  SearchOperatorEqualityPosterMatchSchema,
  SearchOperatorEqualityReadStatusSchema,
  SearchOperatorEqualityStatusSchema,
  SearchOperatorEqualityStringSchema,
  SearchOperatorGreaterThanSchema,
  SearchOperatorIsSchema,
  SearchOperatorIsFalseSchema,
  SearchOperatorIsInTheLastSchema,
  SearchOperatorIsNotSchema,
  SearchOperatorIsNotInTheLastSchema,
  SearchOperatorIsNotNullSchema,
  SearchOperatorIsNotNullTSchema,
  SearchOperatorIsNullSchema,
  SearchOperatorIsNullTSchema,
  SearchOperatorIsTrueSchema,
  SearchOperatorLessThanSchema,
  SearchOperatorNumericNullableIntegerSchema,
  SearchOperatorNumericTFloatSchema,
  SearchOperatorStringSchema,
  SeriesDtoSchema,
  SeriesMetadataDtoSchema,
  SeriesMetadataUpdateDtoSchema,
  SeriesSearchSchema,
  SettingMultiSourceIntegerSchema,
  SettingMultiSourceStringSchema,
  SettingsDtoSchema,
  SettingsUpdateDtoSchema,
  SharedLibrariesUpdateDtoSchema,
  SortObjectSchema,
  StreamingResponseBodySchema,
  TachiyomiReadProgressDtoSchema,
  TachiyomiReadProgressUpdateDtoSchema,
  TachiyomiReadProgressUpdateV2DtoSchema,
  TachiyomiReadProgressV2DtoSchema,
  TextSchema,
  ThumbnailBookDtoSchema,
  ThumbnailReadListDtoSchema,
  ThumbnailSeriesCollectionDtoSchema,
  ThumbnailSeriesDtoSchema,
  TransientBookDtoSchema,
  UserCreationDtoSchema,
  UserDtoSchema,
  UserUpdateDtoSchema,
  WPBelongsToDtoSchema,
  WPContributorDtoSchema,
  WPLinkDtoSchema,
  WPMetadataDtoSchema,
  WPPublicationDtoSchema,
  WebLinkDtoSchema,
  WebLinkUpdateDtoSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AgeRestrictionDto: AgeRestrictionDtoSchema,
    AgeRestrictionUpdateDto: AgeRestrictionUpdateDtoSchema,
    AlternateTitleDto: AlternateTitleDtoSchema,
    AlternateTitleUpdateDto: AlternateTitleUpdateDtoSchema,
    ApiKeyDto: ApiKeyDtoSchema,
    ApiKeyRequestDto: ApiKeyRequestDtoSchema,
    AuthenticationActivityDto: AuthenticationActivityDtoSchema,
    AuthorDto: AuthorDtoSchema,
    AuthorUpdateDto: AuthorUpdateDtoSchema,
    BookDto: BookDtoSchema,
    BookImportBatchDto: BookImportBatchDtoSchema,
    BookImportDto: BookImportDtoSchema,
    BookMetadataAggregationDto: BookMetadataAggregationDtoSchema,
    BookMetadataDto: BookMetadataDtoSchema,
    BookMetadataUpdateDto: BookMetadataUpdateDtoSchema,
    BookSearch: BookSearchSchema,
    ClaimStatus: ClaimStatusSchema,
    ClientSettingDto: ClientSettingDtoSchema,
    ClientSettingGlobalUpdateDto: ClientSettingGlobalUpdateDtoSchema,
    ClientSettingUserUpdateDto: ClientSettingUserUpdateDtoSchema,
    CollectionCreationDto: CollectionCreationDtoSchema,
    CollectionDto: CollectionDtoSchema,
    CollectionUpdateDto: CollectionUpdateDtoSchema,
    DirectoryListingDto: DirectoryListingDtoSchema,
    DirectoryRequestDto: DirectoryRequestDtoSchema,
    GroupCountDto: GroupCountDtoSchema,
    HistoricalEventDto: HistoricalEventDtoSchema,
    ItemAuthorDto: ItemAuthorDtoSchema,
    ItemDto: ItemDtoSchema,
    JsonFeedDto: JsonFeedDtoSchema,
    KomgaExtensionDto: KomgaExtensionDtoSchema,
    LibraryCreationDto: LibraryCreationDtoSchema,
    LibraryDto: LibraryDtoSchema,
    LibraryUpdateDto: LibraryUpdateDtoSchema,
    Location: LocationSchema,
    MediaDto: MediaDtoSchema,
    MediaType: MediaTypeSchema,
    NotableEntityDto: NotableEntityDtoSchema,
    NotableEntityUpdateDto: NotableEntityUpdateDtoSchema,
    OAuth2ClientDto: OAuth2ClientDtoSchema,
    PageAuthenticationActivityDto: PageAuthenticationActivityDtoSchema,
    PageAuthorDto: PageAuthorDtoSchema,
    PageBookDto: PageBookDtoSchema,
    PageCollectionDto: PageCollectionDtoSchema,
    PageDto: PageDtoSchema,
    PageHashCreationDto: PageHashCreationDtoSchema,
    PageHashKnownDto: PageHashKnownDtoSchema,
    PageHashMatchDto: PageHashMatchDtoSchema,
    PageHashUnknownDto: PageHashUnknownDtoSchema,
    PageHistoricalEventDto: PageHistoricalEventDtoSchema,
    PageInteger: PageIntegerSchema,
    PagePageHashKnownDto: PagePageHashKnownDtoSchema,
    PagePageHashMatchDto: PagePageHashMatchDtoSchema,
    PagePageHashUnknownDto: PagePageHashUnknownDtoSchema,
    PageReadListDto: PageReadListDtoSchema,
    PageResponseNotableEntityDto: PageResponseNotableEntityDtoSchema,
    PageResponseString: PageResponseStringSchema,
    PageSeriesDto: PageSeriesDtoSchema,
    PageString: PageStringSchema,
    PageableObject: PageableObjectSchema,
    PasswordUpdateDto: PasswordUpdateDtoSchema,
    PathDto: PathDtoSchema,
    R2Device: R2DeviceSchema,
    R2Locator: R2LocatorSchema,
    R2Positions: R2PositionsSchema,
    R2Progression: R2ProgressionSchema,
    ReadListCreationDto: ReadListCreationDtoSchema,
    ReadListDto: ReadListDtoSchema,
    ReadListMatchDto: ReadListMatchDtoSchema,
    ReadListRequestBookDto: ReadListRequestBookDtoSchema,
    ReadListRequestBookMatchBookDto: ReadListRequestBookMatchBookDtoSchema,
    ReadListRequestBookMatchDto: ReadListRequestBookMatchDtoSchema,
    ReadListRequestBookMatchSeriesDto: ReadListRequestBookMatchSeriesDtoSchema,
    ReadListRequestBookMatchesDto: ReadListRequestBookMatchesDtoSchema,
    ReadListRequestMatchDto: ReadListRequestMatchDtoSchema,
    ReadListUpdateDto: ReadListUpdateDtoSchema,
    ReadProgressDto: ReadProgressDtoSchema,
    ReadProgressUpdateDto: ReadProgressUpdateDtoSchema,
    ReleaseDto: ReleaseDtoSchema,
    ScanRequestDto: ScanRequestDtoSchema,
    SearchConditionAgeRating: SearchConditionAgeRatingSchema,
    SearchConditionAllOfBook: SearchConditionAllOfBookSchema,
    SearchConditionAllOfSeries: SearchConditionAllOfSeriesSchema,
    SearchConditionAnyOfBook: SearchConditionAnyOfBookSchema,
    SearchConditionAnyOfSeries: SearchConditionAnyOfSeriesSchema,
    SearchConditionAuthor: SearchConditionAuthorSchema,
    SearchConditionBook: SearchConditionBookSchema,
    SearchConditionCollectionId: SearchConditionCollectionIdSchema,
    SearchConditionComplete: SearchConditionCompleteSchema,
    SearchConditionDeleted: SearchConditionDeletedSchema,
    SearchConditionGenre: SearchConditionGenreSchema,
    SearchConditionLanguage: SearchConditionLanguageSchema,
    SearchConditionLibraryId: SearchConditionLibraryIdSchema,
    SearchConditionMediaProfile: SearchConditionMediaProfileSchema,
    SearchConditionMediaStatus: SearchConditionMediaStatusSchema,
    SearchConditionNotableEntity: SearchConditionNotableEntitySchema,
    SearchConditionNumberSort: SearchConditionNumberSortSchema,
    SearchConditionOneShot: SearchConditionOneShotSchema,
    SearchConditionPoster: SearchConditionPosterSchema,
    SearchConditionPublisher: SearchConditionPublisherSchema,
    SearchConditionReadListId: SearchConditionReadListIdSchema,
    SearchConditionReadStatus: SearchConditionReadStatusSchema,
    SearchConditionReleaseDate: SearchConditionReleaseDateSchema,
    SearchConditionSeries: SearchConditionSeriesSchema,
    SearchConditionSeriesId: SearchConditionSeriesIdSchema,
    SearchConditionSeriesStatus: SearchConditionSeriesStatusSchema,
    SearchConditionSharingLabel: SearchConditionSharingLabelSchema,
    SearchConditionTag: SearchConditionTagSchema,
    SearchConditionTitle: SearchConditionTitleSchema,
    SearchConditionTitleSort: SearchConditionTitleSortSchema,
    SearchOperatorAfter: SearchOperatorAfterSchema,
    SearchOperatorBefore: SearchOperatorBeforeSchema,
    SearchOperatorBeginsWith: SearchOperatorBeginsWithSchema,
    SearchOperatorBoolean: SearchOperatorBooleanSchema,
    SearchOperatorContains: SearchOperatorContainsSchema,
    SearchOperatorDate: SearchOperatorDateSchema,
    SearchOperatorDoesNotBeginWith: SearchOperatorDoesNotBeginWithSchema,
    SearchOperatorDoesNotContain: SearchOperatorDoesNotContainSchema,
    SearchOperatorDoesNotEndWith: SearchOperatorDoesNotEndWithSchema,
    SearchOperatorEndsWith: SearchOperatorEndsWithSchema,
    SearchOperatorEqualityAuthorMatch: SearchOperatorEqualityAuthorMatchSchema,
    SearchOperatorEqualityMediaProfile: SearchOperatorEqualityMediaProfileSchema,
    SearchOperatorEqualityNotableEntityMatch: SearchOperatorEqualityNotableEntityMatchSchema,
    SearchOperatorEqualityNullableString: SearchOperatorEqualityNullableStringSchema,
    SearchOperatorEqualityPosterMatch: SearchOperatorEqualityPosterMatchSchema,
    SearchOperatorEqualityReadStatus: SearchOperatorEqualityReadStatusSchema,
    SearchOperatorEqualityStatus: SearchOperatorEqualityStatusSchema,
    SearchOperatorEqualityString: SearchOperatorEqualityStringSchema,
    SearchOperatorGreaterThan: SearchOperatorGreaterThanSchema,
    SearchOperatorIs: SearchOperatorIsSchema,
    SearchOperatorIsFalse: SearchOperatorIsFalseSchema,
    SearchOperatorIsInTheLast: SearchOperatorIsInTheLastSchema,
    SearchOperatorIsNot: SearchOperatorIsNotSchema,
    SearchOperatorIsNotInTheLast: SearchOperatorIsNotInTheLastSchema,
    SearchOperatorIsNotNull: SearchOperatorIsNotNullSchema,
    SearchOperatorIsNotNullT: SearchOperatorIsNotNullTSchema,
    SearchOperatorIsNull: SearchOperatorIsNullSchema,
    SearchOperatorIsNullT: SearchOperatorIsNullTSchema,
    SearchOperatorIsTrue: SearchOperatorIsTrueSchema,
    SearchOperatorLessThan: SearchOperatorLessThanSchema,
    SearchOperatorNumericNullableInteger: SearchOperatorNumericNullableIntegerSchema,
    SearchOperatorNumericTFloat: SearchOperatorNumericTFloatSchema,
    SearchOperatorString: SearchOperatorStringSchema,
    SeriesDto: SeriesDtoSchema,
    SeriesMetadataDto: SeriesMetadataDtoSchema,
    SeriesMetadataUpdateDto: SeriesMetadataUpdateDtoSchema,
    SeriesSearch: SeriesSearchSchema,
    SettingMultiSourceInteger: SettingMultiSourceIntegerSchema,
    SettingMultiSourceString: SettingMultiSourceStringSchema,
    SettingsDto: SettingsDtoSchema,
    SettingsUpdateDto: SettingsUpdateDtoSchema,
    SharedLibrariesUpdateDto: SharedLibrariesUpdateDtoSchema,
    SortObject: SortObjectSchema,
    StreamingResponseBody: StreamingResponseBodySchema,
    TachiyomiReadProgressDto: TachiyomiReadProgressDtoSchema,
    TachiyomiReadProgressUpdateDto: TachiyomiReadProgressUpdateDtoSchema,
    TachiyomiReadProgressUpdateV2Dto: TachiyomiReadProgressUpdateV2DtoSchema,
    TachiyomiReadProgressV2Dto: TachiyomiReadProgressV2DtoSchema,
    Text: TextSchema,
    ThumbnailBookDto: ThumbnailBookDtoSchema,
    ThumbnailReadListDto: ThumbnailReadListDtoSchema,
    ThumbnailSeriesCollectionDto: ThumbnailSeriesCollectionDtoSchema,
    ThumbnailSeriesDto: ThumbnailSeriesDtoSchema,
    TransientBookDto: TransientBookDtoSchema,
    UserCreationDto: UserCreationDtoSchema,
    UserDto: UserDtoSchema,
    UserUpdateDto: UserUpdateDtoSchema,
    WPBelongsToDto: WPBelongsToDtoSchema,
    WPContributorDto: WPContributorDtoSchema,
    WPLinkDto: WPLinkDtoSchema,
    WPMetadataDto: WPMetadataDtoSchema,
    WPPublicationDto: WPPublicationDtoSchema,
    WebLinkDto: WebLinkDtoSchema,
    WebLinkUpdateDto: WebLinkUpdateDtoSchema,
  })
  .get('/api/logout', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['User session'],
      summary: 'Logout',
      description: 'Invalidates the current session and clean up any remember-me authentication.',
      operationId: 'postLogout',
    },
  })
  .post('/api/logout', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['User session'],
      summary: 'Logout',
      description: 'Invalidates the current session and clean up any remember-me authentication.',
      operationId: 'postLogout_1',
    },
  })
  .get('/api/v1/age-ratings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAgeRatings_1Query,
    response: { 200: ApiModel.getAgeRatings_1Response200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List age ratings',
      description: 'Use GET /v2/age-ratings instead. Deprecated since 1.26.0',
      operationId: 'getAgeRatings_1',
    },
  })
  .get('/api/v1/announcements', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JsonFeedDto', 400: t.Void() },
    detail: {
      tags: ['Announcements'],
      summary: 'Retrieve announcements',
      description: 'Required role: **ADMIN**',
      operationId: 'getAnnouncements',
    },
  })
  .put('/api/v1/announcements', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.markAnnouncementsReadBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Announcements'],
      summary: 'Mark announcements as read',
      description: 'Required role: **ADMIN**',
      operationId: 'markAnnouncementsRead',
    },
  })
  .get('/api/v1/authors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAuthorsDeprecatedQuery,
    response: { 200: ApiModel.getAuthorsDeprecatedResponse200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List authors',
      description: 'Use GET /api/v2/authors instead. Deprecated since 1.20.0.',
      operationId: 'getAuthorsDeprecated',
    },
  })
  .get('/api/v1/authors/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAuthorsNames_1Query,
    response: { 200: ApiModel.getAuthorsNames_1Response200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: "List authors' names",
      description: 'Use GET /v2/authors/names instead. Deprecated since 1.26.0',
      operationId: 'getAuthorsNames_1',
    },
  })
  .get('/api/v1/authors/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getAuthorsRoles_1Response200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: "List authors' roles",
      description: 'Use GET /v2/authors/roles instead. Deprecated since 1.26.0',
      operationId: 'getAuthorsRoles_1',
    },
  })
  .get('/api/v1/books', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAllBooksDeprecatedQuery,
    response: { 200: 'PageBookDto', 400: t.Void() },
    detail: {
      tags: ['Books', 'Deprecated'],
      summary: 'List books',
      description: 'Use POST /api/v1/books/list instead. Deprecated since 1.19.0.',
      operationId: 'getAllBooksDeprecated',
    },
  })
  .get('/api/v1/books/duplicates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBooksDuplicatesQuery,
    response: { 200: 'PageBookDto', 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'List duplicate books',
      description: 'Return books that have the same file hash.\n\nRequired role: **ADMIN**',
      operationId: 'getBooksDuplicates',
    },
  })
  .post('/api/v1/books/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookImportBatchDto',
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Import'],
      summary: 'Import books',
      description: 'Required role: **ADMIN**',
      operationId: 'importBooks',
    },
  })
  .get('/api/v1/books/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBooksLatestQuery,
    response: { 200: 'PageBookDto', 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'List latest books',
      description: 'Return newly added or updated books.',
      operationId: 'getBooksLatest',
    },
  })
  .post('/api/v1/books/list', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBooksQuery,
    body: 'BookSearch',
    response: { 200: 'PageBookDto', 400: t.Void() },
    detail: { tags: ['Books'], summary: 'List books', operationId: 'getBooks' },
  })
  .patch('/api/v1/books/metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateBookMetadataByBatchBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Update book metadata in bulk',
      description:
        "Set a field to null to unset the metadata. You can omit fields you don't want to update.\n\nRequired role: **ADMIN**",
      operationId: 'updateBookMetadataByBatch',
    },
  })
  .get('/api/v1/books/ondeck', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBooksOnDeckQuery,
    response: { 200: 'PageBookDto', 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'List books on deck',
      description:
        'Return first unread book of series with at least one book read and no books in progress.',
      operationId: 'getBooksOnDeck',
    },
  })
  .put('/api/v1/books/thumbnails', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.booksRegenerateThumbnailsQuery,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Book Poster'],
      summary: 'Regenerate books posters',
      description: 'Required role: **ADMIN**',
      operationId: 'booksRegenerateThumbnails',
    },
  })
  .get('/api/v1/books/:bookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookByIdParams,
    response: { 200: 'BookDto', 400: t.Void() },
    detail: { tags: ['Books'], summary: 'Get book details', operationId: 'getBookById' },
  })
  .post('/api/v1/books/:bookId/analyze', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.bookAnalyzeParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Analyze book',
      description: 'Required role: **ADMIN**',
      operationId: 'bookAnalyze',
    },
  })
  .get('/api/v1/books/:bookId/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadBookFileParams,
    response: { 200: 'StreamingResponseBody', 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Download book file',
      description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
      operationId: 'downloadBookFile',
    },
  })
  .delete('/api/v1/books/:bookId/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteBookFileParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Delete book file',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteBookFile',
    },
  })
  .get('/api/v1/books/:bookId/file/*', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadBookFile_1Params,
    response: { 200: 'StreamingResponseBody', 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Download book file',
      description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
      operationId: 'downloadBookFile_1',
    },
  })
  .get('/api/v1/books/:bookId/manifest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookWebPubManifestParams,
    response: { 200: 'WPPublicationDto', 400: t.Void() },
    detail: {
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest",
      operationId: 'getBookWebPubManifest',
    },
  })
  .get('/api/v1/books/:bookId/manifest/divina', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookWebPubManifestDivinaParams,
    response: { 200: 'WPPublicationDto', 400: t.Void() },
    detail: {
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (DiViNa)",
      operationId: 'getBookWebPubManifestDivina',
    },
  })
  .get('/api/v1/books/:bookId/manifest/epub', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookWebPubManifestEpubParams,
    response: { 200: 'WPPublicationDto', 400: t.Void() },
    detail: {
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (Epub)",
      operationId: 'getBookWebPubManifestEpub',
    },
  })
  .get('/api/v1/books/:bookId/manifest/pdf', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookWebPubManifestPdfParams,
    response: { 200: 'WPPublicationDto', 400: t.Void() },
    detail: {
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (PDF)",
      operationId: 'getBookWebPubManifestPdf',
    },
  })
  .patch('/api/v1/books/:bookId/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateBookMetadataParams,
    body: 'BookMetadataUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Update book metadata',
      description:
        "Set a field to null to unset the metadata. You can omit fields you don't want to update.\n\nRequired role: **ADMIN**",
      operationId: 'updateBookMetadata',
    },
  })
  .post('/api/v1/books/:bookId/metadata/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.bookRefreshMetadataParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Refresh book metadata',
      description: 'Required role: **ADMIN**',
      operationId: 'bookRefreshMetadata',
    },
  })
  .get('/api/v1/books/:bookId/next', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookSiblingNextParams,
    response: { 200: 'BookDto', 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Get next book in series',
      operationId: 'getBookSiblingNext',
    },
  })
  .get('/api/v1/books/:bookId/pages', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookPagesParams,
    response: { 200: ApiModel.getBookPagesResponse200, 400: t.Void() },
    detail: { tags: ['Book Pages'], summary: 'List book pages', operationId: 'getBookPages' },
  })
  .get('/api/v1/books/:bookId/pages/:pageNumber', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookPageByNumberParams,
    query: ApiModel.getBookPageByNumberQuery,
    headers: ApiModel.getBookPageByNumberHeaders,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['Book Pages'],
      summary: 'Get book page image',
      description: 'Required role: **PAGE_STREAMING**',
      operationId: 'getBookPageByNumber',
    },
  })
  .get('/api/v1/books/:bookId/pages/:pageNumber/raw', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookPageRawByNumberParams,
    response: { 200: ApiModel.getBookPageRawByNumberResponse200, 400: t.Void() },
    detail: {
      tags: ['Book Pages'],
      summary: 'Get raw book page',
      description:
        'Returns the book page in raw format, without content negotiation.\n\nRequired role: **PAGE_STREAMING**',
      operationId: 'getBookPageRawByNumber',
    },
  })
  .get('/api/v1/books/:bookId/pages/:pageNumber/thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookPageThumbnailByNumberParams,
    response: { 400: t.Void(), default: ApiModel.getBookPageThumbnailByNumberResponsedefault },
    detail: {
      tags: ['Book Pages'],
      summary: 'Get book page thumbnail',
      description: 'The image is resized to 300px on the largest dimension.',
      operationId: 'getBookPageThumbnailByNumber',
    },
  })
  .get('/api/v1/books/:bookId/positions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookPositionsParams,
    response: { 200: 'R2Positions', 400: t.Void() },
    detail: {
      tags: ['WebPub Manifest'],
      summary: "List book's positions",
      description:
        'The Positions API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
      operationId: 'getBookPositions',
    },
  })
  .get('/api/v1/books/:bookId/previous', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookSiblingPreviousParams,
    response: { 200: 'BookDto', 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Get previous book in series',
      operationId: 'getBookSiblingPrevious',
    },
  })
  .get('/api/v1/books/:bookId/progression', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookProgressionParams,
    response: { 200: 'R2Progression', 400: t.Void() },
    detail: {
      tags: ['WebPub Manifest'],
      summary: 'Get book progression',
      description:
        'The Progression API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
      operationId: 'getBookProgression',
    },
  })
  .put('/api/v1/books/:bookId/progression', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateBookProgressionParams,
    body: 'R2Progression',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['WebPub Manifest'],
      summary: 'Mark book progression',
      description:
        'The Progression API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
      operationId: 'updateBookProgression',
    },
  })
  .delete('/api/v1/books/:bookId/read-progress', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteBookReadProgressParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: 'Mark book as unread',
      description: 'Mark book as unread',
      operationId: 'deleteBookReadProgress',
    },
  })
  .patch('/api/v1/books/:bookId/read-progress', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.markBookReadProgressParams,
    body: 'ReadProgressUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: "Mark book's read progress",
      description: 'Mark book as read and/or change page progress.',
      operationId: 'markBookReadProgress',
    },
  })
  .get('/api/v1/books/:bookId/readlists', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReadListsByBookIdParams,
    response: { 200: ApiModel.getReadListsByBookIdResponse200, 400: t.Void() },
    detail: {
      tags: ['Books'],
      summary: "List book's readlists",
      operationId: 'getReadListsByBookId',
    },
  })
  .get('/api/v1/books/:bookId/resource/:resource', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookEpubResourceParams,
    response: { 200: ApiModel.getBookEpubResourceResponse200, 400: t.Void() },
    detail: {
      tags: ['WebPub Manifest'],
      summary: 'Get Epub resource',
      description: 'Return a resource from within an Epub book.',
      operationId: 'getBookEpubResource',
    },
  })
  .get('/api/v1/books/:bookId/thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookThumbnailParams,
    response: { 400: t.Void(), default: ApiModel.getBookThumbnailResponsedefault },
    detail: {
      tags: ['Book Poster'],
      summary: "Get book's poster image",
      operationId: 'getBookThumbnail',
    },
  })
  .get('/api/v1/books/:bookId/thumbnails', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookThumbnailsParams,
    response: { 200: ApiModel.getBookThumbnailsResponse200, 400: t.Void() },
    detail: {
      tags: ['Book Poster'],
      summary: 'List book posters',
      operationId: 'getBookThumbnails',
    },
  })
  .post('/api/v1/books/:bookId/thumbnails', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addUserUploadedBookThumbnailParams,
    query: ApiModel.addUserUploadedBookThumbnailQuery,
    body: ApiModel.addUserUploadedBookThumbnailBody,
    response: { 200: 'ThumbnailBookDto', 400: t.Void() },
    detail: {
      tags: ['Book Poster'],
      summary: 'Add book poster',
      description: 'Required role: **ADMIN**',
      operationId: 'addUserUploadedBookThumbnail',
    },
  })
  .get('/api/v1/books/:bookId/thumbnails/:thumbnailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookThumbnailByIdParams,
    response: { 400: t.Void(), default: ApiModel.getBookThumbnailByIdResponsedefault },
    detail: {
      tags: ['Book Poster'],
      summary: 'Get book poster image',
      operationId: 'getBookThumbnailById',
    },
  })
  .delete('/api/v1/books/:bookId/thumbnails/:thumbnailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserUploadedBookThumbnailParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Book Poster'],
      summary: 'Delete book poster',
      description: 'Only uploaded posters can be deleted.\n\nRequired role: **ADMIN**',
      operationId: 'deleteUserUploadedBookThumbnail',
    },
  })
  .put('/api/v1/books/:bookId/thumbnails/:thumbnailId/selected', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.markBookThumbnailSelectedParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Book Poster'],
      summary: 'Mark book poster as selected',
      description: 'Required role: **ADMIN**',
      operationId: 'markBookThumbnailSelected',
    },
  })
  .get('/api/v1/claim', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ClaimStatus', 400: t.Void() },
    detail: {
      tags: ['Claim'],
      summary: 'Retrieve claim status',
      description: 'Check whether this server has already been claimed.',
      operationId: 'getClaimStatus',
    },
  })
  .post('/api/v1/claim', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.claimServerHeaders,
    response: { 200: 'UserDto', 400: t.Void() },
    detail: {
      tags: ['Claim'],
      summary: 'Claim server',
      description: 'Creates an admin user with the provided credentials.',
      operationId: 'claimServer',
    },
  })
  .delete('/api/v1/client-settings/global', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.deleteGlobalSettingsBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Client settings'],
      summary: 'Delete global settings',
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'\n\nRequired role: **ADMIN**",
      operationId: 'deleteGlobalSettings',
    },
  })
  .patch('/api/v1/client-settings/global', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.saveGlobalSettingBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Client settings'],
      summary: 'Save global settings',
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'\n\nRequired role: **ADMIN**",
      operationId: 'saveGlobalSetting',
    },
  })
  .get('/api/v1/client-settings/global/list', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getGlobalSettingsResponse200, 400: t.Void() },
    detail: {
      tags: ['Client settings'],
      summary: 'Retrieve global client settings',
      description:
        "For unauthenticated users, only settings with 'allowUnauthorized=true' will be returned.",
      operationId: 'getGlobalSettings',
    },
  })
  .delete('/api/v1/client-settings/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.deleteUserSettingsBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Client settings'],
      summary: 'Delete user settings',
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'",
      operationId: 'deleteUserSettings',
    },
  })
  .patch('/api/v1/client-settings/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.saveUserSettingBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Client settings'],
      summary: 'Save user settings',
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'",
      operationId: 'saveUserSetting',
    },
  })
  .get('/api/v1/client-settings/user/list', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getUserSettingsResponse200, 400: t.Void() },
    detail: {
      tags: ['Client settings'],
      summary: 'Retrieve user client settings',
      operationId: 'getUserSettings',
    },
  })
  .get('/api/v1/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCollectionsQuery,
    response: { 200: 'PageCollectionDto', 400: t.Void() },
    detail: { tags: ['Collections'], summary: 'List collections', operationId: 'getCollections' },
  })
  .post('/api/v1/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionCreationDto',
    response: { 200: 'CollectionDto', 400: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Create collection',
      description: 'Required role: **ADMIN**',
      operationId: 'createCollection',
    },
  })
  .get('/api/v1/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCollectionByIdParams,
    response: { 200: 'CollectionDto', 400: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Get collection details',
      operationId: 'getCollectionById',
    },
  })
  .delete('/api/v1/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCollectionByIdParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Delete collection',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteCollectionById',
    },
  })
  .patch('/api/v1/collections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCollectionByIdParams,
    body: 'CollectionUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Update collection',
      description: 'Required role: **ADMIN**',
      operationId: 'updateCollectionById',
    },
  })
  .get('/api/v1/collections/:id/series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSeriesByCollectionIdParams,
    query: ApiModel.getSeriesByCollectionIdQuery,
    response: { 200: 'PageSeriesDto', 400: t.Void() },
    detail: {
      tags: ['Collection Series'],
      summary: "List collection's series",
      operationId: 'getSeriesByCollectionId',
    },
  })
  .get('/api/v1/collections/:id/thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCollectionThumbnailParams,
    response: { 400: t.Void(), default: ApiModel.getCollectionThumbnailResponsedefault },
    detail: {
      tags: ['Collection Poster'],
      summary: "Get collection's poster image",
      operationId: 'getCollectionThumbnail',
    },
  })
  .get('/api/v1/collections/:id/thumbnails', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCollectionThumbnailsParams,
    response: { 200: ApiModel.getCollectionThumbnailsResponse200, 400: t.Void() },
    detail: {
      tags: ['Collection Poster'],
      summary: "List collection's posters",
      operationId: 'getCollectionThumbnails',
    },
  })
  .post('/api/v1/collections/:id/thumbnails', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addUserUploadedCollectionThumbnailParams,
    query: ApiModel.addUserUploadedCollectionThumbnailQuery,
    body: ApiModel.addUserUploadedCollectionThumbnailBody,
    response: { 200: 'ThumbnailSeriesCollectionDto', 400: t.Void() },
    detail: {
      tags: ['Collection Poster'],
      summary: 'Add collection poster',
      description: 'Required role: **ADMIN**',
      operationId: 'addUserUploadedCollectionThumbnail',
    },
  })
  .get('/api/v1/collections/:id/thumbnails/:thumbnailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCollectionThumbnailByIdParams,
    response: { 400: t.Void(), default: ApiModel.getCollectionThumbnailByIdResponsedefault },
    detail: {
      tags: ['Collection Poster'],
      summary: 'Get collection poster image',
      operationId: 'getCollectionThumbnailById',
    },
  })
  .delete('/api/v1/collections/:id/thumbnails/:thumbnailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserUploadedCollectionThumbnailParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Collection Poster'],
      summary: 'Delete collection poster',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteUserUploadedCollectionThumbnail',
    },
  })
  .put('/api/v1/collections/:id/thumbnails/:thumbnailId/selected', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.markCollectionThumbnailSelectedParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Collection Poster'],
      summary: 'Mark collection poster as selected',
      description: 'Required role: **ADMIN**',
      operationId: 'markCollectionThumbnailSelected',
    },
  })
  .post('/api/v1/filesystem', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DirectoryRequestDto',
    response: { 200: 'DirectoryListingDto', 400: t.Void() },
    detail: {
      tags: ['File system'],
      summary: 'Directory listing',
      description:
        "List folders and files from the host server's file system. If no request body is passed then the root directories are returned.\n\nRequired role: **ADMIN**",
      operationId: 'getDirectoryListing',
    },
  })
  .get('/api/v1/fonts/families', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getFontsResponse200, 400: t.Void() },
    detail: {
      tags: ['Fonts'],
      summary: 'List font families',
      description: 'List all available font families.',
      operationId: 'getFonts',
    },
  })
  .get('/api/v1/fonts/resource/:fontFamily/css', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFontFamilyAsCssParams,
    response: { 200: ApiModel.getFontFamilyAsCssResponse200, 400: t.Void() },
    detail: {
      tags: ['Fonts'],
      summary: 'Download CSS file',
      description:
        'Download a CSS file with the @font-face block for the font family. This is used by the Epub Reader to change fonts.',
      operationId: 'getFontFamilyAsCss',
    },
  })
  .get('/api/v1/fonts/resource/:fontFamily/:fontFile', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFontFileParams,
    response: { 200: ApiModel.getFontFileResponse200, 400: t.Void() },
    detail: { tags: ['Fonts'], summary: 'Download font file', operationId: 'getFontFile' },
  })
  .get('/api/v1/genres', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getGenres_1Query,
    response: { 200: ApiModel.getGenres_1Response200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List genres',
      description: 'Use GET /v2/genres instead. Deprecated since 1.26.0',
      operationId: 'getGenres_1',
    },
  })
  .get('/api/v1/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getHistoricalEventsQuery,
    response: { 200: 'PageHistoricalEventDto', 400: t.Void() },
    detail: {
      tags: ['History'],
      summary: 'List historical events',
      description: 'Required role: **ADMIN**',
      operationId: 'getHistoricalEvents',
    },
  })
  .get('/api/v1/languages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLanguages_1Query,
    response: { 200: ApiModel.getLanguages_1Response200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List languages',
      description: 'Use GET /v2/languages instead. Deprecated since 1.26.0',
      operationId: 'getLanguages_1',
    },
  })
  .get('/api/v1/libraries', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getLibrariesResponse200, 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'List all libraries',
      description: "The libraries are filtered based on the current user's permissions",
      operationId: 'getLibraries',
    },
  })
  .post('/api/v1/libraries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LibraryCreationDto',
    response: { 200: 'LibraryDto', 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Create a library',
      description: 'Required role: **ADMIN**',
      operationId: 'addLibrary',
    },
  })
  .get('/api/v1/libraries/:libraryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLibraryByIdParams,
    response: { 200: 'LibraryDto', 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Get details for a single library',
      operationId: 'getLibraryById',
    },
  })
  .put('/api/v1/libraries/:libraryId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLibraryByIdDeprecatedParams,
    body: 'LibraryUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Libraries'],
      summary: 'Update a library',
      description:
        'Use PATCH /api/v1/libraries/{libraryId} instead. Deprecated since 1.3.0.\n\nRequired role: **ADMIN**',
      operationId: 'updateLibraryByIdDeprecated',
    },
  })
  .delete('/api/v1/libraries/:libraryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLibraryByIdParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Delete a library',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteLibraryById',
    },
  })
  .patch('/api/v1/libraries/:libraryId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLibraryByIdParams,
    body: 'LibraryUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Update a library',
      description: "You can omit fields you don't want to update\n\nRequired role: **ADMIN**",
      operationId: 'updateLibraryById',
    },
  })
  .post('/api/v1/libraries/:libraryId/analyze', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.libraryAnalyzeParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Analyze a library',
      description: 'Required role: **ADMIN**',
      operationId: 'libraryAnalyze',
    },
  })
  .post('/api/v1/libraries/:libraryId/empty-trash', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.libraryEmptyTrashParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Empty trash for a library',
      description: 'Required role: **ADMIN**',
      operationId: 'libraryEmptyTrash',
    },
  })
  .post('/api/v1/libraries/:libraryId/metadata/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.libraryRefreshMetadataParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Refresh metadata for a library',
      description: 'Required role: **ADMIN**',
      operationId: 'libraryRefreshMetadata',
    },
  })
  .post('/api/v1/libraries/:libraryId/scan', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.libraryScanParams,
    query: ApiModel.libraryScanQuery,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Scan a library',
      description: 'Required role: **ADMIN**',
      operationId: 'libraryScan',
    },
  })
  .get('/api/v1/login/set-cookie', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['User session'],
      summary: 'Set cookie',
      description:
        'Forcefully return Set-Cookie header, even if the session is contained in the X-Auth-Token header.',
      operationId: 'convertHeaderSessionToCookie',
    },
  })
  .get('/api/v1/oauth2/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getOAuth2ProvidersResponse200, 400: t.Void() },
    detail: {
      tags: ['OAuth2'],
      summary: 'List registered OAuth2 providers',
      operationId: 'getOAuth2Providers',
    },
  })
  .get('/api/v1/page-hashes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getKnownPageHashesQuery,
    response: { 200: 'PagePageHashKnownDto', 400: t.Void() },
    detail: {
      tags: ['Duplicate Pages'],
      summary: 'List known duplicates',
      description: 'Required role: **ADMIN**',
      operationId: 'getKnownPageHashes',
    },
  })
  .put('/api/v1/page-hashes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PageHashCreationDto',
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Duplicate Pages'],
      summary: 'Mark duplicate page as known',
      description: 'Required role: **ADMIN**',
      operationId: 'createOrUpdateKnownPageHash',
    },
  })
  .get('/api/v1/page-hashes/unknown', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUnknownPageHashesQuery,
    response: { 200: 'PagePageHashUnknownDto', 400: t.Void() },
    detail: {
      tags: ['Duplicate Pages'],
      summary: 'List unknown duplicates',
      description: 'Required role: **ADMIN**',
      operationId: 'getUnknownPageHashes',
    },
  })
  .get('/api/v1/page-hashes/unknown/:pageHash/thumbnail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUnknownPageHashThumbnailParams,
    query: ApiModel.getUnknownPageHashThumbnailQuery,
    response: { 400: t.Void(), default: ApiModel.getUnknownPageHashThumbnailResponsedefault },
    detail: {
      tags: ['Duplicate Pages'],
      summary: 'Get unknown duplicate image thumbnail',
      description: 'Required role: **ADMIN**',
      operationId: 'getUnknownPageHashThumbnail',
    },
  })
  .get('/api/v1/page-hashes/:pageHash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPageHashMatchesParams,
    query: ApiModel.getPageHashMatchesQuery,
    response: { 200: 'PagePageHashMatchDto', 400: t.Void() },
    detail: {
      tags: ['Duplicate Pages'],
      summary: 'List duplicate matches',
      description: 'Required role: **ADMIN**',
      operationId: 'getPageHashMatches',
    },
  })
  .post('/api/v1/page-hashes/:pageHash/delete-all', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteDuplicatePagesByPageHashParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Duplicate Pages'],
      summary: 'Delete all duplicate pages by hash',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteDuplicatePagesByPageHash',
    },
  })
  .post('/api/v1/page-hashes/:pageHash/delete-match', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSingleMatchByPageHashParams,
    body: 'PageHashMatchDto',
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Duplicate Pages'],
      summary: 'Delete specific duplicate page',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteSingleMatchByPageHash',
    },
  })
  .get('/api/v1/page-hashes/:pageHash/thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getKnownPageHashThumbnailParams,
    response: { 400: t.Void(), default: ApiModel.getKnownPageHashThumbnailResponsedefault },
    detail: {
      tags: ['Duplicate Pages'],
      summary: 'Get known duplicate image thumbnail',
      description: 'Required role: **ADMIN**',
      operationId: 'getKnownPageHashThumbnail',
    },
  })
  .get('/api/v1/publishers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPublishers_1Query,
    response: { 200: ApiModel.getPublishers_1Response200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List publishers',
      description: 'Use GET /v2/publishers instead. Deprecated since 1.26.0',
      operationId: 'getPublishers_1',
    },
  })
  .get('/api/v1/readlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getReadListsQuery,
    response: { 200: 'PageReadListDto', 400: t.Void() },
    detail: { tags: ['Readlists'], summary: 'List readlists', operationId: 'getReadLists' },
  })
  .post('/api/v1/readlists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReadListCreationDto',
    response: { 200: 'ReadListDto', 400: t.Void() },
    detail: {
      tags: ['Readlists'],
      summary: 'Create readlist',
      description: 'Required role: **ADMIN**',
      operationId: 'createReadList',
    },
  })
  .post('/api/v1/readlists/match/comicrack', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.matchComicRackListBody,
    response: { 200: 'ReadListRequestMatchDto', 400: t.Void() },
    detail: {
      tags: ['ComicRack'],
      summary: 'Match ComicRack list',
      description: 'Required role: **ADMIN**',
      operationId: 'matchComicRackList',
    },
  })
  .get('/api/v1/readlists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReadListByIdParams,
    response: { 200: 'ReadListDto', 400: t.Void() },
    detail: {
      tags: ['Readlists'],
      summary: 'Get readlist details',
      operationId: 'getReadListById',
    },
  })
  .delete('/api/v1/readlists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteReadListByIdParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Readlists'],
      summary: 'Delete readlist',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteReadListById',
    },
  })
  .patch('/api/v1/readlists/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateReadListByIdParams,
    body: 'ReadListUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Readlists'],
      summary: 'Update readlist',
      description: 'Required role: **ADMIN**',
      operationId: 'updateReadListById',
    },
  })
  .get('/api/v1/readlists/:id/books', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBooksByReadListIdParams,
    query: ApiModel.getBooksByReadListIdQuery,
    response: { 200: 'PageBookDto', 400: t.Void() },
    detail: {
      tags: ['Readlist Books'],
      summary: "List readlist's books",
      operationId: 'getBooksByReadListId',
    },
  })
  .get('/api/v1/readlists/:id/books/:bookId/next', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookSiblingNextInReadListParams,
    response: { 200: 'BookDto', 400: t.Void() },
    detail: {
      tags: ['Readlist Books'],
      summary: 'Get next book in readlist',
      operationId: 'getBookSiblingNextInReadList',
    },
  })
  .get('/api/v1/readlists/:id/books/:bookId/previous', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBookSiblingPreviousInReadListParams,
    response: { 200: 'BookDto', 400: t.Void() },
    detail: {
      tags: ['Readlist Books'],
      summary: 'Get previous book in readlist',
      operationId: 'getBookSiblingPreviousInReadList',
    },
  })
  .get('/api/v1/readlists/:id/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadReadListAsZipParams,
    response: { 200: 'StreamingResponseBody', 400: t.Void() },
    detail: {
      tags: ['Readlists'],
      summary: 'Download readlist',
      description: 'Download the whole readlist as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
      operationId: 'downloadReadListAsZip',
    },
  })
  .get('/api/v1/readlists/:id/read-progress/tachiyomi', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMihonReadProgressByReadListIdParams,
    response: { 200: 'TachiyomiReadProgressDto', 400: t.Void() },
    detail: {
      tags: ['Mihon'],
      summary: 'Get readlist read progress (Mihon)',
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
      operationId: 'getMihonReadProgressByReadListId',
    },
  })
  .put('/api/v1/readlists/:id/read-progress/tachiyomi', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMihonReadProgressByReadListIdParams,
    body: 'TachiyomiReadProgressUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Mihon'],
      summary: 'Update readlist read progress (Mihon)',
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
      operationId: 'updateMihonReadProgressByReadListId',
    },
  })
  .get('/api/v1/readlists/:id/thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReadListThumbnailParams,
    response: { 400: t.Void(), default: ApiModel.getReadListThumbnailResponsedefault },
    detail: {
      tags: ['Readlist Poster'],
      summary: "Get readlist's poster image",
      operationId: 'getReadListThumbnail',
    },
  })
  .get('/api/v1/readlists/:id/thumbnails', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReadListThumbnailsParams,
    response: { 200: ApiModel.getReadListThumbnailsResponse200, 400: t.Void() },
    detail: {
      tags: ['Readlist Poster'],
      summary: "List readlist's posters",
      operationId: 'getReadListThumbnails',
    },
  })
  .post('/api/v1/readlists/:id/thumbnails', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addUserUploadedReadListThumbnailParams,
    query: ApiModel.addUserUploadedReadListThumbnailQuery,
    body: ApiModel.addUserUploadedReadListThumbnailBody,
    response: { 200: 'ThumbnailReadListDto', 400: t.Void() },
    detail: {
      tags: ['Readlist Poster'],
      summary: 'Add readlist poster',
      description: 'Required role: **ADMIN**',
      operationId: 'addUserUploadedReadListThumbnail',
    },
  })
  .get('/api/v1/readlists/:id/thumbnails/:thumbnailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReadListThumbnailByIdParams,
    response: { 400: t.Void(), default: ApiModel.getReadListThumbnailByIdResponsedefault },
    detail: {
      tags: ['Readlist Poster'],
      summary: 'Get readlist poster image',
      operationId: 'getReadListThumbnailById',
    },
  })
  .delete('/api/v1/readlists/:id/thumbnails/:thumbnailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserUploadedReadListThumbnailParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Readlist Poster'],
      summary: 'Delete readlist poster',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteUserUploadedReadListThumbnail',
    },
  })
  .put('/api/v1/readlists/:id/thumbnails/:thumbnailId/selected', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.markReadListThumbnailSelectedParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Readlist Poster'],
      summary: 'Mark readlist poster as selected',
      description: 'Required role: **ADMIN**',
      operationId: 'markReadListThumbnailSelected',
    },
  })
  .get('/api/v1/releases', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getReleasesResponse200, 400: t.Void() },
    detail: {
      tags: ['Releases'],
      summary: 'List releases',
      description: 'Required role: **ADMIN**',
      operationId: 'getReleases',
    },
  })
  .get('/api/v1/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesDeprecatedQuery,
    response: { 200: 'PageSeriesDto', 400: t.Void() },
    detail: {
      tags: ['Series', 'Deprecated'],
      summary: 'List series',
      description: 'Use POST /api/v1/series/list instead. Deprecated since 1.19.0.',
      operationId: 'getSeriesDeprecated',
    },
  })
  .get('/api/v1/series/alphabetical-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesAlphabeticalGroupsDeprecatedQuery,
    response: { 200: ApiModel.getSeriesAlphabeticalGroupsDeprecatedResponse200, 400: t.Void() },
    detail: {
      tags: ['Series', 'Deprecated'],
      summary: 'List series groups',
      description:
        'Use POST /api/v1/series/list/alphabetical-groups instead. Deprecated since 1.19.0.',
      operationId: 'getSeriesAlphabeticalGroupsDeprecated',
    },
  })
  .get('/api/v1/series/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesLatestQuery,
    response: { 200: 'PageSeriesDto', 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'List latest series',
      description: 'Return recently added or updated series.',
      operationId: 'getSeriesLatest',
    },
  })
  .post('/api/v1/series/list', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesQuery,
    body: 'SeriesSearch',
    response: { 200: 'PageSeriesDto', 400: t.Void() },
    detail: { tags: ['Series'], summary: 'List series', operationId: 'getSeries' },
  })
  .post('/api/v1/series/list/alphabetical-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesSearch',
    response: { 200: ApiModel.getSeriesAlphabeticalGroupsResponse200, 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'List series groups',
      description: 'List series grouped by the first character of their sort title.',
      operationId: 'getSeriesAlphabeticalGroups',
    },
  })
  .get('/api/v1/series/new', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesNewQuery,
    response: { 200: 'PageSeriesDto', 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'List new series',
      description: 'Return newly added series.',
      operationId: 'getSeriesNew',
    },
  })
  .get('/api/v1/series/release-dates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesReleaseDatesQuery,
    response: { 200: ApiModel.getSeriesReleaseDatesResponse200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List series release dates',
      description: 'Use GET /v2/series/release-years instead. Deprecated since 1.26.0',
      operationId: 'getSeriesReleaseDates',
    },
  })
  .get('/api/v1/series/updated', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesUpdatedQuery,
    response: { 200: 'PageSeriesDto', 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'List updated series',
      description: 'Return recently updated series, but not newly added ones.',
      operationId: 'getSeriesUpdated',
    },
  })
  .get('/api/v1/series/:seriesId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSeriesByIdParams,
    response: { 200: 'SeriesDto', 400: t.Void() },
    detail: { tags: ['Series'], summary: 'Get series details', operationId: 'getSeriesById' },
  })
  .post('/api/v1/series/:seriesId/analyze', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.seriesAnalyzeParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Analyze series',
      description: 'Required role: **ADMIN**',
      operationId: 'seriesAnalyze',
    },
  })
  .get('/api/v1/series/:seriesId/books', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBooksBySeriesIdParams,
    query: ApiModel.getBooksBySeriesIdQuery,
    response: { 200: 'PageBookDto', 400: t.Void() },
    detail: {
      tags: ['Series', 'Deprecated'],
      summary: "List series' books",
      description: 'Use POST /api/v1/books/list instead. Deprecated since 1.19.0.',
      operationId: 'getBooksBySeriesId',
    },
  })
  .get('/api/v1/series/:seriesId/collections', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCollectionsBySeriesIdParams,
    response: { 200: ApiModel.getCollectionsBySeriesIdResponse200, 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: "List series' collections",
      operationId: 'getCollectionsBySeriesId',
    },
  })
  .get('/api/v1/series/:seriesId/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadSeriesAsZipParams,
    response: { 200: 'StreamingResponseBody', 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Download series',
      description: 'Download the whole series as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
      operationId: 'downloadSeriesAsZip',
    },
  })
  .delete('/api/v1/series/:seriesId/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSeriesFileParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Delete series files',
      description: "Delete all of the series' books files on disk.\n\nRequired role: **ADMIN**",
      operationId: 'deleteSeriesFile',
    },
  })
  .patch('/api/v1/series/:seriesId/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSeriesMetadataParams,
    body: 'SeriesMetadataUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Update series metadata',
      description: 'Required role: **ADMIN**',
      operationId: 'updateSeriesMetadata',
    },
  })
  .post('/api/v1/series/:seriesId/metadata/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.seriesRefreshMetadataParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Refresh series metadata',
      description: 'Required role: **ADMIN**',
      operationId: 'seriesRefreshMetadata',
    },
  })
  .post('/api/v1/series/:seriesId/read-progress', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.markSeriesAsReadParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Mark series as read',
      description: 'Mark all book for series as read',
      operationId: 'markSeriesAsRead',
    },
  })
  .delete('/api/v1/series/:seriesId/read-progress', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.markSeriesAsUnreadParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Mark series as unread',
      description: 'Mark all book for series as unread',
      operationId: 'markSeriesAsUnread',
    },
  })
  .get('/api/v1/series/:seriesId/thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSeriesThumbnailParams,
    response: { 400: t.Void(), default: ApiModel.getSeriesThumbnailResponsedefault },
    detail: {
      tags: ['Series Poster'],
      summary: "Get series' poster image",
      operationId: 'getSeriesThumbnail',
    },
  })
  .get('/api/v1/series/:seriesId/thumbnails', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSeriesThumbnailsParams,
    response: { 200: ApiModel.getSeriesThumbnailsResponse200, 400: t.Void() },
    detail: {
      tags: ['Series Poster'],
      summary: 'List series posters',
      operationId: 'getSeriesThumbnails',
    },
  })
  .post('/api/v1/series/:seriesId/thumbnails', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addUserUploadedSeriesThumbnailParams,
    query: ApiModel.addUserUploadedSeriesThumbnailQuery,
    body: ApiModel.addUserUploadedSeriesThumbnailBody,
    response: { 200: 'ThumbnailSeriesDto', 400: t.Void() },
    detail: {
      tags: ['Series Poster'],
      summary: 'Add series poster',
      description: 'Required role: **ADMIN**',
      operationId: 'addUserUploadedSeriesThumbnail',
    },
  })
  .get('/api/v1/series/:seriesId/thumbnails/:thumbnailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSeriesThumbnailByIdParams,
    response: { 400: t.Void(), default: ApiModel.getSeriesThumbnailByIdResponsedefault },
    detail: {
      tags: ['Series Poster'],
      summary: 'Get series poster image',
      operationId: 'getSeriesThumbnailById',
    },
  })
  .delete('/api/v1/series/:seriesId/thumbnails/:thumbnailId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserUploadedSeriesThumbnailParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Series Poster'],
      summary: 'Delete series poster',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteUserUploadedSeriesThumbnail',
    },
  })
  .put('/api/v1/series/:seriesId/thumbnails/:thumbnailId/selected', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.markSeriesThumbnailSelectedParams,
    response: { 202: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Series Poster'],
      summary: 'Mark series poster as selected',
      description: 'Required role: **ADMIN**',
      operationId: 'markSeriesThumbnailSelected',
    },
  })
  .get('/api/v1/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SettingsDto', 400: t.Void() },
    detail: {
      tags: ['Server settings'],
      summary: 'Retrieve server settings',
      operationId: 'getServerSettings',
    },
  })
  .patch('/api/v1/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SettingsUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Server settings'],
      summary: 'Update server settings',
      description: "You can omit fields you don't want to update\n\nRequired role: **ADMIN**",
      operationId: 'updateServerSettings',
    },
  })
  .get('/api/v1/sharing-labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSharingLabels_1Query,
    response: { 200: ApiModel.getSharingLabels_1Response200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List sharing labels',
      description: 'Use GET /v2/sharing-labels instead. Deprecated since 1.26.0',
      operationId: 'getSharingLabels_1',
    },
  })
  .delete('/api/v1/syncpoints/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteSyncPointsForCurrentUserQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Sync points'],
      summary: 'Delete all sync points',
      description:
        'If an API Key ID is passed, deletes only the sync points associated with that API Key. Deleting sync points will allow a Kobo to sync from scratch upon the next sync.',
      operationId: 'deleteSyncPointsForCurrentUser',
    },
  })
  .get('/api/v1/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTags_1Query,
    response: { 200: ApiModel.getTags_1Response200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List tags',
      description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
      operationId: 'getTags_1',
    },
  })
  .get('/api/v1/tags/book', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBookTagsQuery,
    response: { 200: ApiModel.getBookTagsResponse200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List book tags',
      description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
      operationId: 'getBookTags',
    },
  })
  .get('/api/v1/tags/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesTagsQuery,
    response: { 200: ApiModel.getSeriesTagsResponse200, 400: t.Void() },
    detail: {
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List series tags',
      description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
      operationId: 'getSeriesTags',
    },
  })
  .delete('/api/v1/tasks', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.emptyTaskQueueResponse200, 400: t.Void() },
    detail: {
      tags: ['Tasks'],
      summary: 'Clear task queue',
      description: 'Cancel all tasks queued\n\nRequired role: **ADMIN**',
      operationId: 'emptyTaskQueue',
    },
  })
  .post('/api/v1/transient-books', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScanRequestDto',
    response: { 200: ApiModel.scanTransientBooksResponse200, 400: t.Void() },
    detail: {
      tags: ['Import'],
      summary: 'Scan folder for transient books',
      description: 'Scan provided folder for transient books.\n\nRequired role: **ADMIN**',
      operationId: 'scanTransientBooks',
    },
  })
  .post('/api/v1/transient-books/:id/analyze', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.analyzeTransientBookParams,
    response: { 200: 'TransientBookDto', 400: t.Void() },
    detail: {
      tags: ['Import'],
      summary: 'Analyze transient book',
      description: 'Required role: **ADMIN**',
      operationId: 'analyzeTransientBook',
    },
  })
  .get('/api/v1/transient-books/:id/pages/:pageNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPageByTransientBookIdParams,
    response: { 200: ApiModel.getPageByTransientBookIdResponse200, 400: t.Void() },
    detail: {
      tags: ['Import'],
      summary: 'Get transient book page',
      description: 'Required role: **ADMIN**',
      operationId: 'getPageByTransientBookId',
    },
  })
  .get('/api/v2/age-ratings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAgeRatingsQuery,
    response: { 200: 'PageInteger', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List age ratings',
      description: 'Can be filtered by various criteria',
      operationId: 'getAgeRatings',
    },
  })
  .get('/api/v2/authors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAuthorsQuery,
    response: { 200: 'PageAuthorDto', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List authors',
      description: 'Can be filtered by various criteria',
      operationId: 'getAuthors',
    },
  })
  .get('/api/v2/authors/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAuthorsNamesQuery,
    response: { 200: 'PageString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List authors names',
      description: 'Can be filtered by various criteria',
      operationId: 'getAuthorsNames',
    },
  })
  .get('/api/v2/authors/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAuthorsRolesQuery,
    response: { 200: 'PageString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List authors roles',
      description: 'Can be filtered by various criteria',
      operationId: 'getAuthorsRoles',
    },
  })
  .get('/api/v2/genres', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getGenresQuery,
    response: { 200: 'PageString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List genres',
      description: 'Can be filtered by various criteria',
      operationId: 'getGenres',
    },
  })
  .get('/api/v2/languages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLanguagesQuery,
    response: { 200: 'PageString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List languages',
      description: 'Can be filtered by various criteria',
      operationId: 'getLanguages',
    },
  })
  .get('/api/v2/publishers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPublishersQuery,
    response: { 200: 'PageString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List publishers',
      description: 'Can be filtered by various criteria',
      operationId: 'getPublishers',
    },
  })
  .get('/api/v2/series/release-years', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSeriesReleaseYearsQuery,
    response: { 200: 'PageString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List series release years',
      description: 'Can be filtered by various criteria',
      operationId: 'getSeriesReleaseYears',
    },
  })
  .get('/api/v2/series/:seriesId/read-progress/tachiyomi', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMihonReadProgressBySeriesIdParams,
    response: { 200: 'TachiyomiReadProgressV2Dto', 400: t.Void() },
    detail: {
      tags: ['Mihon'],
      summary: 'Get series read progress (Mihon)',
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
      operationId: 'getMihonReadProgressBySeriesId',
    },
  })
  .put('/api/v2/series/:seriesId/read-progress/tachiyomi', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateMihonReadProgressBySeriesIdParams,
    body: 'TachiyomiReadProgressUpdateV2Dto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Mihon'],
      summary: 'Update series read progress (Mihon)',
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
      operationId: 'updateMihonReadProgressBySeriesId',
    },
  })
  .get('/api/v2/sharing-labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSharingLabelsQuery,
    response: { 200: 'PageString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List sharing labels',
      description: 'Can be filtered by various criteria',
      operationId: 'getSharingLabels',
    },
  })
  .get('/api/v2/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTagsQuery,
    response: { 200: 'PageString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List tags',
      description: 'Can be filtered by various criteria',
      operationId: 'getTags',
    },
  })
  .get('/api/v2/users', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getUsersResponse200, 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'List users',
      description: 'Required role: **ADMIN**',
      operationId: 'getUsers',
    },
  })
  .post('/api/v2/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserCreationDto',
    response: { 201: 'UserDto', 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Create user',
      description: 'Required role: **ADMIN**',
      operationId: 'addUser',
    },
  })
  .get('/api/v2/users/authentication-activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAuthenticationActivityQuery,
    response: { 200: 'PageAuthenticationActivityDto', 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve authentication activity',
      description: 'Required role: **ADMIN**',
      operationId: 'getAuthenticationActivity',
    },
  })
  .get('/api/v2/users/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCurrentUserQuery,
    response: { 200: 'UserDto', 400: t.Void() },
    detail: {
      tags: ['Current user'],
      summary: 'Retrieve current user',
      operationId: 'getCurrentUser',
    },
  })
  .get('/api/v2/users/me/api-keys', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiKeysForCurrentUserResponse200, 400: t.Void() },
    detail: {
      tags: ['API Keys'],
      summary: 'Retrieve API keys',
      operationId: 'getApiKeysForCurrentUser',
    },
  })
  .post('/api/v2/users/me/api-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiKeyRequestDto',
    response: { 200: 'ApiKeyDto', 400: t.Void() },
    detail: {
      tags: ['API Keys'],
      summary: 'Create API key',
      operationId: 'createApiKeyForCurrentUser',
    },
  })
  .delete('/api/v2/users/me/api-keys/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiKeyByKeyIdParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: { tags: ['API Keys'], summary: 'Delete API key', operationId: 'deleteApiKeyByKeyId' },
  })
  .get('/api/v2/users/me/authentication-activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAuthenticationActivityForCurrentUserQuery,
    response: { 200: 'PageAuthenticationActivityDto', 400: t.Void() },
    detail: {
      tags: ['Current user'],
      summary: 'Retrieve authentication activity for the current user',
      operationId: 'getAuthenticationActivityForCurrentUser',
    },
  })
  .patch('/api/v2/users/me/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Current user'],
      summary: "Update current user's password",
      operationId: 'updatePasswordForCurrentUser',
    },
  })
  .delete('/api/v2/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserByIdParams,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete user',
      description: 'Required role: **ADMIN**',
      operationId: 'deleteUserById',
    },
  })
  .patch('/api/v2/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateUserByIdParams,
    body: 'UserUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update user',
      description: 'Required role: **ADMIN**',
      operationId: 'updateUserById',
    },
  })
  .get('/api/v2/users/:id/authentication-activity/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLatestAuthenticationActivityByUserIdParams,
    query: ApiModel.getLatestAuthenticationActivityByUserIdQuery,
    response: { 200: 'AuthenticationActivityDto', 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve latest authentication activity for a user',
      description: 'Required role: **ADMIN**',
      operationId: 'getLatestAuthenticationActivityByUserId',
    },
  })
  .patch('/api/v2/users/:id/password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePasswordByUserIdParams,
    body: 'PasswordUpdateDto',
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Users'],
      summary: "Update user's password",
      description: 'Required role: **ADMIN**',
      operationId: 'updatePasswordByUserId',
    },
  })
  .get('/api/v3/notable-entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getNotableEntitiesQuery,
    response: { 200: 'PageResponseNotableEntityDto', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List notable entities',
      description: 'Can be filtered by various criteria',
      operationId: 'getNotableEntities',
    },
  })
  .get('/api/v3/notable-entities/kinds', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getNotableEntitiesKindsQuery,
    response: { 200: 'PageResponseString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List notable entities kinds',
      description: 'Can be filtered by various criteria',
      operationId: 'getNotableEntitiesKinds',
    },
  })
  .get('/api/v3/notable-entities/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getNotableEntitiesNamesQuery,
    response: { 200: 'PageResponseString', 400: t.Void() },
    detail: {
      tags: ['Referential metadata'],
      summary: 'List notable entities names',
      description: 'Can be filtered by various criteria',
      operationId: 'getNotableEntitiesNames',
    },
  })
