import { t, type UnwrapSchema } from 'elysia'
import {
  AgeRatingDtoSchema,
  AnnotationDtoSchema,
  AppUserCollectionDtoSchema,
  AuthKeyDtoSchema,
  BookChapterItemSchema,
  BookmarkDtoSchema,
  BrowseGenreDtoSchema,
  BrowsePersonDtoSchema,
  BrowseTagDtoSchema,
  CblSavedFileDtoSchema,
  ChapterDtoSchema,
  ChapterRestoreInfoDtoSchema,
  ClientDeviceDtoSchema,
  DashboardStreamDtoSchema,
  DateTimeStatCountWithFormatSchema,
  DayOfWeekStatCountSchema,
  DirectoryDtoSchema,
  DownloadableSiteThemeDtoSchema,
  EmailDeviceDtoSchema,
  EmailHistoryDtoSchema,
  EpubFontDtoSchema,
  ExternalCoverResponseDtoSchema,
  ExternalSourceDtoSchema,
  FileDimensionDtoSchema,
  FileExtensionBreakdownDtoSchema,
  GenreTagDtoSchema,
  GenreTagDtoStatCountSchema,
  GroupedSeriesDtoSchema,
  Int32StatCountSchema,
  JobDtoSchema,
  JumpKeyDtoSchema,
  KavitaLocaleSchema,
  KavitaPlusAuditEntryDtoSchema,
  KavitaPlusProductInfoDtoSchema,
  KavitaPlusProviderHealthSnapshotDtoSchema,
  KoboSyncPointDtoSchema,
  LanguageDtoSchema,
  LibraryDtoSchema,
  LibraryDtoStatCountSchema,
  LibraryTypeSchema,
  MalStackDtoSchema,
  ManageMatchSeriesDtoSchema,
  MangaFormatStatCountSchema,
  MediaErrorDtoSchema,
  MemberDtoSchema,
  MetadataProviderSchema,
  PersonDtoSchema,
  PersonDtoStatCountSchema,
  PersonRoleSchema,
  PersonalToCDtoSchema,
  PublicationStatusStatCountSchema,
  ReadingActivityGraphEntryDtoSchema,
  ReadingHistoryItemDtoSchema,
  ReadingListDtoSchema,
  ReadingListItemDtoSchema,
  ReadingListTagDtoSchema,
  ReadingSessionDtoSchema,
  RemapRuleDtoSchema,
  ScrobbleErrorDtoSchema,
  ScrobbleEventDtoSchema,
  ScrobbleHoldDtoSchema,
  ScrobbleProviderSchema,
  ScrobbleProviderDtoSchema,
  SeriesDtoSchema,
  SeriesDtoStatCountSchema,
  SideNavStreamDtoSchema,
  SiteThemeDtoSchema,
  SmartFilterDtoSchema,
  StandaloneChapterDtoSchema,
  StatBucketDtoSchema,
  TagDtoSchema,
  TagDtoStatCountSchema,
  TopReadDtoSchema,
  UpdateNotificationDtoSchema,
  UserReadingProfileDtoSchema,
  UserReviewExtendedDtoSchema,
  UserTokenInfoDtoSchema,
  VolumeDtoSchema,
  YearMonthGroupingDtoStatCountSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiAccountOidcAuthenticatedResponse200: t.Boolean(),
  getApiAccountRolesResponse200: t.Array(t.String()),
  getApiAccountInviteUrlQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    withBaseUrl: t.Optional(t.Boolean()),
  }),
  getApiAccountInviteUrlResponse200: t.String(),
  postApiAccountConfirmPasswordResetResponse200: t.String(),
  postApiAccountForgotPasswordQuery: t.Object({ email: t.Optional(t.String()) }),
  postApiAccountForgotPasswordResponse200: t.String(),
  getApiAccountEmailConfirmedResponse200: t.Boolean(),
  postApiAccountResendConfirmationEmailQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiAccountOpdsUrlQuery: t.Object({ authKeyName: t.Optional(t.String()) }),
  getApiAccountOpdsUrlResponse200: t.String(),
  getApiAccountIsEmailValidResponse200: t.Boolean(),
  getApiAccountAuthKeysResponse200: t.Array(AuthKeyDtoSchema),
  postApiAccountRotateAuthKeyQuery: t.Object({
    authKeyId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteApiAccountAuthKeyQuery: t.Object({
    authKeyId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiActivityCurrentResponse200: t.Array(ReadingSessionDtoSchema),
  getApiAdminExistsResponse200: t.Boolean(),
  postApiAnnotationAllFilteredQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiAnnotationAllFilteredResponse200: t.Array(AnnotationDtoSchema),
  getApiAnnotationAllQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiAnnotationAllResponse200: t.Array(AnnotationDtoSchema),
  getApiAnnotationAllForSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiAnnotationByAnnotationIdParams: t.Object({
    annotationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiAnnotationLikeBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  postApiAnnotationUnlikeBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  deleteApiAnnotationQuery: t.Object({
    annotationId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiAnnotationBulkDeleteBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  postApiAnnotationExportFilterQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiAnnotationExportBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  getApiBookByChapterIdBookInfoParams: t.Object({
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiBookByChapterIdBookResourcesParams: t.Object({
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiBookByChapterIdBookResourcesQuery: t.Object({ file: t.Optional(t.String()) }),
  getApiBookByChapterIdChaptersParams: t.Object({
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiBookByChapterIdChaptersResponse200: t.Array(BookChapterItemSchema),
  getApiBookByChapterIdBookPageParams: t.Object({
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiBookByChapterIdBookPageQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiBookByChapterIdBookPageResponse200: t.String(),
  postApiCblSyncQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    force: t.Optional(t.Boolean({ default: false })),
  }),
  postApiCblFileImportBody: t.Form({ cblFile: t.Optional(t.File()) }),
  postApiCblRepoImportResponse200: t.Array(CblSavedFileDtoSchema),
  getApiCblRemapRulesResponse200: t.Array(RemapRuleDtoSchema),
  getApiCblRemapRulesAllResponse200: t.Array(RemapRuleDtoSchema),
  postApiCblRemapRulesByIdPromoteParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiCblRemapRulesByIdDemoteParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiCblRemapRulesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiCblRemapRulesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiCblBrowseQuery: t.Object({ path: t.Optional(t.String({ default: '' })) }),
  getApiChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteApiChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteApiChapterResponse200: t.Boolean(),
  getApiChapterRestoreInfoQuery: t.Object({
    syncPointId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiChapterRestoreInfoResponse200: t.Array(ChapterRestoreInfoDtoSchema),
  postApiChapterDeleteMultipleQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiChapterDeleteMultipleResponse200: t.Boolean(),
  getApiChapterChapterDetailPlusQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiCollectionQuery: t.Object({
    ownedOnly: t.Optional(t.Boolean({ default: false })),
    sortByLastModified: t.Optional(t.Boolean({ default: false })),
  }),
  getApiCollectionResponse200: t.Array(AppUserCollectionDtoSchema),
  deleteApiCollectionQuery: t.Object({
    tagId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiCollectionSingleQuery: t.Object({
    collectionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiCollectionAllSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ownedOnly: t.Optional(t.Boolean({ default: false })),
  }),
  getApiCollectionAllSeriesResponse200: t.Array(AppUserCollectionDtoSchema),
  getApiCollectionNameExistsQuery: t.Object({ name: t.Optional(t.String()) }),
  getApiCollectionNameExistsResponse200: t.Boolean(),
  getApiCollectionMalStacksResponse200: t.Array(MalStackDtoSchema),
  getApiColorScapeSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiColorScapeVolumeQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiColorScapeChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiColorScapePersonQuery: t.Object({
    personId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiColorScapeReadingListQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiColorScapeCollectionQuery: t.Object({
    collectionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiDeviceResponse200: t.Array(EmailDeviceDtoSchema),
  deleteApiDeviceQuery: t.Object({
    deviceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiDeviceClientDevicesQuery: t.Object({
    includeInactive: t.Optional(t.Boolean({ default: false })),
  }),
  getApiDeviceClientDevicesResponse200: t.Array(ClientDeviceDtoSchema),
  getApiDeviceClientAllDevicesQuery: t.Object({
    includeInactive: t.Optional(t.Boolean({ default: false })),
  }),
  getApiDeviceClientAllDevicesResponse200: t.Array(ClientDeviceDtoSchema),
  deleteApiDeviceClientDeviceQuery: t.Object({
    clientDeviceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteApiDeviceClientDeviceResponse200: t.Boolean(),
  getApiDownloadVolumeSizeQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiDownloadVolumeSizeResponse200: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  postApiDownloadBulkVolumeSizeResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  getApiDownloadChapterSizeQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiDownloadChapterSizeResponse200: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  postApiDownloadBulkChapterSizeResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  getApiDownloadSeriesSizeQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiDownloadSeriesSizeResponse200: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  getApiDownloadReadinglistSizeQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiDownloadReadinglistSizeResponse200: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
  }),
  postApiDownloadBulkReadinglistSizeResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  postApiDownloadBulkSeriesSizeResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  getApiDownloadVolumeQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    correlationId: t.Optional(t.String()),
  }),
  getApiDownloadChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    correlationId: t.Optional(t.String()),
  }),
  getApiDownloadSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    correlationId: t.Optional(t.String()),
  }),
  getApiEmailAllResponse200: t.Array(EmailHistoryDtoSchema),
  getApiFilterResponse200: t.Array(SmartFilterDtoSchema),
  deleteApiFilterQuery: t.Object({
    filterId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiFilterEncodeSeriesResponse200: t.String(),
  postApiFilterEncodeReadingListResponse200: t.String(),
  postApiFilterEncodePersonResponse200: t.String(),
  postApiFilterEncodeAnnotationResponse200: t.String(),
  postApiFilterRenameQuery: t.Object({
    filterId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.String(),
  }),
  getApiFontAllResponse200: t.Array(EpubFontDtoSchema),
  getApiFontQuery: t.Object({
    fontId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  deleteApiFontQuery: t.Object({
    fontId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    force: t.Optional(t.Boolean({ default: false })),
  }),
  postApiFontUploadBody: t.Form({ formFile: t.Optional(t.File({ description: '' })) }),
  postApiFontUploadByUrlQuery: t.Object({ url: t.Optional(t.String()) }),
  postApiFontUploadByUrlResponse200: t.Array(EpubFontDtoSchema),
  getApiHealthResponse200: t.String(),
  getApiImageChapterCoverQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiImageLibraryCoverQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiImageVolumeCoverQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiImageSeriesCoverQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiImageCollectionCoverQuery: t.Object({
    collectionTagId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiImageReadinglistCoverQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiImageBookmarkQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageNum: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    imageOffset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  getApiImageWebLinkQuery: t.Object({ url: t.Optional(t.String()) }),
  getApiImagePublisherQuery: t.Object({ publisherName: t.Optional(t.String()) }),
  getApiImagePersonCoverQuery: t.Object({
    personId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiImageUserCoverQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiImageCoverUploadQuery: t.Object({ filename: t.Optional(t.String()) }),
  getApiImageExternalSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiImageExternalSeriesResponse200: t.Array(ExternalCoverResponseDtoSchema),
  getApiImageExternalVolumeQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiImageExternalVolumeResponse200: t.Array(ExternalCoverResponseDtoSchema),
  getApiImageExternalChapterQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiImageExternalChapterResponse200: t.Array(ExternalCoverResponseDtoSchema),
  postApiKavitaPlusAuditEntriesQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiKavitaPlusAuditEntriesResponse200: t.Array(KavitaPlusAuditEntryDtoSchema),
  getApiKavitaPlusAuditEntriesSeriesBySeriesIdParams: t.Object({
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiKavitaPlusAuditMyActivityQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiKavitaPlusAuditMyActivityResponse200: t.Array(KavitaPlusAuditEntryDtoSchema),
  getApiKavitaPlusAuditFailedScrobbleEventsResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getApiV3ContentByBookIdAnnotationsParams: t.Object({ bookId: t.String() }),
  getApiV3ContentByBookIdAnnotationsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  patchApiV3ContentByBookIdAnnotationsParams: t.Object({ bookId: t.String() }),
  getApiKoreaderByApiKeyUsersAuthParams: t.Object({ apiKey: t.String() }),
  putApiKoreaderByApiKeySyncsProgressParams: t.Object({ apiKey: t.String() }),
  getApiKoreaderByApiKeySyncsProgressByEbookHashParams: t.Object({
    apiKey: t.String(),
    ebookHash: t.String(),
  }),
  getApiLibraryListQuery: t.Object({ path: t.Optional(t.String()) }),
  getApiLibraryListResponse200: t.Array(DirectoryDtoSchema),
  postApiLibraryHasFilesAtRootResponse200: t.Array(t.String()),
  getApiLibraryQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiLibraryLibrariesResponse200: t.Array(LibraryDtoSchema),
  getApiLibraryUserLibrariesQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiLibraryUserLibrariesResponse200: t.Array(LibraryDtoSchema),
  getApiLibraryJumpBarQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiLibraryJumpBarResponse200: t.Array(JumpKeyDtoSchema),
  postApiLibraryScanQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    force: t.Optional(t.Boolean({ default: false })),
  }),
  postApiLibraryFolderWatchRetryQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiLibraryWatchStatusQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiLibraryScanAllQuery: t.Object({ force: t.Optional(t.Boolean({ default: false })) }),
  postApiLibraryRefreshMetadataQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    force: t.Optional(t.Boolean({ default: true })),
    forceColorscape: t.Optional(t.Boolean({ default: true })),
  }),
  postApiLibraryRefreshMetadataMultipleQuery: t.Object({
    forceColorscape: t.Optional(t.Boolean({ default: true })),
  }),
  deleteApiLibraryDeleteQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteApiLibraryDeleteResponse200: t.Boolean(),
  deleteApiLibraryDeleteMultipleBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  getApiLibraryNameExistsQuery: t.Object({ name: t.Optional(t.String()) }),
  getApiLibraryNameExistsResponse200: t.Boolean(),
  getApiLibraryMetadataProvidersQuery: t.Object({
    libraryType: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4, 5], {
              description:
                'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiLibraryMetadataProvidersResponse200: t.Array(MetadataProviderSchema),
  getApiLibraryMetadataEnabledLibrariesResponse200: t.Array(LibraryTypeSchema),
  getApiLibraryScrobbleEnabledLibrariesResponse200: t.Array(LibraryTypeSchema),
  getApiLibraryTypeQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiLicenseValidLicenseQuery: t.Object({
    forceCheck: t.Optional(t.Boolean({ default: false })),
  }),
  getApiLicenseValidLicenseResponse200: t.Boolean(),
  getApiLicenseHasLicenseResponse200: t.Boolean(),
  getApiLicenseInfoQuery: t.Object({ forceCheck: t.Optional(t.Boolean({ default: false })) }),
  postApiLicenseResendLicenseResponse200: t.Boolean(),
  getApiLicenseProviderHealthQuery: t.Object({
    forceCheck: t.Optional(t.Boolean({ default: false })),
  }),
  getApiLicenseProviderHealthResponse200: t.Array(KavitaPlusProviderHealthSnapshotDtoSchema),
  getApiLicenseProductsResponse200: t.Array(KavitaPlusProductInfoDtoSchema),
  postApiLicenseRenewResponse200: t.String(),
  postApiLicenseChangeEmailResponse200: t.Boolean(),
  getApiLocaleResponse200: t.Array(KavitaLocaleSchema),
  postApiManageSeriesMetadataQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiManageSeriesMetadataResponse200: t.Array(ManageMatchSeriesDtoSchema),
  getApiMetadataGenresQuery: t.Object({
    libraryIds: t.Optional(t.String()),
    context: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('4')]),
            t.UnionEnum([1, 2, 4], {
              description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiMetadataGenresResponse200: t.Array(GenreTagDtoSchema),
  postApiMetadataGenresWithCountsResponse200: t.Array(BrowseGenreDtoSchema),
  getApiMetadataPeopleByRoleQuery: t.Object({
    role: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
              t.Literal('15'),
            ]),
            t.UnionEnum([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], {
              description:
                'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getApiMetadataPeopleByRoleResponse200: t.Array(PersonDtoSchema),
  getApiMetadataPeopleQuery: t.Object({ libraryIds: t.Optional(t.String()) }),
  getApiMetadataPeopleResponse200: t.Array(PersonDtoSchema),
  getApiMetadataTagsQuery: t.Object({ libraryIds: t.Optional(t.String()) }),
  getApiMetadataTagsResponse200: t.Array(TagDtoSchema),
  getApiMetadataReadinglistTagsResponse200: t.Array(ReadingListTagDtoSchema),
  postApiMetadataTagsWithCountsResponse200: t.Array(BrowseTagDtoSchema),
  getApiMetadataAgeRatingsQuery: t.Object({ libraryIds: t.Optional(t.String()) }),
  getApiMetadataAgeRatingsResponse200: t.Array(AgeRatingDtoSchema),
  getApiMetadataPublicationStatusQuery: t.Object({ libraryIds: t.Optional(t.String()) }),
  getApiMetadataPublicationStatusResponse200: t.Array(AgeRatingDtoSchema),
  getApiMetadataLanguagesQuery: t.Object({ libraryIds: t.Optional(t.String()) }),
  getApiMetadataLanguagesResponse200: t.Array(LanguageDtoSchema),
  getApiMetadataAllLanguagesResponse200: t.Array(LanguageDtoSchema),
  getApiMetadataAllBcp47LanguagesResponse200: t.Array(LanguageDtoSchema),
  getApiMetadataLanguageTitleQuery: t.Object({ code: t.Optional(t.String()) }),
  getApiMetadataLanguageTitleResponse200: t.String(),
  getApiMetadataSeriesDetailPlusQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryType: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4, 5], {
              description:
                'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiOAuthStartQuery: t.Object({
    upstream: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4], {
              description:
                'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiOAuthCallbackQuery: t.Object({
    upstream: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4], {
              description:
                'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    token: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
    refreshToken: t.Optional(t.String()),
    expiresIn: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiOpdsByApiKeyParams: t.Object({ apiKey: t.String() }),
  postApiOpdsByApiKeyParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeySmartFiltersByFilterIdParams: t.Object({
    apiKey: t.String(),
    filterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiOpdsByApiKeySmartFiltersByFilterIdQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeySmartFiltersParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeySmartFiltersQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyLibrariesParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeyLibrariesQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyWantToReadParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeyWantToReadQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyCollectionsParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeyCollectionsQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyCollectionsByCollectionIdParams: t.Object({
    collectionId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    apiKey: t.String(),
  }),
  getApiOpdsByApiKeyCollectionsByCollectionIdQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyReadingListParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeyReadingListQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyReadingListByReadingListIdParams: t.Object({
    readingListId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    apiKey: t.String(),
  }),
  getApiOpdsByApiKeyReadingListByReadingListIdQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyLibrariesByLibraryIdParams: t.Object({
    libraryId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    apiKey: t.String(),
  }),
  getApiOpdsByApiKeyLibrariesByLibraryIdQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyRecentlyAddedParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeyRecentlyAddedQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyRecentlyUpdatedParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeyRecentlyUpdatedQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeyOnDeckParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeyOnDeckQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getApiOpdsByApiKeySeriesParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeySeriesQuery: t.Object({ query: t.Optional(t.String()) }),
  getApiOpdsByApiKeySearchParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeySeriesBySeriesIdParams: t.Object({
    apiKey: t.String(),
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeIdParams: t.Object({
    apiKey: t.String(),
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    volumeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeIdChapterByChapterIdParams: t.Object({
    apiKey: t.String(),
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    volumeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeIdChapterByChapterIdDownloadByFilenameParams:
    t.Object({
      apiKey: t.String(),
      seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      volumeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      filename: t.String(),
    }),
  getApiOpdsByApiKeyImageParams: t.Object({ apiKey: t.String() }),
  getApiOpdsByApiKeyImageQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    saveProgress: t.Optional(t.Boolean({ default: true })),
  }),
  getApiOpdsByApiKeyFaviconParams: t.Object({ apiKey: t.String() }),
  postApiPanelsSaveProgressQuery: t.Object({ apiKey: t.Optional(t.String()) }),
  getApiPanelsGetProgressQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    apiKey: t.Optional(t.String()),
  }),
  getApiPersonQuery: t.Object({ name: t.Optional(t.String()) }),
  getApiPersonSearchQuery: t.Object({ queryString: t.Optional(t.String()) }),
  getApiPersonSearchResponse200: t.Array(PersonDtoSchema),
  getApiPersonRolesQuery: t.Object({
    personId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiPersonRolesResponse200: t.Array(PersonRoleSchema),
  postApiPersonAllQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiPersonAllResponse200: t.Array(BrowsePersonDtoSchema),
  getApiPersonCoversdbImageQuery: t.Object({
    personId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiPersonCoversdbImageResponse200: t.String(),
  getApiPersonSeriesKnownForQuery: t.Object({
    personId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiPersonSeriesKnownForResponse200: t.Array(SeriesDtoSchema),
  getApiPersonChaptersByRoleQuery: t.Object({
    personId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    role: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
              t.Literal('15'),
            ]),
            t.UnionEnum([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], {
              description:
                'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getApiPersonChaptersByRoleResponse200: t.Array(StandaloneChapterDtoSchema),
  postApiPersonValidAliasResponse200: t.Boolean(),
  postApiPluginAuthenticateQuery: t.Object({ apiKey: t.String(), pluginName: t.String() }),
  getApiPluginVersionQuery: t.Object({ apiKey: t.String() }),
  getApiPluginVersionResponse200: t.String(),
  getApiPluginParseQuery: t.Object({
    name: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
    libraryType: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4, 5], {
              description:
                'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiRatingOverallSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiRatingOverallChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderPdfQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    apiKey: t.Optional(t.String()),
    extractPdf: t.Optional(t.Boolean({ default: false })),
  }),
  getApiReaderImageQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
    extractPdf: t.Optional(t.Boolean({ default: false })),
  }),
  getApiReaderThumbnailQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageNum: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  getApiReaderBookmarkImageQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReaderFileDimensionsQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    extractPdf: t.Optional(t.Boolean({ default: false })),
  }),
  getApiReaderFileDimensionsResponse200: t.Array(FileDimensionDtoSchema),
  getApiReaderChapterInfoQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    extractPdf: t.Optional(t.Boolean({ default: false })),
    includeDimensions: t.Optional(t.Boolean({ default: false })),
  }),
  getApiReaderBookmarkInfoQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includeDimensions: t.Optional(t.Boolean({ default: true })),
  }),
  getApiReaderGetProgressQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderContinuePointQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReaderHasProgressQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReaderHasProgressResponse200: t.Boolean(),
  getApiReaderChapterBookmarksQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderChapterBookmarksResponse200: t.Array(BookmarkDtoSchema),
  postApiReaderAllBookmarksResponse200: t.Array(BookmarkDtoSchema),
  getApiReaderVolumeBookmarksQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReaderVolumeBookmarksResponse200: t.Array(BookmarkDtoSchema),
  getApiReaderSeriesBookmarksQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReaderSeriesBookmarksResponse200: t.Array(BookmarkDtoSchema),
  getApiReaderNextChapterQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    currentChapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderNextChapterResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getApiReaderPrevChapterQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    currentChapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderPrevChapterResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getApiReaderTimeLeftQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReaderTimeLeftForChapterQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderPtocQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderPtocResponse200: t.Array(PersonalToCDtoSchema),
  deleteApiReaderPtocQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageNum: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.String()),
  }),
  getApiReaderPromptRereadSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderPromptRereadVolumeQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReaderPromptRereadChapterQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReaderFirstProgressDateQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReaderFirstProgressDateResponse200: t.Date(),
  getApiReadingListQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteApiReadingListQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiReadingListListsQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    includePromoted: t.Optional(t.Boolean({ default: true })),
    sortByLastModified: t.Optional(t.Boolean({ default: false })),
  }),
  postApiReadingListListsResponse200: t.Array(ReadingListDtoSchema),
  postApiReadingListAllQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiReadingListAllResponse200: t.Array(ReadingListDtoSchema),
  getApiReadingListListsForSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReadingListListsForSeriesResponse200: t.Array(ReadingListDtoSchema),
  getApiReadingListListsForChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReadingListListsForChapterResponse200: t.Array(ReadingListDtoSchema),
  getApiReadingListItemsQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReadingListItemsResponse200: t.Array(ReadingListItemDtoSchema),
  postApiReadingListRemoveReadQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReadingListPeopleQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    role: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
              t.Literal('15'),
            ]),
            t.UnionEnum([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], {
              description:
                'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getApiReadingListPeopleResponse200: t.Array(PersonDtoSchema),
  getApiReadingListAllPeopleQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReadingListAllPeopleResponse200: t.Array(PersonDtoSchema),
  getApiReadingListNextChapterQuery: t.Object({
    currentChapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReadingListNextChapterResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getApiReadingListPrevChapterQuery: t.Object({
    currentChapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReadingListPrevChapterResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getApiReadingListNameExistsQuery: t.Object({ name: t.Optional(t.String()) }),
  getApiReadingListNameExistsResponse200: t.Boolean(),
  getApiReadingListInfoQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiReadingListExportAsCblQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    asV2: t.Optional(t.Boolean({ default: false })),
  }),
  postApiReadingListRegenerateCoverQuery: t.Object({
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReadingProfileAllResponse200: t.Array(UserReadingProfileDtoSchema),
  getApiReadingProfileByLibraryIdBySeriesIdParams: t.Object({
    libraryId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiReadingProfileByLibraryIdBySeriesIdQuery: t.Object({
    skipImplicit: t.Optional(t.Boolean()),
    deviceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReadingProfileSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReadingProfileSeriesResponse200: t.Array(UserReadingProfileDtoSchema),
  postApiReadingProfileSeriesQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    deviceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiReadingProfileLibraryQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReadingProfileLibraryResponse200: t.Array(UserReadingProfileDtoSchema),
  postApiReadingProfilePromoteQuery: t.Object({
    profileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    deviceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiReadingProfileUpdateParentQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    deviceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  deleteApiReadingProfileQuery: t.Object({
    profileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiReadingProfileSeriesBySeriesIdParams: t.Object({
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiReadingProfileSeriesBySeriesIdBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  deleteApiReadingProfileSeriesBySeriesIdParams: t.Object({
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiReadingProfileLibraryByLibraryIdParams: t.Object({
    libraryId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiReadingProfileLibraryByLibraryIdBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  deleteApiReadingProfileLibraryByLibraryIdParams: t.Object({
    libraryId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiReadingProfileSetDevicesQuery: t.Object({
    profileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiReadingProfileSetDevicesBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  deleteApiReviewSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  deleteApiReviewChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReviewAllQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    rating: t.Optional(t.Number({ format: 'float' })),
    filterQuery: t.Optional(t.String()),
  }),
  getApiReviewAllResponse200: t.Array(UserReviewExtendedDtoSchema),
  getApiReviewMySeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiScrobblingScrobbleSettingsResponse200: t.Array(ScrobbleProviderDtoSchema),
  postApiScrobblingUpdateScrobbleSettingsQuery: t.Object({
    provider: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 5, 6], {
              description:
                'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 5 | 6 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  postApiScrobblingGenerateScrobbleEventsQuery: t.Object({
    scrobbleProvider: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 5, 6], {
              description:
                'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 5 | 6 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  postApiScrobblingGenerateScrobbleEventsAllResponse200: t.Boolean(),
  getApiScrobblingTokenExpiredQuery: t.Object({
    provider: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 5, 6], {
              description:
                'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 5 | 6 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiScrobblingTokenExpiredResponse200: t.Boolean(),
  getApiScrobblingExpiredTokensResponse200: t.Array(ScrobbleProviderSchema),
  getApiScrobblingScrobbleErrorsResponse200: t.Array(ScrobbleErrorDtoSchema),
  postApiScrobblingScrobbleEventsQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiScrobblingScrobbleEventsResponse200: t.Array(ScrobbleEventDtoSchema),
  getApiScrobblingHoldsResponse200: t.Array(ScrobbleHoldDtoSchema),
  getApiScrobblingHasHoldQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiScrobblingHasHoldResponse200: t.Boolean(),
  getApiScrobblingLibraryAllowsScrobblingQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiScrobblingLibraryAllowsScrobblingResponse200: t.Boolean(),
  postApiScrobblingAddHoldQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  deleteApiScrobblingRemoveHoldQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiScrobblingBulkRemoveEventsBody: t.Array(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  deleteApiScrobblingRemoveErrorByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiScrobblingRetryScrobbleResponse200: t.Boolean(),
  getApiScrobblingNextScrobbleTimeResponse200: t.Union([t.Date(), t.Null()]),
  getApiSearchSeriesForMangafileQuery: t.Object({
    mangaFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiSearchSeriesForChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiSearchSearchQuery: t.Object({
    queryString: t.Optional(t.String()),
    includeChapterAndFiles: t.Optional(t.Boolean({ default: true })),
  }),
  getApiSearchChaptersBySeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSearchChaptersBySeriesResponse200: t.Array(ChapterDtoSchema),
  postApiSeriesV2Query: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiSeriesV2Response200: t.Array(SeriesDtoSchema),
  getApiSeriesBySeriesIdParams: t.Object({
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiSeriesBySeriesIdParams: t.Object({
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiSeriesBySeriesIdResponse200: t.Boolean(),
  getApiSeriesVolumesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesVolumesResponse200: t.Array(VolumeDtoSchema),
  getApiSeriesVolumeQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesChapterQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiSeriesRecentlyAddedV2Query: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiSeriesRecentlyAddedV2Response200: t.Array(SeriesDtoSchema),
  postApiSeriesRecentlyUpdatedSeriesQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiSeriesRecentlyUpdatedSeriesResponse200: t.Array(GroupedSeriesDtoSchema),
  postApiSeriesAllV2Query: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    context: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('4')]),
            t.UnionEnum([1, 2, 4], {
              description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  postApiSeriesAllV2Response200: t.Array(SeriesDtoSchema),
  postApiSeriesOnDeckQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  postApiSeriesOnDeckResponse200: t.Array(SeriesDtoSchema),
  postApiSeriesRemoveFromOnDeckQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesCurrentlyReadingQuery: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesCurrentlyReadingResponse200: t.Array(SeriesDtoSchema),
  getApiSeriesMetadataQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesSeriesByCollectionQuery: t.Object({
    collectionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesSeriesByCollectionResponse200: t.Array(SeriesDtoSchema),
  postApiSeriesSeriesByIdsResponse200: t.Array(SeriesDtoSchema),
  getApiSeriesAgeRatingQuery: t.Object({
    ageRating: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiSeriesAgeRatingResponse200: t.String(),
  getApiSeriesSeriesDetailQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesRelatedQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    relation: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
              t.Literal('16'),
            ]),
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16], {
              description:
                'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 16 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getApiSeriesRelatedResponse200: t.Array(SeriesDtoSchema),
  getApiSeriesAllRelatedQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesExternalSeriesDetailQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    mangaBakaId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hardcoverId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    recommendedSeriesId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiSeriesNextExpectedQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiSeriesUpdateMatchQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    provider: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([2, 3, 4], {
              description:
                'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  postApiSeriesDontMatchQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    dontMatch: t.Optional(t.Boolean()),
  }),
  getApiSeriesMatchInfoQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiSeriesSeriesWithAnnotationsResponse200: t.Array(SeriesDtoSchema),
  getApiServerDebugExportByExportIdParams: t.Object({ exportId: t.String() }),
  getApiServerCheckUpdateQuery: t.Object({
    forceRefresh: t.Optional(t.Boolean({ default: false })),
  }),
  getApiServerCheckOutOfDateQuery: t.Object({
    stableOnly: t.Optional(t.Boolean({ default: true })),
  }),
  getApiServerCheckOutOfDateResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getApiServerChangelogQuery: t.Object({
    count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  getApiServerChangelogResponse200: t.Array(UpdateNotificationDtoSchema),
  getApiServerJobsResponse200: t.Array(JobDtoSchema),
  getApiServerMediaErrorsResponse200: t.Array(MediaErrorDtoSchema),
  postApiServerMediaErrorsDismissBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  postApiServerMediaErrorsUndismissBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  getApiServerMediaErrorsForSeriesQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiServerMediaErrorsForSeriesResponse200: t.Array(MediaErrorDtoSchema),
  getApiServerIsTaskRunningQuery: t.Object({
    methodName: t.Optional(t.String()),
    queue: t.Optional(t.String()),
  }),
  getApiServerIsTaskRunningResponse200: t.Boolean(),
  getApiSettingsBaseUrlResponse200: t.String(),
  getApiSettingsIsEmailSetupQuery: t.Object({
    forDevice: t.Optional(t.Boolean({ default: false })),
  }),
  getApiSettingsIsEmailSetupResponse200: t.Boolean(),
  getApiSettingsTaskFrequenciesResponse200: t.Array(t.String()),
  getApiSettingsLibraryTypesResponse200: t.Array(t.String()),
  getApiSettingsLogLevelsResponse200: t.Array(t.String()),
  getApiSettingsOpdsEnabledResponse200: t.Boolean(),
  getApiSettingsKoboEnabledResponse200: t.Boolean(),
  getApiSettingsIsValidCronQuery: t.Object({ cronExpression: t.Optional(t.String()) }),
  getApiSettingsIsValidCronResponse200: t.Boolean(),
  getApiStatsServerCountPublicationStatusResponse200: t.Array(PublicationStatusStatCountSchema),
  getApiStatsServerCountMangaFormatResponse200: t.Array(MangaFormatStatCountSchema),
  getApiStatsPopularDecadesResponse200: t.Array(StatBucketDtoSchema),
  getApiStatsPopularLibrariesResponse200: t.Array(LibraryDtoStatCountSchema),
  getApiStatsPopularSeriesResponse200: t.Array(SeriesDtoStatCountSchema),
  getApiStatsPopularReadingListResponse200: t.Array(SeriesDtoStatCountSchema),
  getApiStatsPopularGenresResponse200: t.Array(GenreTagDtoStatCountSchema),
  getApiStatsPopularTagsResponse200: t.Array(TagDtoStatCountSchema),
  getApiStatsPopularPeopleQuery: t.Object({
    role: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
              t.Literal('15'),
            ]),
            t.UnionEnum([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], {
              description:
                'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  getApiStatsPopularPeopleResponse200: t.Array(PersonDtoStatCountSchema),
  getApiStatsMostActiveUsersQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiStatsMostActiveUsersResponse200: t.Array(TopReadDtoSchema),
  getApiStatsServerFileBreakdownResponse200: t.Array(FileExtensionBreakdownDtoSchema),
  getApiStatsServerFileExtensionQuery: t.Object({ fileExtension: t.Optional(t.String()) }),
  getApiStatsReadingCountsQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsReadingCountsResponse200: t.Array(DateTimeStatCountWithFormatSchema),
  getApiStatsDayBreakdownQuery: t.Object({
    userId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  getApiStatsDayBreakdownResponse200: t.Array(DayOfWeekStatCountSchema),
  getApiStatsPagesPerYearQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsPagesPerYearResponse200: t.Array(Int32StatCountSchema),
  getApiStatsWordsPerYearQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsWordsPerYearResponse200: t.Array(Int32StatCountSchema),
  getApiStatsFilesAddedOverTimeResponse200: t.Array(DateTimeStatCountWithFormatSchema),
  getApiStatsReadingActivityQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsReadingActivityResponse200: t.Record(t.String(), ReadingActivityGraphEntryDtoSchema),
  getApiStatsReadingPaceQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    booksOnly: t.Optional(t.Boolean()),
  }),
  getApiStatsGenreBreakdownQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsTagBreakdownQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsPageSpreadQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsWordSpreadQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsFavoriteAuthorsQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsAvgTimeByHourQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsReadsByMonthQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsReadsByMonthResponse200: t.Array(YearMonthGroupingDtoStatCountSchema),
  getApiStatsTotalReadsQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsTotalReadsResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  getApiStatsUserStatsQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsUserReadQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsReadingHistoryQuery: t.Object({
    StartDate: t.Optional(t.Date()),
    TimeZoneId: t.Optional(t.String()),
    EndDate: t.Optional(t.Date()),
    Libraries: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsReadingHistoryResponse200: t.Array(ReadingHistoryItemDtoSchema),
  getApiStatsReadingHistorySeriesBySeriesIdParams: t.Object({
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiStatsReadingHistorySeriesBySeriesIdQuery: t.Object({
    tzId: t.Optional(t.String()),
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiStatsReadingHistorySeriesBySeriesIdResponse200: t.Array(ReadingHistoryItemDtoSchema),
  getApiStreamDashboardQuery: t.Object({ visibleOnly: t.Optional(t.Boolean({ default: true })) }),
  getApiStreamDashboardResponse200: t.Array(DashboardStreamDtoSchema),
  getApiStreamSidenavQuery: t.Object({ visibleOnly: t.Optional(t.Boolean({ default: true })) }),
  getApiStreamSidenavResponse200: t.Array(SideNavStreamDtoSchema),
  getApiStreamExternalSourcesResponse200: t.Array(ExternalSourceDtoSchema),
  postApiStreamExternalSourceExistsResponse200: t.Boolean(),
  deleteApiStreamDeleteExternalSourceQuery: t.Object({
    externalSourceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiStreamAddDashboardStreamQuery: t.Object({
    smartFilterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiStreamAddSidenavStreamQuery: t.Object({
    smartFilterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiStreamAddSidenavStreamFromExternalSourceQuery: t.Object({
    externalSourceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteApiStreamSmartFilterSideNavStreamQuery: t.Object({
    sideNavStreamId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteApiStreamSmartFilterDashboardStreamQuery: t.Object({
    dashboardStreamId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiTachiyomiLatestChapterQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiTachiyomiMarkChapterUntilAsReadQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterNumber: t.Optional(t.Number({ format: 'float' })),
    generateReadingSessions: t.Optional(t.Boolean({ default: true })),
  }),
  postApiTachiyomiMarkChapterUntilAsReadResponse200: t.Boolean(),
  getApiThemeResponse200: t.Array(SiteThemeDtoSchema),
  deleteApiThemeQuery: t.Object({
    themeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  deleteApiThemeResponse200: t.Array(DownloadableSiteThemeDtoSchema),
  getApiThemeDownloadContentQuery: t.Object({
    themeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiThemeDownloadContentResponse200: t.String(),
  getApiThemeBrowseResponse200: t.Array(DownloadableSiteThemeDtoSchema),
  postApiThemeUploadThemeBody: t.Form({ formFile: t.Optional(t.File({ description: '' })) }),
  postApiUploadUploadByUrlResponse200: t.String(),
  postApiUploadUploadChapterCoverQuery: t.Object({
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  postApiUploadUploadChapterCoverResponse200: t.String(),
  postApiUploadUploadVolumeCoverQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiUploadUploadVolumeCoverResponse200: t.String(),
  postApiUploadUploadSeriesCoverQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiUploadUploadSeriesCoverResponse200: t.String(),
  postApiUploadUploadByFileBody: t.Form({
    file: t.Optional(t.File({ description: 'The image file to stage' })),
  }),
  postApiUploadUploadByFileResponse200: t.String(),
  deleteApiUsersDeleteUserQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiUsersQuery: t.Object({ includePending: t.Optional(t.Boolean({ default: false })) }),
  getApiUsersResponse200: t.Array(MemberDtoSchema),
  getApiUsersProfileInfoQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiUsersHasProfileSharedQuery: t.Object({
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiUsersHasProfileSharedResponse200: t.Boolean(),
  getApiUsersHasReadingProgressQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiUsersHasReadingProgressResponse200: t.Boolean(),
  getApiUsersHasLibraryAccessQuery: t.Object({
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiUsersHasLibraryAccessResponse200: t.Boolean(),
  getApiUsersKoboSyncPointsResponse200: t.Array(KoboSyncPointDtoSchema),
  deleteApiUsersKoboSyncPointQuery: t.Object({
    syncPointId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiUsersNamesResponse200: t.Array(t.String()),
  getApiUsersTokensResponse200: t.Array(UserTokenInfoDtoSchema),
  getApiVolumeQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  deleteApiVolumeQuery: t.Object({
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  deleteApiVolumeResponse200: t.Boolean(),
  postApiVolumeMultipleBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  postApiVolumeMultipleResponse200: t.Boolean(),
  postApiWantToReadV2Query: t.Object({
    PageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiWantToReadV2Response200: t.Array(SeriesDtoSchema),
  getApiWantToReadQuery: t.Object({
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getApiWantToReadResponse200: t.Boolean(),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
