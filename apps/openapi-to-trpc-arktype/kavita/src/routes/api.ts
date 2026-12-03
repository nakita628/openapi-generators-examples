import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivitySnapshotDtoSchema,
  AgeRatingDtoSchema,
  AgeRatingSchema,
  AnnotationDtoSchema,
  AnnotationFilterDtoSchema,
  AnnotationFilterStatementDtoSchema,
  AnnotationSortOptionDtoSchema,
  AppUserCollectionDtoSchema,
  AuditStatusSchema,
  AuditSubjectTypeSchema,
  AuthKeyDtoSchema,
  AuthKeyExpiresAtDtoSchema,
  AuthorityValidationDtoSchema,
  AuthorityValidationResultSchema,
  BookChapterItemSchema,
  BookInfoDtoSchema,
  BookPageLayoutModeSchema,
  BookmarkDtoSchema,
  BookmarkInfoDtoSchema,
  BreakPointSchema,
  BrowseGenreDtoSchema,
  BrowsePersonDtoSchema,
  BrowseTagDtoSchema,
  BulkActionDtoSchema,
  BulkChapterSizeRequestSchema,
  BulkReadingListSizeRequestSchema,
  BulkRemoveBookmarkForSeriesDtoSchema,
  BulkSeriesSizeRequestSchema,
  BulkSetSeriesProfilesSchema,
  BulkUpdateSideNavStreamVisibilityDtoSchema,
  BulkVolumeSizeRequestSchema,
  CancelKavitaPlusLicenseDtoSchema,
  CblFinalizeRequestDtoSchema,
  CblImportSummaryDtoSchema,
  CblReValidateRequestDtoSchema,
  CblRepoBrowseResultDtoSchema,
  CblRepoImportRequestDtoSchema,
  CblSavedFileDtoSchema,
  ChangeEmailOnLicenseDtoSchema,
  ChapterDetailPlusDtoSchema,
  ChapterDtoSchema,
  ChapterInfoDtoSchema,
  ChapterRestoreInfoDtoSchema,
  CheckForFilesInFolderRootsDtoSchema,
  ClientDeviceDtoSchema,
  CollectionTagBulkAddDtoSchema,
  ColorScapeDtoSchema,
  ConfirmEmailDtoSchema,
  ConfirmEmailUpdateDtoSchema,
  ConfirmMigrationEmailDtoSchema,
  ConfirmPasswordResetDtoSchema,
  CopySettingsFromLibraryDtoSchema,
  CreateEmailDeviceDtoSchema,
  CreatePersonalToCDtoSchema,
  CreateReadingListDtoSchema,
  CreateRemapRuleDtoSchema,
  DashboardStreamDtoSchema,
  DateTimeStatCountWithFormatSchema,
  DayOfWeekStatCountSchema,
  DecodeFilterDtoSchema,
  DeleteCollectionsDtoSchema,
  DeleteReadingListsDtoSchema,
  DeleteSeriesDtoSchema,
  DeviceClientBreakdownDtoSchema,
  DirectoryDtoSchema,
  DownloadBookmarkDtoSchema,
  DownloadableSiteThemeDtoSchema,
  EmailDeviceDtoSchema,
  EmailHistoryDtoSchema,
  EmailTestResultDtoSchema,
  EpubFontDtoSchema,
  ExternalCoverResponseDtoSchema,
  ExternalSeriesDetailDtoSchema,
  ExternalSourceDtoSchema,
  FieldMappingsImportResultDtoSchema,
  FileDimensionDtoSchema,
  FileExtensionBreakdownDtoSchema,
  FilterCombinationSchema,
  FilterEntityTypeSchema,
  FolderWatchStatusDtoSchema,
  FontDeleteResultDtoSchema,
  GenreTagDtoSchema,
  GenreTagDtoStatCountSchema,
  GroupedSeriesDtoSchema,
  HourEstimateRangeDtoSchema,
  IFilterDtoSchema,
  ImportFieldMappingsDtoSchema,
  Int32StatCountSchema,
  InviteUserDtoSchema,
  InviteUserResponseSchema,
  JobDtoSchema,
  JumpKeyDtoSchema,
  KavitaLocaleSchema,
  KavitaPlusAuditCategorySchema,
  KavitaPlusAuditEntryDtoSchema,
  KavitaPlusAuditSeriesInfoDtoSchema,
  KavitaPlusAuditStatsDtoSchema,
  KavitaPlusLicenseUsageDtoSchema,
  KavitaPlusMyAuditStatsDtoSchema,
  KavitaPlusProductInfoDtoSchema,
  KavitaPlusProviderHealthSnapshotDtoSchema,
  KavitaPlusRegisterResultDtoSchema,
  KepubifyStatusDtoSchema,
  KoboSyncPointDtoSchema,
  KoreaderProgressUpdateDtoSchema,
  LanguageDtoSchema,
  LayoutModeSchema,
  LibraryDtoSchema,
  LibraryDtoStatCountSchema,
  LibraryTypeSchema,
  LicenseInfoDtoSchema,
  LoginDtoSchema,
  MalStackDtoSchema,
  ManageMatchSeriesDtoSchema,
  MangaFormatStatCountSchema,
  MarkChapterReadDtoSchema,
  MarkMultipleSeriesAsReadDtoSchema,
  MarkReadDtoSchema,
  MarkVolumeReadDtoSchema,
  MarkVolumesReadDtoSchema,
  MatchSeriesDtoSchema,
  MatchSeriesInfoDtoSchema,
  MatchSeriesResultDtoSchema,
  MatchStateOptionSchema,
  MatchedExternalSeriesCountDtoSchema,
  MediaErrorDtoSchema,
  MemberDtoSchema,
  MemberInfoDtoSchema,
  MetadataProviderSchema,
  MetadataSettingsDtoSchema,
  MostReadAuthorsDtoSchema,
  NextExpectedChapterDtoSchema,
  OAuthUpstreamSchema,
  OidcPublicConfigDtoSchema,
  PageSplitOptionSchema,
  ParseBulkRequestDtoSchema,
  ParseBulkResponseDtoSchema,
  ParseResultDtoSchema,
  PdfScrollModeSchema,
  PdfSpreadModeSchema,
  PdfThemeSchema,
  PersonAliasCheckDtoSchema,
  PersonDtoSchema,
  PersonDtoStatCountSchema,
  PersonFilterDtoSchema,
  PersonFilterStatementDtoSchema,
  PersonMergeDtoSchema,
  PersonRoleSchema,
  PersonSortOptionDtoSchema,
  PersonalToCDtoSchema,
  PlusMediaFormatSchema,
  ProfileStatBarDtoSchema,
  ProgressDtoSchema,
  PromoteCollectionsDtoSchema,
  PromoteReadingListsDtoSchema,
  PublicationStatusStatCountSchema,
  QueryContextSchema,
  RatingDtoSchema,
  ReadStatusTransitionRuleSchema,
  ReadTimeByHourDtoSchema,
  ReaderModeSchema,
  ReadingActivityGraphEntryDtoSchema,
  ReadingDirectionSchema,
  ReadingHistoryItemDtoSchema,
  ReadingListDtoSchema,
  ReadingListFilterDtoSchema,
  ReadingListFilterStatementDtoSchema,
  ReadingListInfoDtoSchema,
  ReadingListItemDtoSchema,
  ReadingListSortOptionDtoSchema,
  ReadingListTagDtoSchema,
  ReadingPaceDtoSchema,
  ReadingProfileKindSchema,
  ReadingSessionDtoSchema,
  RefreshSeriesDtoSchema,
  RegisterDtoSchema,
  RelatedSeriesDtoSchema,
  RelationKindSchema,
  RemapRuleDtoSchema,
  RemoveBookmarkForSeriesDtoSchema,
  RenewKavitaPlusLicenseDtoSchema,
  RereadDtoSchema,
  ResetPasswordDtoSchema,
  ReviewScrobbleTargetSchema,
  RotateAuthKeyRequestDtoSchema,
  RunMetadataMappingsRequestDtoSchema,
  ScalingOptionSchema,
  ScanFolderDtoSchema,
  ScrobbleErrorDtoSchema,
  ScrobbleEventDtoSchema,
  ScrobbleEventSortFieldSchema,
  ScrobbleHoldDtoSchema,
  ScrobbleProviderDtoSchema,
  ScrobbleProviderSchema,
  SearchResultGroupDtoSchema,
  SendSeriesToEmailDeviceDtoSchema,
  SendToEmailDeviceDtoSchema,
  SeriesByIdsDtoSchema,
  SeriesDetailDtoSchema,
  SeriesDetailPlusDtoSchema,
  SeriesDtoSchema,
  SeriesDtoStatCountSchema,
  SeriesFilterStatementDtoSchema,
  SeriesFilterV2DtoSchema,
  SeriesMetadataDtoSchema,
  SeriesSortOptionDtoSchema,
  ServerInfoSlimDtoSchema,
  ServerSettingDtoSchema,
  ServerStatisticsDtoSchema,
  SideNavStreamDtoSchema,
  SiteThemeDtoSchema,
  SmartFilterDtoSchema,
  SpreadStatsDtoSchema,
  StandaloneChapterDtoSchema,
  StatBucketDtoSchema,
  StringBreakDownDtoSchema,
  StringStatCountSchema,
  TachiyomiChapterDtoSchema,
  TagDtoSchema,
  TagDtoStatCountSchema,
  TokenRequestDtoSchema,
  TopReadDtoSchema,
  UndoKoboRemoveBookDtoSchema,
  UpdateAgeRestrictionDtoSchema,
  UpdateChapterDtoSchema,
  UpdateClientDeviceNameDtoSchema,
  UpdateDefaultThemeDtoSchema,
  UpdateEmailDeviceDtoSchema,
  UpdateEmailDtoSchema,
  UpdateKepubifyDtoSchema,
  UpdateLibraryDtoSchema,
  UpdateLibraryForUserDtoSchema,
  UpdateLicenseDtoSchema,
  UpdateNotificationDtoSchema,
  UpdatePersonDtoSchema,
  UpdateRatingDtoSchema,
  UpdateReadingListByChapterDtoSchema,
  UpdateReadingListByMultipleDtoSchema,
  UpdateReadingListByMultipleSeriesDtoSchema,
  UpdateReadingListBySeriesDtoSchema,
  UpdateReadingListByVolumeDtoSchema,
  UpdateReadingListDtoSchema,
  UpdateReadingListPositionSchema,
  UpdateRelatedSeriesDtoSchema,
  UpdateScrobbleProviderDtoSchema,
  UpdateSeriesDtoSchema,
  UpdateSeriesForTagDtoSchema,
  UpdateSeriesMetadataDtoSchema,
  UpdateStreamPositionDtoSchema,
  UpdateUserDtoSchema,
  UpdateUserReviewDtoSchema,
  UpdateUsernameRequestDtoSchema,
  UpdateVolumeDtoSchema,
  UpdateWantToReadDtoSchema,
  UploadCoverFileDtoSchema,
  UploadUrlDtoSchema,
  UserDtoSchema,
  UserParamsSchema,
  UserPreferencesDtoSchema,
  UserRatingAndReviewDtoSchema,
  UserReadStatisticsSchema,
  UserReadingProfileDtoSchema,
  UserReviewDtoSchema,
  UserReviewExtendedDtoSchema,
  UserTokenInfoDtoSchema,
  VolumeDtoSchema,
  WritingStyleSchema,
  YearMonthGroupingDtoStatCountSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAccountOidcAuthenticated: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountClearOidcLink: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccount: t.procedure.output(UserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountResetPassword: t.procedure.input(ResetPasswordDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountRegister: t.procedure
    .input(RegisterDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountLogin: t.procedure
    .input(LoginDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountRefreshAccount: t.procedure.output(UserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountRefreshToken: t.procedure
    .input(TokenRequestDtoSchema)
    .output(TokenRequestDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountRoles: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountUpdateUsername: t.procedure
    .input(UpdateUsernameRequestDtoSchema)
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdateEmail: t.procedure
    .input(UpdateEmailDtoSchema)
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdateAgeRestriction: t.procedure
    .input(UpdateAgeRestrictionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdate: t.procedure.input(UpdateUserDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountInviteUrl: t.procedure
    .input(
      type({
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'withBaseUrl?': 'boolean',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountInvite: t.procedure
    .input(InviteUserDtoSchema)
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountConfirmEmail: t.procedure
    .input(ConfirmEmailDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountConfirmEmailUpdate: t.procedure.input(ConfirmEmailUpdateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountConfirmPasswordReset: t.procedure
    .input(ConfirmPasswordResetDtoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountForgotPassword: t.procedure
    .input(type({ 'email?': 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountEmailConfirmed: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountConfirmMigrationEmail: t.procedure
    .input(ConfirmMigrationEmailDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountResendConfirmationEmail: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountOpdsUrl: t.procedure
    .input(type({ 'authKeyName?': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountIsEmailValid: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountAuthKeys: t.procedure.output(type(AuthKeyDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountRotateAuthKey: t.procedure
    .input(
      type({
        'authKeyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        keyLength:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 8 & number.integer <= 32',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expiresUtc?': 'string | null',
      }),
    )
    .output(AuthKeyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountCreateAuthKey: t.procedure
    .input(RotateAuthKeyRequestDtoSchema)
    .output(AuthKeyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountAuthKey: t.procedure
    .input(type({ 'authKeyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiActivityCurrent: t.procedure.output(type(ReadingSessionDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminExists: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAnnotationAllFiltered: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'statements?': type(type(AnnotationFilterStatementDtoSchema).array()).or('null'),
        'combination?': FilterCombinationSchema,
        'sortOptions?': AnnotationSortOptionDtoSchema,
        'entityType?': FilterEntityTypeSchema,
        'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(AnnotationDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAll: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(AnnotationDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAllForSeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AnnotationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAnnotationId: t.procedure
    .input(type({ annotationId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AnnotationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationCreate: t.procedure
    .input(AnnotationDtoSchema)
    .output(AnnotationDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationUpdate: t.procedure
    .input(AnnotationDtoSchema)
    .output(AnnotationDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationLike: t.procedure
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationUnlike: t.procedure
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAnnotation: t.procedure
    .input(
      type({ 'annotationId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationBulkDelete: t.procedure
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationExportFilter: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'statements?': type(type(AnnotationFilterStatementDtoSchema).array()).or('null'),
        'combination?': FilterCombinationSchema,
        'sortOptions?': AnnotationSortOptionDtoSchema,
        'entityType?': FilterEntityTypeSchema,
        'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationExport: t.procedure
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookInfo: t.procedure
    .input(type({ chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BookInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookResources: t.procedure
    .input(
      type({
        chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'file?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdChapters: t.procedure
    .input(type({ chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(BookChapterItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookPage: t.procedure
    .input(
      type({
        chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblSync: t.procedure
    .input(
      type({
        'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblFileImport: t.procedure.output(CblSavedFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCblUploadCblFile: t.procedure
    .input(UploadUrlDtoSchema)
    .output(CblSavedFileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRepoImport: t.procedure
    .input(CblRepoImportRequestDtoSchema)
    .output(type(CblSavedFileDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblReValidate: t.procedure
    .input(CblReValidateRequestDtoSchema)
    .output(CblImportSummaryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblFinalizeImport: t.procedure
    .input(CblFinalizeRequestDtoSchema)
    .output(CblImportSummaryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblRemapRules: t.procedure.output(type(RemapRuleDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCblRemapRules: t.procedure
    .input(CreateRemapRuleDtoSchema)
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblRemapRulesAll: t.procedure.output(type(RemapRuleDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCblRemapRulesIdPromote: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesIdDemote: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cblSeriesName?': 'string | null',
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'cblVolume?': 'string | null',
        'cblNumber?': 'string | null',
      }),
    )
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCblRemapRulesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblBrowse: t.procedure
    .input(type({ 'path?': 'string' }))
    .output(CblRepoBrowseResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapter: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiChapter: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapterRestoreInfo: t.procedure
    .input(type({ 'syncPointId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(ChapterRestoreInfoDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChapterDeleteMultiple: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'chapterIds?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChapterUpdate: t.procedure
    .input(UpdateChapterDtoSchema)
    .output(ChapterDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapterChapterDetailPlus: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChapterDetailPlusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollection: t.procedure
    .input(type({ 'ownedOnly?': 'boolean', 'sortByLastModified?': 'boolean' }))
    .output(type(AppUserCollectionDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCollection: t.procedure
    .input(type({ 'tagId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionSingle: t.procedure
    .input(
      type({ 'collectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(AppUserCollectionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionAllSeries: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ownedOnly?': 'boolean',
      }),
    )
    .output(type(AppUserCollectionDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionNameExists: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionUpdate: t.procedure
    .input(AppUserCollectionDtoSchema)
    .output(AppUserCollectionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionPromoteMultiple: t.procedure.input(PromoteCollectionsDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCollectionDeleteMultiple: t.procedure.input(DeleteCollectionsDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCollectionUpdateForSeries: t.procedure
    .input(CollectionTagBulkAddDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionUpdateSeries: t.procedure.input(UpdateSeriesForTagDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCollectionMalStacks: t.procedure.output(type(MalStackDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCollectionImportStack: t.procedure.input(MalStackDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiColorScapeSeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeVolume: t.procedure
    .input(type({ 'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeChapter: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapePerson: t.procedure
    .input(type({ 'personId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeReadingList: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeCollection: t.procedure
    .input(
      type({ 'collectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceCreate: t.procedure
    .input(CreateEmailDeviceDtoSchema)
    .output(EmailDeviceDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceUpdate: t.procedure
    .input(UpdateEmailDeviceDtoSchema)
    .output(EmailDeviceDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDevice: t.procedure.output(type(EmailDeviceDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiDevice: t.procedure
    .input(type({ 'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceSendTo: t.procedure.input(SendToEmailDeviceDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDeviceSendSeriesTo: t.procedure.input(SendSeriesToEmailDeviceDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDeviceClientDevices: t.procedure
    .input(type({ 'includeInactive?': 'boolean' }))
    .output(type(ClientDeviceDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeviceClientAllDevices: t.procedure
    .input(type({ 'includeInactive?': 'boolean' }))
    .output(type(ClientDeviceDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDeviceClientDevice: t.procedure
    .input(
      type({ 'clientDeviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceClientUpdateName: t.procedure.input(UpdateClientDeviceNameDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDownloadVolumeSize: t.procedure
    .input(type({ 'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkVolumeSize: t.procedure
    .input(BulkVolumeSizeRequestSchema)
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadChapterSize: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkChapterSize: t.procedure
    .input(BulkChapterSizeRequestSchema)
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadSeriesSize: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadReadinglistSize: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkReadinglistSize: t.procedure
    .input(BulkReadingListSizeRequestSchema)
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkSeriesSize: t.procedure
    .input(BulkSeriesSizeRequestSchema)
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadVolume: t.procedure
    .input(
      type({
        'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'correlationId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadChapter: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'correlationId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadSeries: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'correlationId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBookmarks: t.procedure.input(DownloadBookmarkDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiEmailAll: t.procedure.output(type(EmailHistoryDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilterUpdateSeries: t.procedure.input(SeriesFilterV2DtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilterUpdateReadingList: t.procedure.input(ReadingListFilterDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilterUpdatePerson: t.procedure.input(PersonFilterDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilterUpdateAnnotation: t.procedure.input(AnnotationFilterDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFilter: t.procedure.output(type(SmartFilterDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiFilter: t.procedure
    .input(type({ 'filterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeSeries: t.procedure
    .input(SeriesFilterV2DtoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeReadingList: t.procedure
    .input(ReadingListFilterDtoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodePerson: t.procedure
    .input(PersonFilterDtoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeAnnotation: t.procedure
    .input(AnnotationFilterDtoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterDecode: t.procedure
    .input(DecodeFilterDtoSchema)
    .output(IFilterDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterRename: t.procedure
    .input(
      type({
        'filterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFontAll: t.procedure.output(type(EpubFontDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFont: t.procedure
    .input(type({ 'fontId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFont: t.procedure
    .input(
      type({
        'fontId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'force?': 'boolean',
      }),
    )
    .output(FontDeleteResultDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFontUpload: t.procedure.output(EpubFontDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFontUploadByUrl: t.procedure
    .input(type({ 'url?': 'string' }))
    .output(type(EpubFontDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealth: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImageChapterCover: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageLibraryCover: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageVolumeCover: t.procedure
    .input(type({ 'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageSeriesCover: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageCollectionCover: t.procedure
    .input(
      type({ 'collectionTagId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageReadinglistCover: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageBookmark: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageNum?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'imageOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageWebLink: t.procedure.input(type({ 'url?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImagePublisher: t.procedure.input(type({ 'publisherName?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImagePersonCover: t.procedure
    .input(type({ 'personId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageUserCover: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageCoverUpload: t.procedure.input(type({ 'filename?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImageExternalSeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(ExternalCoverResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalVolume: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ExternalCoverResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalChapter: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ExternalCoverResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKavitaPlusAuditEntries: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'category?': KavitaPlusAuditCategorySchema,
        'status?': AuditStatusSchema,
        'subjectType?': AuditSubjectTypeSchema,
        'provider?': ScrobbleProviderSchema,
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'fromUtc?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toUtc?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'search?': 'string | null',
      }),
    )
    .output(type(KavitaPlusAuditEntryDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditEntriesSeriesSeriesId: t.procedure
    .input(type({ seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(KavitaPlusAuditSeriesInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditStats: t.procedure.output(KavitaPlusAuditStatsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiKavitaPlusAuditMyStats: t.procedure.output(KavitaPlusMyAuditStatsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKavitaPlusAuditMyActivity: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'category?': KavitaPlusAuditCategorySchema,
        'status?': AuditStatusSchema,
        'subjectType?': AuditSubjectTypeSchema,
        'provider?': ScrobbleProviderSchema,
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'fromUtc?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toUtc?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'search?': 'string | null',
      }),
    )
    .output(type(KavitaPlusAuditEntryDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditFailedScrobbleEvents: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ContentBookIdAnnotations: t.procedure
    .input(
      type({
        bookId: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3ContentBookIdAnnotations: t.procedure.input(type({ bookId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3ContentCheckforchanges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiKoreaderApiKeyUsersAuth: t.procedure.input(type({ apiKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiKoreaderApiKeySyncsProgress: t.procedure
    .input(
      type({
        apiKey: 'string',
        'document?': 'string | null',
        'device_id?': 'string | null',
        'device?': 'string | null',
        'percentage?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'progress?': 'string | null',
        'timestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(KoreaderProgressUpdateDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKoreaderApiKeySyncsProgressEbookHash: t.procedure
    .input(type({ apiKey: 'string', ebookHash: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryCreate: t.procedure
    .input(UpdateLibraryDtoSchema)
    .output(LibraryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryList: t.procedure
    .input(type({ 'path?': 'string' }))
    .output(type(DirectoryDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryHasFilesAtRoot: t.procedure
    .input(CheckForFilesInFolderRootsDtoSchema)
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrary: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(LibraryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryLibraries: t.procedure.output(type(LibraryDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLibraryUserLibraries: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(LibraryDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryJumpBar: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(JumpKeyDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryGrantAccess: t.procedure
    .input(UpdateLibraryForUserDtoSchema)
    .output(MemberDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScan: t.procedure
    .input(
      type({
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryFolderWatchRetry: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(FolderWatchStatusDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryWatchStatus: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(FolderWatchStatusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScanMultiple: t.procedure.input(BulkActionDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLibraryScanAll: t.procedure.input(type({ 'force?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLibraryRefreshMetadata: t.procedure
    .input(
      type({
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'force?': 'boolean',
        'forceColorscape?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryRefreshMetadataMultiple: t.procedure
    .input(
      type({
        'forceColorscape?': 'boolean',
        'ids?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'force?': 'boolean | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryCopySettingsFrom: t.procedure
    .input(CopySettingsFromLibraryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScanFolder: t.procedure.input(ScanFolderDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiLibraryDelete: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibraryDeleteMultiple: t.procedure
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryNameExists: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryUpdate: t.procedure.input(UpdateLibraryDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLibraryMetadataProviders: t.procedure
    .input(type({ 'libraryType?': LibraryTypeSchema }))
    .output(type(MetadataProviderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryMetadataEnabledLibraries: t.procedure
    .output(type(LibraryTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryScrobbleEnabledLibraries: t.procedure
    .output(type(LibraryTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryType: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(LibraryTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseValidLicense: t.procedure
    .input(type({ 'forceCheck?': 'boolean' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseHasLicense: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseInfo: t.procedure
    .input(type({ 'forceCheck?': 'boolean' }))
    .output(LicenseInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicense: t.procedure
    .input(UpdateLicenseDtoSchema)
    .output(KavitaPlusRegisterResultDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLicense: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLicenseReset: t.procedure.input(UpdateLicenseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLicenseResendLicense: t.procedure.output(type('boolean')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseProviderHealth: t.procedure
    .input(type({ 'forceCheck?': 'boolean' }))
    .output(type(KavitaPlusProviderHealthSnapshotDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseStats: t.procedure.output(KavitaPlusLicenseUsageDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiLicenseCancel: t.procedure.input(CancelKavitaPlusLicenseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseProducts: t.procedure
    .output(type(KavitaPlusProductInfoDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseRenew: t.procedure
    .input(RenewKavitaPlusLicenseDtoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseChangeEmail: t.procedure
    .input(ChangeEmailOnLicenseDtoSchema)
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocale: t.procedure.output(type(KavitaLocaleSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiManageSeriesMetadata: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'matchStateOption?': MatchStateOptionSchema,
        'libraryType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchTerm?': 'string | null',
      }),
    )
    .output(type(ManageMatchSeriesDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiManageMatchedSeriesCounts: t.procedure
    .output(MatchedExternalSeriesCountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataGenres: t.procedure
    .input(type({ 'libraryIds?': 'string', 'context?': QueryContextSchema }))
    .output(type(GenreTagDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMetadataGenresWithCounts: t.procedure
    .input(UserParamsSchema)
    .output(type(BrowseGenreDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPeopleByRole: t.procedure
    .input(type({ 'role?': PersonRoleSchema }))
    .output(type(PersonDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPeople: t.procedure
    .input(type({ 'libraryIds?': 'string' }))
    .output(type(PersonDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataTags: t.procedure
    .input(type({ 'libraryIds?': 'string' }))
    .output(type(TagDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataReadinglistTags: t.procedure
    .output(type(ReadingListTagDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMetadataTagsWithCounts: t.procedure
    .input(UserParamsSchema)
    .output(type(BrowseTagDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAgeRatings: t.procedure
    .input(type({ 'libraryIds?': 'string' }))
    .output(type(AgeRatingDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPublicationStatus: t.procedure
    .input(type({ 'libraryIds?': 'string' }))
    .output(type(AgeRatingDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataLanguages: t.procedure
    .input(type({ 'libraryIds?': 'string' }))
    .output(type(LanguageDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAllLanguages: t.procedure.output(type(LanguageDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMetadataAllBcp47Languages: t.procedure.output(type(LanguageDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMetadataLanguageTitle: t.procedure
    .input(type({ 'code?': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataSeriesDetailPlus: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'libraryType?': LibraryTypeSchema,
      }),
    )
    .output(SeriesDetailPlusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOAuthStart: t.procedure.input(type({ 'upstream?': OAuthUpstreamSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOAuthCallback: t.procedure
    .input(
      type({
        'upstream?': OAuthUpstreamSchema,
        'token?': 'string',
        'apiKey?': 'string',
        'refreshToken?': 'string',
        'expiresIn?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKey: t.procedure.input(type({ apiKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiOpdsApiKey: t.procedure.input(type({ apiKey: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOpdsApiKeySmartFiltersFilterId: t.procedure
    .input(
      type({
        apiKey: 'string',
        filterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySmartFilters: t.procedure
    .input(
      type({
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyLibraries: t.procedure
    .input(
      type({
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyWantToRead: t.procedure
    .input(
      type({
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyCollections: t.procedure
    .input(
      type({
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyCollectionsCollectionId: t.procedure
    .input(
      type({
        collectionId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyReadingList: t.procedure
    .input(
      type({
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyReadingListReadingListId: t.procedure
    .input(
      type({
        readingListId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyLibrariesLibraryId: t.procedure
    .input(
      type({
        libraryId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyRecentlyAdded: t.procedure
    .input(
      type({
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyRecentlyUpdated: t.procedure
    .input(
      type({
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyOnDeck: t.procedure
    .input(
      type({
        apiKey: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeries: t.procedure
    .input(type({ apiKey: 'string', 'query?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySearch: t.procedure.input(type({ apiKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOpdsApiKeySeriesSeriesId: t.procedure
    .input(
      type({
        apiKey: 'string',
        seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeId: t.procedure
    .input(
      type({
        apiKey: 'string',
        seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        volumeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterId: t.procedure
    .input(
      type({
        apiKey: 'string',
        seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        volumeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilename: t.procedure
    .input(
      type({
        apiKey: 'string',
        seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        volumeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        filename: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyImage: t.procedure
    .input(
      type({
        apiKey: 'string',
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'saveProgress?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyFavicon: t.procedure.input(type({ apiKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPanelsSaveProgress: t.procedure
    .input(
      type({
        'apiKey?': 'string',
        volumeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        pageNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        libraryId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bookScrollId?': 'string | null',
        'koboSpan?': 'string | null',
        'lastModifiedUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPanelsGetProgress: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(ProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerson: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(PersonDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonSearch: t.procedure
    .input(type({ 'queryString?': 'string' }))
    .output(type(PersonDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonRoles: t.procedure
    .input(type({ 'personId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(PersonRoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonAll: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'statements?': type(type(PersonFilterStatementDtoSchema).array()).or('null'),
        'combination?': FilterCombinationSchema,
        'sortOptions?': PersonSortOptionDtoSchema,
        'entityType?': FilterEntityTypeSchema,
        'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BrowsePersonDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonUpdate: t.procedure
    .input(UpdatePersonDtoSchema)
    .output(PersonDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonCoversdbImage: t.procedure
    .input(type({ 'personId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonSeriesKnownFor: t.procedure
    .input(type({ 'personId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(SeriesDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonChaptersByRole: t.procedure
    .input(
      type({
        'personId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'role?': PersonRoleSchema,
      }),
    )
    .output(type(StandaloneChapterDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonMerge: t.procedure
    .input(PersonMergeDtoSchema)
    .output(PersonDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonValidAlias: t.procedure
    .input(PersonAliasCheckDtoSchema)
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPluginAuthenticate: t.procedure
    .input(type({ apiKey: 'string', pluginName: 'string' }))
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginVersion: t.procedure
    .input(type({ apiKey: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginAuthkeyExpires: t.procedure.output(AuthKeyExpiresAtDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPluginParse: t.procedure
    .input(
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'libraryType?': LibraryTypeSchema,
      }),
    )
    .output(ParseResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPluginParseBulk: t.procedure
    .input(ParseBulkRequestDtoSchema)
    .output(ParseBulkResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRatingSeries: t.procedure.input(UpdateRatingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRatingChapter: t.procedure.input(UpdateRatingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRatingOverallSeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RatingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRatingOverallChapter: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RatingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPdf: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
        'extractPdf?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderImage: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
        'extractPdf?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderThumbnail: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageNum?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderBookmarkImage: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderFileDimensions: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'extractPdf?': 'boolean',
      }),
    )
    .output(type(FileDimensionDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderChapterInfo: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'extractPdf?': 'boolean',
        'includeDimensions?': 'boolean',
      }),
    )
    .output(ChapterInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderBookmarkInfo: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeDimensions?': 'boolean',
      }),
    )
    .output(BookmarkInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkChapterRead: t.procedure.input(MarkChapterReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkRead: t.procedure.input(MarkReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkUnread: t.procedure.input(MarkReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkVolumeUnread: t.procedure.input(MarkVolumeReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkVolumeRead: t.procedure.input(MarkVolumeReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkMultipleRead: t.procedure.input(MarkVolumesReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkMultipleUnread: t.procedure.input(MarkVolumesReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkMultipleSeriesRead: t.procedure
    .input(MarkMultipleSeriesAsReadDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkMultipleSeriesUnread: t.procedure
    .input(MarkMultipleSeriesAsReadDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderGetProgress: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderProgress: t.procedure.input(ProgressDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReaderContinuePoint: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderHasProgress: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderChapterBookmarks: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(BookmarkDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderAllBookmarks: t.procedure
    .input(SeriesFilterV2DtoSchema)
    .output(type(BookmarkDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderRemoveBookmarks: t.procedure.input(RemoveBookmarkForSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderBulkRemoveBookmarks: t.procedure
    .input(BulkRemoveBookmarkForSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderVolumeBookmarks: t.procedure
    .input(type({ 'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(BookmarkDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderSeriesBookmarks: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(BookmarkDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderBookmark: t.procedure.input(BookmarkDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderUnbookmark: t.procedure.input(BookmarkDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReaderNextChapter: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'currentChapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPrevChapter: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'currentChapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderTimeLeft: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(HourEstimateRangeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderTimeLeftForChapter: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(HourEstimateRangeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPtoc: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(PersonalToCDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReaderPtoc: t.procedure
    .input(
      type({
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageNum?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'title?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderCreatePtoc: t.procedure.input(CreatePersonalToCDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReaderPromptRereadSeries: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadVolume: t.procedure
    .input(
      type({
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadChapter: t.procedure
    .input(
      type({
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderFirstProgressDate: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingList: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(ReadingListDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingList: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListLists: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includePromoted?': 'boolean',
        'sortByLastModified?': 'boolean',
      }),
    )
    .output(type(ReadingListDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListAll: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'statements?': type(type(ReadingListFilterStatementDtoSchema).array()).or('null'),
        'combination?': FilterCombinationSchema,
        'sortOptions?': ReadingListSortOptionDtoSchema,
        'entityType?': FilterEntityTypeSchema,
        'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ReadingListDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListListsForSeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(ReadingListDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListListsForChapter: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(ReadingListDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListItems: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(type(ReadingListItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdatePosition: t.procedure
    .input(UpdateReadingListPositionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListDeleteItem: t.procedure.input(UpdateReadingListPositionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReadingListRemoveRead: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListCreate: t.procedure
    .input(CreateReadingListDtoSchema)
    .output(ReadingListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdate: t.procedure
    .input(UpdateReadingListDtoSchema)
    .output(ReadingListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateBySeries: t.procedure
    .input(UpdateReadingListBySeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByMultiple: t.procedure
    .input(UpdateReadingListByMultipleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByMultipleSeries: t.procedure
    .input(UpdateReadingListByMultipleSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByVolume: t.procedure
    .input(UpdateReadingListByVolumeDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByChapter: t.procedure
    .input(UpdateReadingListByChapterDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListPeople: t.procedure
    .input(
      type({
        'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'role?': PersonRoleSchema,
      }),
    )
    .output(type(PersonDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListAllPeople: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(type(PersonDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListNextChapter: t.procedure
    .input(
      type({
        'currentChapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListPrevChapter: t.procedure
    .input(
      type({
        'currentChapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListNameExists: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListPromoteMultiple: t.procedure
    .input(PromoteReadingListsDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListDeleteMultiple: t.procedure.input(DeleteReadingListsDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReadingListInfo: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(ReadingListInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListExportAsCbl: t.procedure
    .input(
      type({
        'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'asV2?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListRegenerateCover: t.procedure
    .input(
      type({ 'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileAll: t.procedure
    .output(type(UserReadingProfileDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileLibraryIdSeriesId: t.procedure
    .input(
      type({
        libraryId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'skipImplicit?': 'boolean',
        'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(UserReadingProfileDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileSeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(UserReadingProfileDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSeries: t.procedure
    .input(
      type({
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'kind?': ReadingProfileKindSchema,
        'deviceIds?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'seriesIds?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'libraryIds?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        readingDirection: ReadingDirectionSchema,
        scalingOption: ScalingOptionSchema,
        pageSplitOption: PageSplitOptionSchema,
        readerMode: ReaderModeSchema,
        autoCloseMenu: 'boolean',
        showScreenHints: 'boolean',
        emulateBook: 'boolean',
        layoutMode: LayoutModeSchema,
        backgroundColor: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        swipeToPaginate: 'boolean',
        allowAutomaticWebtoonReaderDetection: 'boolean',
        'widthOverride?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'disableWidthOverride?': BreakPointSchema,
        bookReaderMargin: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        bookReaderLineSpacing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        bookReaderFontSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        bookReaderFontFamily: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        bookReaderTapToPaginate: 'boolean',
        bookReaderReadingDirection: ReadingDirectionSchema,
        bookReaderWritingStyle: WritingStyleSchema,
        bookReaderThemeName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        bookReaderLayoutMode: BookPageLayoutModeSchema,
        bookReaderImmersiveMode: 'boolean',
        bookReaderDisableBookmarkIcon: 'boolean',
        pdfTheme: PdfThemeSchema,
        pdfScrollMode: PdfScrollModeSchema,
        pdfSpreadMode: PdfSpreadModeSchema,
      }),
    )
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileLibrary: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(UserReadingProfileDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileCreate: t.procedure
    .input(UserReadingProfileDtoSchema)
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfilePromote: t.procedure
    .input(
      type({
        'profileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileUpdateParent: t.procedure
    .input(
      type({
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'kind?': ReadingProfileKindSchema,
        'deviceIds?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'seriesIds?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'libraryIds?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        readingDirection: ReadingDirectionSchema,
        scalingOption: ScalingOptionSchema,
        pageSplitOption: PageSplitOptionSchema,
        readerMode: ReaderModeSchema,
        autoCloseMenu: 'boolean',
        showScreenHints: 'boolean',
        emulateBook: 'boolean',
        layoutMode: LayoutModeSchema,
        backgroundColor: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        swipeToPaginate: 'boolean',
        allowAutomaticWebtoonReaderDetection: 'boolean',
        'widthOverride?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'disableWidthOverride?': BreakPointSchema,
        bookReaderMargin: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        bookReaderLineSpacing: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        bookReaderFontSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        bookReaderFontFamily: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        bookReaderTapToPaginate: 'boolean',
        bookReaderReadingDirection: ReadingDirectionSchema,
        bookReaderWritingStyle: WritingStyleSchema,
        bookReaderThemeName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        bookReaderLayoutMode: BookPageLayoutModeSchema,
        bookReaderImmersiveMode: 'boolean',
        bookReaderDisableBookmarkIcon: 'boolean',
        pdfTheme: PdfThemeSchema,
        pdfScrollMode: PdfScrollModeSchema,
        pdfSpreadMode: PdfSpreadModeSchema,
      }),
    )
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfile: t.procedure
    .input(UserReadingProfileDtoSchema)
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfile: t.procedure
    .input(type({ 'profileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSeriesSeriesId: t.procedure
    .input(
      type({
        seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfileSeriesSeriesId: t.procedure
    .input(type({ seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileLibraryLibraryId: t.procedure
    .input(
      type({
        libraryId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfileLibraryLibraryId: t.procedure
    .input(type({ libraryId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileBulk: t.procedure.input(BulkSetSeriesProfilesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReadingProfileSetDevices: t.procedure
    .input(
      type({
        'profileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReviewSeries: t.procedure
    .input(UpdateUserReviewDtoSchema)
    .output(UserReviewDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReviewSeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReviewChapter: t.procedure
    .input(UpdateUserReviewDtoSchema)
    .output(UserReviewDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReviewChapter: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReviewAll: t.procedure
    .input(
      type({
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'filterQuery?': 'string',
      }),
    )
    .output(type(UserReviewExtendedDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReviewMySeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(UserRatingAndReviewDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingScrobbleSettings: t.procedure
    .output(type(ScrobbleProviderDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingUpdateScrobbleSettings: t.procedure
    .input(
      type({
        'provider?': ScrobbleProviderSchema,
        'progressScrobbling?': 'boolean',
        'wantToReadSync?': 'boolean',
        'ratingScrobbling?': 'boolean',
        'reviewsScrobbling?': 'boolean',
        'reviewScrobbleTarget?': ReviewScrobbleTargetSchema,
        'allLibraries?': 'boolean',
        'libraries?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'highestAgeRating?': AgeRatingSchema,
        'inactiveSeriesRule?': ReadStatusTransitionRuleSchema,
        'droppedSeriesRule?': ReadStatusTransitionRuleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingUpdateUserScrobbleProvider: t.procedure
    .input(UpdateScrobbleProviderDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingGenerateScrobbleEvents: t.procedure
    .input(type({ 'scrobbleProvider?': ScrobbleProviderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingGenerateScrobbleEventsAll: t.procedure.output(type('boolean')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiScrobblingTokenExpired: t.procedure
    .input(type({ 'provider?': ScrobbleProviderSchema }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingExpiredTokens: t.procedure
    .output(type(ScrobbleProviderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingScrobbleErrors: t.procedure
    .output(type(ScrobbleErrorDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingClearErrors: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScrobblingScrobbleEvents: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'field?': ScrobbleEventSortFieldSchema,
        'isDescending?': 'boolean',
        'query?': 'string | null',
        'includeReviews?': 'boolean',
      }),
    )
    .output(type(ScrobbleEventDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingHolds: t.procedure.output(type(ScrobbleHoldDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiScrobblingHasHold: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingLibraryAllowsScrobbling: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingAddHold: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScrobblingRemoveHold: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingBulkRemoveEvents: t.procedure
    .input(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScrobblingRemoveErrorId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingRetryScrobble: t.procedure
    .input(KavitaPlusAuditEntryDtoSchema)
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingNextScrobbleTime: t.procedure
    .output(
      type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSeriesForMangafile: t.procedure
    .input(type({ 'mangaFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSeriesForChapter: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSearch: t.procedure
    .input(type({ 'queryString?': 'string', 'includeChapterAndFiles?': 'boolean' }))
    .output(SearchResultGroupDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchChaptersBySeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(ChapterDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesV2: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'statements?': type(type(SeriesFilterStatementDtoSchema).array()).or('null'),
        'combination?': FilterCombinationSchema,
        'sortOptions?': SeriesSortOptionDtoSchema,
        'entityType?': FilterEntityTypeSchema,
        'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SeriesDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesId: t.procedure
    .input(type({ seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSeriesSeriesId: t.procedure
    .input(type({ seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesDeleteMultiple: t.procedure.input(DeleteSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesVolumes: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(VolumeDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesVolume: t.procedure
    .input(type({ 'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesChapter: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdate: t.procedure
    .input(UpdateSeriesDtoSchema)
    .output(SeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRecentlyAddedV2: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'statements?': type(type(SeriesFilterStatementDtoSchema).array()).or('null'),
        'combination?': FilterCombinationSchema,
        'sortOptions?': SeriesSortOptionDtoSchema,
        'entityType?': FilterEntityTypeSchema,
        'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SeriesDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRecentlyUpdatedSeries: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(GroupedSeriesDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesAllV2: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'context?': QueryContextSchema,
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'statements?': type(type(SeriesFilterStatementDtoSchema).array()).or('null'),
        'combination?': FilterCombinationSchema,
        'sortOptions?': SeriesSortOptionDtoSchema,
        'entityType?': FilterEntityTypeSchema,
        'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SeriesDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesOnDeck: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SeriesDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRemoveFromOnDeck: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesCurrentlyReading: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SeriesDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRefreshMetadata: t.procedure.input(RefreshSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSeriesScan: t.procedure.input(RefreshSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSeriesAnalyze: t.procedure.input(RefreshSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesMetadata: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SeriesMetadataDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesMetadata: t.procedure.input(UpdateSeriesMetadataDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesSeriesByCollection: t.procedure
    .input(
      type({
        'collectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SeriesDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesSeriesByIds: t.procedure
    .input(SeriesByIdsDtoSchema)
    .output(type(SeriesDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesAgeRating: t.procedure
    .input(type({ 'ageRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesDetail: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SeriesDetailDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesRelated: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'relation?': RelationKindSchema,
      }),
    )
    .output(type(SeriesDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesAllRelated: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RelatedSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdateRelated: t.procedure.input(UpdateRelatedSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesExternalSeriesDetail: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'malId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'recommendedSeriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ExternalSeriesDetailDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesNextExpected: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(NextExpectedChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesMatch: t.procedure
    .input(MatchSeriesDtoSchema)
    .output(MatchSeriesResultDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdateMatch: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'provider?': MetadataProviderSchema,
        'malId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'mangabakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'mangaBakaEditionId?': 'string | null',
        'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'isStandAlone?': 'boolean',
        'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'seriesName?': 'string | null',
        'localizedSeriesName?': 'string | null',
        'plusMediaFormat?': PlusMediaFormatSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesDontMatch: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'dontMatch?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesMatchInfo: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MatchSeriesInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesWithAnnotations: t.procedure.output(type(SeriesDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerClearCache: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerCleanupWantToRead: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerCleanup: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerBackupDb: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerAnalyzeFiles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerServerInfoSlim: t.procedure.output(ServerInfoSlimDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerConvertMedia: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerLogs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerDebugExport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerDebugExportExportId: t.procedure.input(type({ exportId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerCheckForUpdates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerCheckUpdate: t.procedure
    .input(type({ 'forceRefresh?': 'boolean' }))
    .output(UpdateNotificationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerCheckOutOfDate: t.procedure
    .input(type({ 'stableOnly?': 'boolean' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerChangelog: t.procedure
    .input(type({ 'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(UpdateNotificationDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerJobs: t.procedure.output(type(JobDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerActivity: t.procedure.output(ActivitySnapshotDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerMediaErrors: t.procedure.output(type(MediaErrorDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerMediaErrorsDismiss: t.procedure
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServerMediaErrorsUndismiss: t.procedure
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerMediaErrorsForSeries: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(MediaErrorDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServerClearMediaAlerts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerBustKavitaplusCache: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerSyncThemes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerIsTaskRunning: t.procedure
    .input(type({ 'methodName?': 'string', 'queue?': 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsBaseUrl: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettings: t.procedure.output(ServerSettingDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettings: t.procedure
    .input(ServerSettingDtoSchema)
    .output(ServerSettingDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsReset: t.procedure.output(ServerSettingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsResetIpAddresses: t.procedure.output(ServerSettingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsResetBaseUrl: t.procedure.output(ServerSettingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsIsEmailSetup: t.procedure
    .input(type({ 'forDevice?': 'boolean' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsTaskFrequencies: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsLibraryTypes: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsLogLevels: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsOpdsEnabled: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsKoboEnabled: t.procedure.output(type('boolean')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsKepubifySupported: t.procedure.output(KepubifyStatusDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsKepubify: t.procedure
    .input(UpdateKepubifyDtoSchema)
    .output(KepubifyStatusDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsIsValidCron: t.procedure
    .input(type({ 'cronExpression?': 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsTestEmailUrl: t.procedure.output(EmailTestResultDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsMetadataSettings: t.procedure.output(MetadataSettingsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsMetadataSettings: t.procedure
    .input(MetadataSettingsDtoSchema)
    .output(MetadataSettingsDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsRunMetadataMappings: t.procedure
    .input(RunMetadataMappingsRequestDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsImportFieldMappings: t.procedure
    .input(ImportFieldMappingsDtoSchema)
    .output(FieldMappingsImportResultDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsOidc: t.procedure.output(OidcPublicConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsResetExternalIds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsIsValidAuthority: t.procedure
    .input(AuthorityValidationDtoSchema)
    .output(AuthorityValidationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerStats: t.procedure.output(ServerStatisticsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsServerCountPublicationStatus: t.procedure
    .output(type(PublicationStatusStatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerCountMangaFormat: t.procedure
    .output(type(MangaFormatStatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularDecades: t.procedure.output(type(StatBucketDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularLibraries: t.procedure
    .output(type(LibraryDtoStatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularSeries: t.procedure.output(type(SeriesDtoStatCountSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularReadingList: t.procedure
    .output(type(SeriesDtoStatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularGenres: t.procedure
    .output(type(GenreTagDtoStatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularTags: t.procedure.output(type(TagDtoStatCountSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularPeople: t.procedure
    .input(type({ 'role?': PersonRoleSchema }))
    .output(type(PersonDtoStatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsMostActiveUsers: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      }),
    )
    .output(type(TopReadDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerFileBreakdown: t.procedure
    .output(type(FileExtensionBreakdownDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerFileExtension: t.procedure
    .input(type({ 'fileExtension?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingCounts: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(DateTimeStatCountWithFormatSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsDayBreakdown: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(DayOfWeekStatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPagesPerYear: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(Int32StatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsWordsPerYear: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(Int32StatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsFilesAddedOverTime: t.procedure
    .output(type(DateTimeStatCountWithFormatSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsDeviceClientType: t.procedure.output(DeviceClientBreakdownDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsDeviceDeviceType: t.procedure.output(StringStatCountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsReadingActivity: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type({ '[string]': ReadingActivityGraphEntryDtoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingPace: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'booksOnly?': 'boolean',
      }),
    )
    .output(ReadingPaceDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsGenreBreakdown: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(StringBreakDownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsTagBreakdown: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(StringBreakDownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPageSpread: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SpreadStatsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsWordSpread: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SpreadStatsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsFavoriteAuthors: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(MostReadAuthorsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsAvgTimeByHour: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ReadTimeByHourDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadsByMonth: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(YearMonthGroupingDtoStatCountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsTotalReads: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsUserStats: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ProfileStatBarDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsUserRead: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(UserReadStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingHistory: t.procedure
    .input(
      type({
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'TimeZoneId?': 'string',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Libraries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ReadingHistoryItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingHistorySeriesSeriesId: t.procedure
    .input(
      type({
        seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tzId?': 'string',
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ReadingHistoryItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamDashboard: t.procedure
    .input(type({ 'visibleOnly?': 'boolean' }))
    .output(type(DashboardStreamDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamSidenav: t.procedure
    .input(type({ 'visibleOnly?': 'boolean' }))
    .output(type(SideNavStreamDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamExternalSources: t.procedure
    .output(type(ExternalSourceDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamCreateExternalSource: t.procedure
    .input(ExternalSourceDtoSchema)
    .output(ExternalSourceDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateExternalSource: t.procedure
    .input(ExternalSourceDtoSchema)
    .output(ExternalSourceDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamExternalSourceExists: t.procedure
    .input(ExternalSourceDtoSchema)
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamDeleteExternalSource: t.procedure
    .input(
      type({ 'externalSourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddDashboardStream: t.procedure
    .input(
      type({ 'smartFilterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(DashboardStreamDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateDashboardStream: t.procedure.input(DashboardStreamDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiStreamUpdateDashboardPosition: t.procedure
    .input(UpdateStreamPositionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddSidenavStream: t.procedure
    .input(
      type({ 'smartFilterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(SideNavStreamDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddSidenavStreamFromExternalSource: t.procedure
    .input(
      type({ 'externalSourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(SideNavStreamDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateSidenavStream: t.procedure.input(SideNavStreamDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiStreamUpdateSidenavPosition: t.procedure
    .input(UpdateStreamPositionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamBulkSidenavStreamVisibility: t.procedure
    .input(BulkUpdateSideNavStreamVisibilityDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamSmartFilterSideNavStream: t.procedure
    .input(
      type({ 'sideNavStreamId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamSmartFilterDashboardStream: t.procedure
    .input(
      type({
        'dashboardStreamId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTachiyomiLatestChapter: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(TachiyomiChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTachiyomiMarkChapterUntilAsRead: t.procedure
    .input(
      type({
        'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'chapterNumber?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'generateReadingSessions?': 'boolean',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTheme: t.procedure.output(type(SiteThemeDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiTheme: t.procedure
    .input(type({ 'themeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(DownloadableSiteThemeDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeUpdateDefault: t.procedure.input(UpdateDefaultThemeDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiThemeDownloadContent: t.procedure
    .input(type({ 'themeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemeBrowse: t.procedure.output(type(DownloadableSiteThemeDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiThemeDownloadTheme: t.procedure
    .input(DownloadableSiteThemeDtoSchema)
    .output(SiteThemeDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeUploadTheme: t.procedure.output(SiteThemeDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadUploadByUrl: t.procedure
    .input(UploadUrlDtoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadChapterCover: t.procedure
    .input(type({ 'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadVolumeCover: t.procedure
    .input(type({ 'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadSeriesCover: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadByFile: t.procedure.output(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadSeries: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadCollection: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadReadingList: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadChapter: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadVolume: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadLibrary: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadPerson: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadUser: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersDeleteUser: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(type({ 'includePending?': 'boolean' }))
    .output(type(MemberDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersProfileInfo: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MemberInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasProfileShared: t.procedure
    .input(type({ 'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasReadingProgress: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasLibraryAccess: t.procedure
    .input(type({ 'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUpdatePreferences: t.procedure
    .input(UserPreferencesDtoSchema)
    .output(UserPreferencesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersGetPreferences: t.procedure.output(UserPreferencesDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersKoboSyncPoints: t.procedure.output(type(KoboSyncPointDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersKoboSyncPoint: t.procedure
    .input(type({ 'syncPointId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersKoboSyncPointUndoRemoveBooks: t.procedure
    .input(UndoKoboRemoveBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersNames: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersTokens: t.procedure.output(type(UserTokenInfoDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVolume: t.procedure
    .input(type({ 'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVolume: t.procedure
    .input(type({ 'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVolumeUpdate: t.procedure
    .input(UpdateVolumeDtoSchema)
    .output(VolumeDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVolumeMultiple: t.procedure
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWantToReadV2: t.procedure
    .input(
      type({
        'PageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'statements?': type(type(SeriesFilterStatementDtoSchema).array()).or('null'),
        'combination?': FilterCombinationSchema,
        'sortOptions?': SeriesSortOptionDtoSchema,
        'entityType?': FilterEntityTypeSchema,
        'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SeriesDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWantToRead: t.procedure
    .input(type({ 'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWantToReadAddSeries: t.procedure.input(UpdateWantToReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWantToReadRemoveSeries: t.procedure.input(UpdateWantToReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
