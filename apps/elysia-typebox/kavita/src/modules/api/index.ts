import { Elysia, t } from 'elysia'
import {
  ALMediaTitleSchema,
  ActivitySnapshotDtoSchema,
  AgeRatingSchema,
  AgeRatingDtoSchema,
  AgeRestrictionDtoSchema,
  AnnotationDtoSchema,
  AnnotationFilterDtoSchema,
  AnnotationFilterFieldSchema,
  AnnotationFilterStatementDtoSchema,
  AnnotationSortFieldSchema,
  AnnotationSortOptionDtoSchema,
  ApiUsageDtoSchema,
  AppUserCollectionDtoSchema,
  AppUserKoboSyncPreferencesSchema,
  AppUserOpdsPreferencesSchema,
  AppUserSocialPreferencesSchema,
  AuditLogMatchExternalIdsParamsDtoSchema,
  AuditStatusSchema,
  AuditSubjectTypeSchema,
  AuthKeyDtoSchema,
  AuthKeyExpiresAtDtoSchema,
  AuthKeyProviderSchema,
  AuthenticationTypeSchema,
  AuthorChapterDtoSchema,
  AuthorityValidationDtoSchema,
  AuthorityValidationResultSchema,
  BookChapterItemSchema,
  BookInfoDtoSchema,
  BookPageLayoutModeSchema,
  BookmarkDtoSchema,
  BookmarkInfoDtoSchema,
  BookmarkSearchResultDtoSchema,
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
  CblBookResultSchema,
  CblFinalizeRequestDtoSchema,
  CblImportDecisionsSchema,
  CblImportReasonSchema,
  CblImportResultSchema,
  CblImportSummaryDtoSchema,
  CblItemDecisionSchema,
  CblMatchTierSchema,
  CblReValidateRequestDtoSchema,
  CblRemapRuleKindSchema,
  CblRepoBrowseResultDtoSchema,
  CblRepoImportRequestDtoSchema,
  CblRepoItemDtoSchema,
  CblSavedFileDtoSchema,
  CblSeriesCandidateSchema,
  ChangeEmailOnLicenseDtoSchema,
  ChapterDetailPlusDtoSchema,
  ChapterDtoSchema,
  ChapterInfoDtoSchema,
  ChapterRestoreInfoDtoSchema,
  CharacterRoleSchema,
  CheckForFilesInFolderRootsDtoSchema,
  ClientDeviceDtoSchema,
  ClientDevicePlatformSchema,
  ClientDeviceTypeSchema,
  ClientDeviceTypeStatCountSchema,
  ClientInfoDtoSchema,
  CollectionTagBulkAddDtoSchema,
  ColorScapeDtoSchema,
  ConfirmEmailDtoSchema,
  ConfirmEmailUpdateDtoSchema,
  ConfirmMigrationEmailDtoSchema,
  ConfirmPasswordResetDtoSchema,
  ConflictResolutionSchema,
  CopySettingsFromLibraryDtoSchema,
  CoverImageSizeSchema,
  CreateEmailDeviceDtoSchema,
  CreatePersonalToCDtoSchema,
  CreateReadingListDtoSchema,
  CreateRemapRuleDtoSchema,
  DailyBucketDtoSchema,
  DashboardStreamDtoSchema,
  DashboardStreamTypeSchema,
  DateTimeStatCountWithFormatSchema,
  DayOfWeekSchema,
  DayOfWeekStatCountSchema,
  DecodeFilterDtoSchema,
  DeleteChaptersDtoSchema,
  DeleteCollectionsDtoSchema,
  DeleteReadingListsDtoSchema,
  DeleteSeriesDtoSchema,
  DeviceClientBreakdownDtoSchema,
  DirectoryDtoSchema,
  DownloadBookmarkDtoSchema,
  DownloadableSiteThemeDtoSchema,
  EditionEntryTypeSchema,
  EmailDeviceDtoSchema,
  EmailDevicePlatformSchema,
  EmailHistoryDtoSchema,
  EmailTestResultDtoSchema,
  EncodeFormatSchema,
  EpubFontDtoSchema,
  ExternalChapterDtoSchema,
  ExternalCoverImageTypeSchema,
  ExternalCoverResponseDtoSchema,
  ExternalEditionDtoSchema,
  ExternalMetadataIdsDtoSchema,
  ExternalSeriesDetailDtoSchema,
  ExternalSeriesDtoSchema,
  ExternalSeriesMatchDtoSchema,
  ExternalSourceDtoSchema,
  FieldMappingsDtoSchema,
  FieldMappingsImportResultDtoSchema,
  FileDimensionDtoSchema,
  FileExtensionBreakdownDtoSchema,
  FileExtensionDtoSchema,
  FileTypeGroupSchema,
  FilterCombinationSchema,
  FilterComparisonSchema,
  FilterEntityTypeSchema,
  FolderWatchFallbackReasonSchema,
  FolderWatchMethodSchema,
  FolderWatchModeSchema,
  FolderWatchStatusDtoSchema,
  FontDeleteResultDtoSchema,
  FontProviderSchema,
  GenreTagDtoSchema,
  GenreTagDtoStatCountSchema,
  GithubRateLimitDtoSchema,
  GroupedSeriesDtoSchema,
  HighlightSlotSchema,
  HourEstimateRangeDtoSchema,
  IFilterDtoSchema,
  IdentityProviderSchema,
  ImportFieldMappingsDtoSchema,
  ImportModeSchema,
  ImportSettingsDtoSchema,
  Int32StatCountSchema,
  InviteUserDtoSchema,
  InviteUserResponseSchema,
  JobDtoSchema,
  JumpKeyDtoSchema,
  KavitaLocaleSchema,
  KavitaPlusApiNameSchema,
  KavitaPlusAuditCategorySchema,
  KavitaPlusAuditEntryDtoSchema,
  KavitaPlusAuditFilterDtoSchema,
  KavitaPlusAuditMatchDetailsDtoSchema,
  KavitaPlusAuditMetadataExtrasDtoSchema,
  KavitaPlusAuditSeriesInfoDtoSchema,
  KavitaPlusAuditStatsDtoSchema,
  KavitaPlusAuditSyncDetailsDtoSchema,
  KavitaPlusAuditSystemDetailsDtoSchema,
  KavitaPlusBillingIntervalSchema,
  KavitaPlusEventTypeSchema,
  KavitaPlusLicenseUsageDtoSchema,
  KavitaPlusMyAuditStatsDtoSchema,
  KavitaPlusProductInfoDtoSchema,
  KavitaPlusProviderHealthIncidentTypeSchema,
  KavitaPlusProviderHealthSnapshotDtoSchema,
  KavitaPlusProviderHealthStatusSchema,
  KavitaPlusProviderIncidentDtoSchema,
  KavitaPlusRegisterResultDtoSchema,
  KavitaPlusRegistrationErrorCodeSchema,
  KavitaPlusScrobbleDetailsDtoSchema,
  KavitaPlusSubscriptionStateSchema,
  KavitaPlusUserInfoSchema,
  KepubifyCheckStatusSchema,
  KepubifyOffReasonSchema,
  KepubifySourceSchema,
  KepubifyStatusDtoSchema,
  KeyBindSchema,
  KoboSyncPointDtoSchema,
  KoreaderBookDtoSchema,
  KoreaderProgressUpdateDtoSchema,
  LanguageDtoSchema,
  LayoutModeSchema,
  LibraryDtoSchema,
  LibraryDtoStatCountSchema,
  LibraryScanEndedEventBodyDtoSchema,
  LibraryTypeSchema,
  LicenseInfoDtoSchema,
  LocalizedTitleDtoSchema,
  LoginDtoSchema,
  MalStackDtoSchema,
  ManageMatchFilterDtoSchema,
  ManageMatchSeriesDtoSchema,
  MangaFileDtoSchema,
  MangaFormatSchema,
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
  MediaErrorProducerSchema,
  MediaErrorReasonSchema,
  MemberDtoSchema,
  MemberInfoDtoSchema,
  MessageEventPrioritySchema,
  MetadataFetchTriggerSchema,
  MetadataFieldChangeDtoSchema,
  MetadataFieldChangeKindSchema,
  MetadataFieldMappingDtoSchema,
  MetadataFieldTypeSchema,
  MetadataProviderSchema,
  MetadataSettingFieldSchema,
  MetadataSettingsDtoSchema,
  MetadataTagDtoSchema,
  MostReadAuthorsDtoSchema,
  NextExpectedChapterDtoSchema,
  OidcConfigDtoSchema,
  OidcPublicConfigDtoSchema,
  PageLayoutModeSchema,
  PageSplitOptionSchema,
  ParseBulkRequestDtoSchema,
  ParseBulkResponseDtoSchema,
  ParseResultDtoSchema,
  PdfRenderResolutionSchema,
  PdfScrollModeSchema,
  PdfSpreadModeSchema,
  PdfThemeSchema,
  PersonAliasCheckDtoSchema,
  PersonDtoSchema,
  PersonDtoStatCountSchema,
  PersonFilterDtoSchema,
  PersonFilterFieldSchema,
  PersonFilterStatementDtoSchema,
  PersonMergeDtoSchema,
  PersonRoleSchema,
  PersonSortFieldSchema,
  PersonSortOptionDtoSchema,
  PersonalToCDtoSchema,
  PlusMediaFormatSchema,
  ProfileStatBarDtoSchema,
  ProgressDtoSchema,
  PromoteCollectionsDtoSchema,
  PromoteReadingListsDtoSchema,
  PublicationStatusSchema,
  PublicationStatusStatCountSchema,
  RatingAuthoritySchema,
  RatingDtoSchema,
  ReadStatusTransitionRuleSchema,
  ReadTimeByHourDtoSchema,
  ReaderModeSchema,
  ReadingActivityDataDtoSchema,
  ReadingActivityGraphEntryDtoSchema,
  ReadingDirectionSchema,
  ReadingHistoryChapterItemDtoSchema,
  ReadingHistoryItemDtoSchema,
  ReadingListDtoSchema,
  ReadingListFilterDtoSchema,
  ReadingListFilterFieldSchema,
  ReadingListFilterStatementDtoSchema,
  ReadingListInfoDtoSchema,
  ReadingListItemChapterDtoSchema,
  ReadingListItemDtoSchema,
  ReadingListItemVolumeDtoSchema,
  ReadingListProviderSchema,
  ReadingListSortFieldSchema,
  ReadingListSortOptionDtoSchema,
  ReadingListTagDtoSchema,
  ReadingPaceDtoSchema,
  ReadingProfileKindSchema,
  ReadingSessionDtoSchema,
  RecentJobDtoSchema,
  RecommendationDtoSchema,
  RecommendationSourceSchema,
  RecommendedSeriesDtoSchema,
  RefreshSeriesDtoSchema,
  RegisterDtoSchema,
  RelatedSeriesDtoSchema,
  RelationKindSchema,
  RemapRuleDtoSchema,
  RemoveBookmarkForSeriesDtoSchema,
  RenewKavitaPlusLicenseDtoSchema,
  RereadChapterDtoSchema,
  RereadDtoSchema,
  ResetPasswordDtoSchema,
  ReviewScrobbleTargetSchema,
  RgbaColorSchema,
  RotateAuthKeyRequestDtoSchema,
  RunMetadataMappingsRequestDtoSchema,
  ScalingOptionSchema,
  ScanFolderDtoSchema,
  ScanIssueSummaryItemDtoSchema,
  ScheduledFolderScanDtoSchema,
  ScheduledScanDtoSchema,
  ScrobbleErrorDtoSchema,
  ScrobbleEventDtoSchema,
  ScrobbleEventFilterSchema,
  ScrobbleEventSortFieldSchema,
  ScrobbleEventTypeSchema,
  ScrobbleHoldDtoSchema,
  ScrobbleProviderSchema,
  ScrobbleProviderDtoSchema,
  ScrobbleProviderSettingsDtoSchema,
  ScrobbleReadStatusSchema,
  SearchResultDtoSchema,
  SearchResultGroupDtoSchema,
  SendSeriesToEmailDeviceDtoSchema,
  SendToEmailDeviceDtoSchema,
  SeriesByIdsDtoSchema,
  SeriesCharacterSchema,
  SeriesDetailDtoSchema,
  SeriesDetailPlusDtoSchema,
  SeriesDtoSchema,
  SeriesDtoStatCountSchema,
  SeriesFilterFieldSchema,
  SeriesFilterStatementDtoSchema,
  SeriesFilterV2DtoSchema,
  SeriesMetadataDtoSchema,
  SeriesNameLanguageDtoSchema,
  SeriesRelationshipSchema,
  SeriesSortFieldSchema,
  SeriesSortOptionDtoSchema,
  SeriesStaffDtoSchema,
  ServerInfoSlimDtoSchema,
  ServerSettingDtoSchema,
  ServerStatisticsDtoSchema,
  SideNavStreamDtoSchema,
  SideNavStreamTypeSchema,
  SignalRMessageDtoSchema,
  SiteThemeDtoSchema,
  SmartFilterDtoSchema,
  SmtpConfigDtoSchema,
  SpreadStatsDtoSchema,
  StandaloneChapterDtoSchema,
  StatBucketDtoSchema,
  StringBreakDownDtoSchema,
  StringStatCountSchema,
  TachiyomiChapterDtoSchema,
  TagDtoSchema,
  TagDtoStatCountSchema,
  TagWeightSchema,
  ThemeProviderSchema,
  TokenRequestDtoSchema,
  TokenValidityInfoDtoSchema,
  TopReadDtoSchema,
  UndoKoboRemoveBookDtoSchema,
  UpcomingTaskDtoSchema,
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
  UpdateRemapRuleDtoSchema,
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
  YearMonthGroupingDtoSchema,
  YearMonthGroupingDtoStatCountSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ALMediaTitle: ALMediaTitleSchema,
    ActivitySnapshotDto: ActivitySnapshotDtoSchema,
    AgeRating: AgeRatingSchema,
    AgeRatingDto: AgeRatingDtoSchema,
    AgeRestrictionDto: AgeRestrictionDtoSchema,
    AnnotationDto: AnnotationDtoSchema,
    AnnotationFilterDto: AnnotationFilterDtoSchema,
    AnnotationFilterField: AnnotationFilterFieldSchema,
    AnnotationFilterStatementDto: AnnotationFilterStatementDtoSchema,
    AnnotationSortField: AnnotationSortFieldSchema,
    AnnotationSortOptionDto: AnnotationSortOptionDtoSchema,
    ApiUsageDto: ApiUsageDtoSchema,
    AppUserCollectionDto: AppUserCollectionDtoSchema,
    AppUserKoboSyncPreferences: AppUserKoboSyncPreferencesSchema,
    AppUserOpdsPreferences: AppUserOpdsPreferencesSchema,
    AppUserSocialPreferences: AppUserSocialPreferencesSchema,
    AuditLogMatchExternalIdsParamsDto: AuditLogMatchExternalIdsParamsDtoSchema,
    AuditStatus: AuditStatusSchema,
    AuditSubjectType: AuditSubjectTypeSchema,
    AuthKeyDto: AuthKeyDtoSchema,
    AuthKeyExpiresAtDto: AuthKeyExpiresAtDtoSchema,
    AuthKeyProvider: AuthKeyProviderSchema,
    AuthenticationType: AuthenticationTypeSchema,
    AuthorChapterDto: AuthorChapterDtoSchema,
    AuthorityValidationDto: AuthorityValidationDtoSchema,
    AuthorityValidationResult: AuthorityValidationResultSchema,
    BookChapterItem: BookChapterItemSchema,
    BookInfoDto: BookInfoDtoSchema,
    BookPageLayoutMode: BookPageLayoutModeSchema,
    BookmarkDto: BookmarkDtoSchema,
    BookmarkInfoDto: BookmarkInfoDtoSchema,
    BookmarkSearchResultDto: BookmarkSearchResultDtoSchema,
    BreakPoint: BreakPointSchema,
    BrowseGenreDto: BrowseGenreDtoSchema,
    BrowsePersonDto: BrowsePersonDtoSchema,
    BrowseTagDto: BrowseTagDtoSchema,
    BulkActionDto: BulkActionDtoSchema,
    BulkChapterSizeRequest: BulkChapterSizeRequestSchema,
    BulkReadingListSizeRequest: BulkReadingListSizeRequestSchema,
    BulkRemoveBookmarkForSeriesDto: BulkRemoveBookmarkForSeriesDtoSchema,
    BulkSeriesSizeRequest: BulkSeriesSizeRequestSchema,
    BulkSetSeriesProfiles: BulkSetSeriesProfilesSchema,
    BulkUpdateSideNavStreamVisibilityDto: BulkUpdateSideNavStreamVisibilityDtoSchema,
    BulkVolumeSizeRequest: BulkVolumeSizeRequestSchema,
    CancelKavitaPlusLicenseDto: CancelKavitaPlusLicenseDtoSchema,
    CblBookResult: CblBookResultSchema,
    CblFinalizeRequestDto: CblFinalizeRequestDtoSchema,
    CblImportDecisions: CblImportDecisionsSchema,
    CblImportReason: CblImportReasonSchema,
    CblImportResult: CblImportResultSchema,
    CblImportSummaryDto: CblImportSummaryDtoSchema,
    CblItemDecision: CblItemDecisionSchema,
    CblMatchTier: CblMatchTierSchema,
    CblReValidateRequestDto: CblReValidateRequestDtoSchema,
    CblRemapRuleKind: CblRemapRuleKindSchema,
    CblRepoBrowseResultDto: CblRepoBrowseResultDtoSchema,
    CblRepoImportRequestDto: CblRepoImportRequestDtoSchema,
    CblRepoItemDto: CblRepoItemDtoSchema,
    CblSavedFileDto: CblSavedFileDtoSchema,
    CblSeriesCandidate: CblSeriesCandidateSchema,
    ChangeEmailOnLicenseDto: ChangeEmailOnLicenseDtoSchema,
    ChapterDetailPlusDto: ChapterDetailPlusDtoSchema,
    ChapterDto: ChapterDtoSchema,
    ChapterInfoDto: ChapterInfoDtoSchema,
    ChapterRestoreInfoDto: ChapterRestoreInfoDtoSchema,
    CharacterRole: CharacterRoleSchema,
    CheckForFilesInFolderRootsDto: CheckForFilesInFolderRootsDtoSchema,
    ClientDeviceDto: ClientDeviceDtoSchema,
    ClientDevicePlatform: ClientDevicePlatformSchema,
    ClientDeviceType: ClientDeviceTypeSchema,
    ClientDeviceTypeStatCount: ClientDeviceTypeStatCountSchema,
    ClientInfoDto: ClientInfoDtoSchema,
    CollectionTagBulkAddDto: CollectionTagBulkAddDtoSchema,
    ColorScapeDto: ColorScapeDtoSchema,
    ConfirmEmailDto: ConfirmEmailDtoSchema,
    ConfirmEmailUpdateDto: ConfirmEmailUpdateDtoSchema,
    ConfirmMigrationEmailDto: ConfirmMigrationEmailDtoSchema,
    ConfirmPasswordResetDto: ConfirmPasswordResetDtoSchema,
    ConflictResolution: ConflictResolutionSchema,
    CopySettingsFromLibraryDto: CopySettingsFromLibraryDtoSchema,
    CoverImageSize: CoverImageSizeSchema,
    CreateEmailDeviceDto: CreateEmailDeviceDtoSchema,
    CreatePersonalToCDto: CreatePersonalToCDtoSchema,
    CreateReadingListDto: CreateReadingListDtoSchema,
    CreateRemapRuleDto: CreateRemapRuleDtoSchema,
    DailyBucketDto: DailyBucketDtoSchema,
    DashboardStreamDto: DashboardStreamDtoSchema,
    DashboardStreamType: DashboardStreamTypeSchema,
    DateTimeStatCountWithFormat: DateTimeStatCountWithFormatSchema,
    DayOfWeek: DayOfWeekSchema,
    DayOfWeekStatCount: DayOfWeekStatCountSchema,
    DecodeFilterDto: DecodeFilterDtoSchema,
    DeleteChaptersDto: DeleteChaptersDtoSchema,
    DeleteCollectionsDto: DeleteCollectionsDtoSchema,
    DeleteReadingListsDto: DeleteReadingListsDtoSchema,
    DeleteSeriesDto: DeleteSeriesDtoSchema,
    DeviceClientBreakdownDto: DeviceClientBreakdownDtoSchema,
    DirectoryDto: DirectoryDtoSchema,
    DownloadBookmarkDto: DownloadBookmarkDtoSchema,
    DownloadableSiteThemeDto: DownloadableSiteThemeDtoSchema,
    EditionEntryType: EditionEntryTypeSchema,
    EmailDeviceDto: EmailDeviceDtoSchema,
    EmailDevicePlatform: EmailDevicePlatformSchema,
    EmailHistoryDto: EmailHistoryDtoSchema,
    EmailTestResultDto: EmailTestResultDtoSchema,
    EncodeFormat: EncodeFormatSchema,
    EpubFontDto: EpubFontDtoSchema,
    ExternalChapterDto: ExternalChapterDtoSchema,
    ExternalCoverImageType: ExternalCoverImageTypeSchema,
    ExternalCoverResponseDto: ExternalCoverResponseDtoSchema,
    ExternalEditionDto: ExternalEditionDtoSchema,
    ExternalMetadataIdsDto: ExternalMetadataIdsDtoSchema,
    ExternalSeriesDetailDto: ExternalSeriesDetailDtoSchema,
    ExternalSeriesDto: ExternalSeriesDtoSchema,
    ExternalSeriesMatchDto: ExternalSeriesMatchDtoSchema,
    ExternalSourceDto: ExternalSourceDtoSchema,
    FieldMappingsDto: FieldMappingsDtoSchema,
    FieldMappingsImportResultDto: FieldMappingsImportResultDtoSchema,
    FileDimensionDto: FileDimensionDtoSchema,
    FileExtensionBreakdownDto: FileExtensionBreakdownDtoSchema,
    FileExtensionDto: FileExtensionDtoSchema,
    FileTypeGroup: FileTypeGroupSchema,
    FilterCombination: FilterCombinationSchema,
    FilterComparison: FilterComparisonSchema,
    FilterEntityType: FilterEntityTypeSchema,
    FolderWatchFallbackReason: FolderWatchFallbackReasonSchema,
    FolderWatchMethod: FolderWatchMethodSchema,
    FolderWatchMode: FolderWatchModeSchema,
    FolderWatchStatusDto: FolderWatchStatusDtoSchema,
    FontDeleteResultDto: FontDeleteResultDtoSchema,
    FontProvider: FontProviderSchema,
    GenreTagDto: GenreTagDtoSchema,
    GenreTagDtoStatCount: GenreTagDtoStatCountSchema,
    GithubRateLimitDto: GithubRateLimitDtoSchema,
    GroupedSeriesDto: GroupedSeriesDtoSchema,
    HighlightSlot: HighlightSlotSchema,
    HourEstimateRangeDto: HourEstimateRangeDtoSchema,
    IFilterDto: IFilterDtoSchema,
    IdentityProvider: IdentityProviderSchema,
    ImportFieldMappingsDto: ImportFieldMappingsDtoSchema,
    ImportMode: ImportModeSchema,
    ImportSettingsDto: ImportSettingsDtoSchema,
    Int32StatCount: Int32StatCountSchema,
    InviteUserDto: InviteUserDtoSchema,
    InviteUserResponse: InviteUserResponseSchema,
    JobDto: JobDtoSchema,
    JumpKeyDto: JumpKeyDtoSchema,
    KavitaLocale: KavitaLocaleSchema,
    KavitaPlusApiName: KavitaPlusApiNameSchema,
    KavitaPlusAuditCategory: KavitaPlusAuditCategorySchema,
    KavitaPlusAuditEntryDto: KavitaPlusAuditEntryDtoSchema,
    KavitaPlusAuditFilterDto: KavitaPlusAuditFilterDtoSchema,
    KavitaPlusAuditMatchDetailsDto: KavitaPlusAuditMatchDetailsDtoSchema,
    KavitaPlusAuditMetadataExtrasDto: KavitaPlusAuditMetadataExtrasDtoSchema,
    KavitaPlusAuditSeriesInfoDto: KavitaPlusAuditSeriesInfoDtoSchema,
    KavitaPlusAuditStatsDto: KavitaPlusAuditStatsDtoSchema,
    KavitaPlusAuditSyncDetailsDto: KavitaPlusAuditSyncDetailsDtoSchema,
    KavitaPlusAuditSystemDetailsDto: KavitaPlusAuditSystemDetailsDtoSchema,
    KavitaPlusBillingInterval: KavitaPlusBillingIntervalSchema,
    KavitaPlusEventType: KavitaPlusEventTypeSchema,
    KavitaPlusLicenseUsageDto: KavitaPlusLicenseUsageDtoSchema,
    KavitaPlusMyAuditStatsDto: KavitaPlusMyAuditStatsDtoSchema,
    KavitaPlusProductInfoDto: KavitaPlusProductInfoDtoSchema,
    KavitaPlusProviderHealthIncidentType: KavitaPlusProviderHealthIncidentTypeSchema,
    KavitaPlusProviderHealthSnapshotDto: KavitaPlusProviderHealthSnapshotDtoSchema,
    KavitaPlusProviderHealthStatus: KavitaPlusProviderHealthStatusSchema,
    KavitaPlusProviderIncidentDto: KavitaPlusProviderIncidentDtoSchema,
    KavitaPlusRegisterResultDto: KavitaPlusRegisterResultDtoSchema,
    KavitaPlusRegistrationErrorCode: KavitaPlusRegistrationErrorCodeSchema,
    KavitaPlusScrobbleDetailsDto: KavitaPlusScrobbleDetailsDtoSchema,
    KavitaPlusSubscriptionState: KavitaPlusSubscriptionStateSchema,
    KavitaPlusUserInfo: KavitaPlusUserInfoSchema,
    KepubifyCheckStatus: KepubifyCheckStatusSchema,
    KepubifyOffReason: KepubifyOffReasonSchema,
    KepubifySource: KepubifySourceSchema,
    KepubifyStatusDto: KepubifyStatusDtoSchema,
    KeyBind: KeyBindSchema,
    KoboSyncPointDto: KoboSyncPointDtoSchema,
    KoreaderBookDto: KoreaderBookDtoSchema,
    KoreaderProgressUpdateDto: KoreaderProgressUpdateDtoSchema,
    LanguageDto: LanguageDtoSchema,
    LayoutMode: LayoutModeSchema,
    LibraryDto: LibraryDtoSchema,
    LibraryDtoStatCount: LibraryDtoStatCountSchema,
    LibraryScanEndedEventBodyDto: LibraryScanEndedEventBodyDtoSchema,
    LibraryType: LibraryTypeSchema,
    LicenseInfoDto: LicenseInfoDtoSchema,
    LocalizedTitleDto: LocalizedTitleDtoSchema,
    LoginDto: LoginDtoSchema,
    MalStackDto: MalStackDtoSchema,
    ManageMatchFilterDto: ManageMatchFilterDtoSchema,
    ManageMatchSeriesDto: ManageMatchSeriesDtoSchema,
    MangaFileDto: MangaFileDtoSchema,
    MangaFormat: MangaFormatSchema,
    MangaFormatStatCount: MangaFormatStatCountSchema,
    MarkChapterReadDto: MarkChapterReadDtoSchema,
    MarkMultipleSeriesAsReadDto: MarkMultipleSeriesAsReadDtoSchema,
    MarkReadDto: MarkReadDtoSchema,
    MarkVolumeReadDto: MarkVolumeReadDtoSchema,
    MarkVolumesReadDto: MarkVolumesReadDtoSchema,
    MatchSeriesDto: MatchSeriesDtoSchema,
    MatchSeriesInfoDto: MatchSeriesInfoDtoSchema,
    MatchSeriesResultDto: MatchSeriesResultDtoSchema,
    MatchStateOption: MatchStateOptionSchema,
    MatchedExternalSeriesCountDto: MatchedExternalSeriesCountDtoSchema,
    MediaErrorDto: MediaErrorDtoSchema,
    MediaErrorProducer: MediaErrorProducerSchema,
    MediaErrorReason: MediaErrorReasonSchema,
    MemberDto: MemberDtoSchema,
    MemberInfoDto: MemberInfoDtoSchema,
    MessageEventPriority: MessageEventPrioritySchema,
    MetadataFetchTrigger: MetadataFetchTriggerSchema,
    MetadataFieldChangeDto: MetadataFieldChangeDtoSchema,
    MetadataFieldChangeKind: MetadataFieldChangeKindSchema,
    MetadataFieldMappingDto: MetadataFieldMappingDtoSchema,
    MetadataFieldType: MetadataFieldTypeSchema,
    MetadataProvider: MetadataProviderSchema,
    MetadataSettingField: MetadataSettingFieldSchema,
    MetadataSettingsDto: MetadataSettingsDtoSchema,
    MetadataTagDto: MetadataTagDtoSchema,
    MostReadAuthorsDto: MostReadAuthorsDtoSchema,
    NextExpectedChapterDto: NextExpectedChapterDtoSchema,
    OidcConfigDto: OidcConfigDtoSchema,
    OidcPublicConfigDto: OidcPublicConfigDtoSchema,
    PageLayoutMode: PageLayoutModeSchema,
    PageSplitOption: PageSplitOptionSchema,
    ParseBulkRequestDto: ParseBulkRequestDtoSchema,
    ParseBulkResponseDto: ParseBulkResponseDtoSchema,
    ParseResultDto: ParseResultDtoSchema,
    PdfRenderResolution: PdfRenderResolutionSchema,
    PdfScrollMode: PdfScrollModeSchema,
    PdfSpreadMode: PdfSpreadModeSchema,
    PdfTheme: PdfThemeSchema,
    PersonAliasCheckDto: PersonAliasCheckDtoSchema,
    PersonDto: PersonDtoSchema,
    PersonDtoStatCount: PersonDtoStatCountSchema,
    PersonFilterDto: PersonFilterDtoSchema,
    PersonFilterField: PersonFilterFieldSchema,
    PersonFilterStatementDto: PersonFilterStatementDtoSchema,
    PersonMergeDto: PersonMergeDtoSchema,
    PersonRole: PersonRoleSchema,
    PersonSortField: PersonSortFieldSchema,
    PersonSortOptionDto: PersonSortOptionDtoSchema,
    PersonalToCDto: PersonalToCDtoSchema,
    PlusMediaFormat: PlusMediaFormatSchema,
    ProfileStatBarDto: ProfileStatBarDtoSchema,
    ProgressDto: ProgressDtoSchema,
    PromoteCollectionsDto: PromoteCollectionsDtoSchema,
    PromoteReadingListsDto: PromoteReadingListsDtoSchema,
    PublicationStatus: PublicationStatusSchema,
    PublicationStatusStatCount: PublicationStatusStatCountSchema,
    RatingAuthority: RatingAuthoritySchema,
    RatingDto: RatingDtoSchema,
    ReadStatusTransitionRule: ReadStatusTransitionRuleSchema,
    ReadTimeByHourDto: ReadTimeByHourDtoSchema,
    ReaderMode: ReaderModeSchema,
    ReadingActivityDataDto: ReadingActivityDataDtoSchema,
    ReadingActivityGraphEntryDto: ReadingActivityGraphEntryDtoSchema,
    ReadingDirection: ReadingDirectionSchema,
    ReadingHistoryChapterItemDto: ReadingHistoryChapterItemDtoSchema,
    ReadingHistoryItemDto: ReadingHistoryItemDtoSchema,
    ReadingListDto: ReadingListDtoSchema,
    ReadingListFilterDto: ReadingListFilterDtoSchema,
    ReadingListFilterField: ReadingListFilterFieldSchema,
    ReadingListFilterStatementDto: ReadingListFilterStatementDtoSchema,
    ReadingListInfoDto: ReadingListInfoDtoSchema,
    ReadingListItemChapterDto: ReadingListItemChapterDtoSchema,
    ReadingListItemDto: ReadingListItemDtoSchema,
    ReadingListItemVolumeDto: ReadingListItemVolumeDtoSchema,
    ReadingListProvider: ReadingListProviderSchema,
    ReadingListSortField: ReadingListSortFieldSchema,
    ReadingListSortOptionDto: ReadingListSortOptionDtoSchema,
    ReadingListTagDto: ReadingListTagDtoSchema,
    ReadingPaceDto: ReadingPaceDtoSchema,
    ReadingProfileKind: ReadingProfileKindSchema,
    ReadingSessionDto: ReadingSessionDtoSchema,
    RecentJobDto: RecentJobDtoSchema,
    RecommendationDto: RecommendationDtoSchema,
    RecommendationSource: RecommendationSourceSchema,
    RecommendedSeriesDto: RecommendedSeriesDtoSchema,
    RefreshSeriesDto: RefreshSeriesDtoSchema,
    RegisterDto: RegisterDtoSchema,
    RelatedSeriesDto: RelatedSeriesDtoSchema,
    RelationKind: RelationKindSchema,
    RemapRuleDto: RemapRuleDtoSchema,
    RemoveBookmarkForSeriesDto: RemoveBookmarkForSeriesDtoSchema,
    RenewKavitaPlusLicenseDto: RenewKavitaPlusLicenseDtoSchema,
    RereadChapterDto: RereadChapterDtoSchema,
    RereadDto: RereadDtoSchema,
    ResetPasswordDto: ResetPasswordDtoSchema,
    ReviewScrobbleTarget: ReviewScrobbleTargetSchema,
    RgbaColor: RgbaColorSchema,
    RotateAuthKeyRequestDto: RotateAuthKeyRequestDtoSchema,
    RunMetadataMappingsRequestDto: RunMetadataMappingsRequestDtoSchema,
    ScalingOption: ScalingOptionSchema,
    ScanFolderDto: ScanFolderDtoSchema,
    ScanIssueSummaryItemDto: ScanIssueSummaryItemDtoSchema,
    ScheduledFolderScanDto: ScheduledFolderScanDtoSchema,
    ScheduledScanDto: ScheduledScanDtoSchema,
    ScrobbleErrorDto: ScrobbleErrorDtoSchema,
    ScrobbleEventDto: ScrobbleEventDtoSchema,
    ScrobbleEventFilter: ScrobbleEventFilterSchema,
    ScrobbleEventSortField: ScrobbleEventSortFieldSchema,
    ScrobbleEventType: ScrobbleEventTypeSchema,
    ScrobbleHoldDto: ScrobbleHoldDtoSchema,
    ScrobbleProvider: ScrobbleProviderSchema,
    ScrobbleProviderDto: ScrobbleProviderDtoSchema,
    ScrobbleProviderSettingsDto: ScrobbleProviderSettingsDtoSchema,
    ScrobbleReadStatus: ScrobbleReadStatusSchema,
    SearchResultDto: SearchResultDtoSchema,
    SearchResultGroupDto: SearchResultGroupDtoSchema,
    SendSeriesToEmailDeviceDto: SendSeriesToEmailDeviceDtoSchema,
    SendToEmailDeviceDto: SendToEmailDeviceDtoSchema,
    SeriesByIdsDto: SeriesByIdsDtoSchema,
    SeriesCharacter: SeriesCharacterSchema,
    SeriesDetailDto: SeriesDetailDtoSchema,
    SeriesDetailPlusDto: SeriesDetailPlusDtoSchema,
    SeriesDto: SeriesDtoSchema,
    SeriesDtoStatCount: SeriesDtoStatCountSchema,
    SeriesFilterField: SeriesFilterFieldSchema,
    SeriesFilterStatementDto: SeriesFilterStatementDtoSchema,
    SeriesFilterV2Dto: SeriesFilterV2DtoSchema,
    SeriesMetadataDto: SeriesMetadataDtoSchema,
    SeriesNameLanguageDto: SeriesNameLanguageDtoSchema,
    SeriesRelationship: SeriesRelationshipSchema,
    SeriesSortField: SeriesSortFieldSchema,
    SeriesSortOptionDto: SeriesSortOptionDtoSchema,
    SeriesStaffDto: SeriesStaffDtoSchema,
    ServerInfoSlimDto: ServerInfoSlimDtoSchema,
    ServerSettingDto: ServerSettingDtoSchema,
    ServerStatisticsDto: ServerStatisticsDtoSchema,
    SideNavStreamDto: SideNavStreamDtoSchema,
    SideNavStreamType: SideNavStreamTypeSchema,
    SignalRMessageDto: SignalRMessageDtoSchema,
    SiteThemeDto: SiteThemeDtoSchema,
    SmartFilterDto: SmartFilterDtoSchema,
    SmtpConfigDto: SmtpConfigDtoSchema,
    SpreadStatsDto: SpreadStatsDtoSchema,
    StandaloneChapterDto: StandaloneChapterDtoSchema,
    StatBucketDto: StatBucketDtoSchema,
    StringBreakDownDto: StringBreakDownDtoSchema,
    StringStatCount: StringStatCountSchema,
    TachiyomiChapterDto: TachiyomiChapterDtoSchema,
    TagDto: TagDtoSchema,
    TagDtoStatCount: TagDtoStatCountSchema,
    TagWeight: TagWeightSchema,
    ThemeProvider: ThemeProviderSchema,
    TokenRequestDto: TokenRequestDtoSchema,
    TokenValidityInfoDto: TokenValidityInfoDtoSchema,
    TopReadDto: TopReadDtoSchema,
    UndoKoboRemoveBookDto: UndoKoboRemoveBookDtoSchema,
    UpcomingTaskDto: UpcomingTaskDtoSchema,
    UpdateAgeRestrictionDto: UpdateAgeRestrictionDtoSchema,
    UpdateChapterDto: UpdateChapterDtoSchema,
    UpdateClientDeviceNameDto: UpdateClientDeviceNameDtoSchema,
    UpdateDefaultThemeDto: UpdateDefaultThemeDtoSchema,
    UpdateEmailDeviceDto: UpdateEmailDeviceDtoSchema,
    UpdateEmailDto: UpdateEmailDtoSchema,
    UpdateKepubifyDto: UpdateKepubifyDtoSchema,
    UpdateLibraryDto: UpdateLibraryDtoSchema,
    UpdateLibraryForUserDto: UpdateLibraryForUserDtoSchema,
    UpdateLicenseDto: UpdateLicenseDtoSchema,
    UpdateNotificationDto: UpdateNotificationDtoSchema,
    UpdatePersonDto: UpdatePersonDtoSchema,
    UpdateRatingDto: UpdateRatingDtoSchema,
    UpdateReadingListByChapterDto: UpdateReadingListByChapterDtoSchema,
    UpdateReadingListByMultipleDto: UpdateReadingListByMultipleDtoSchema,
    UpdateReadingListByMultipleSeriesDto: UpdateReadingListByMultipleSeriesDtoSchema,
    UpdateReadingListBySeriesDto: UpdateReadingListBySeriesDtoSchema,
    UpdateReadingListByVolumeDto: UpdateReadingListByVolumeDtoSchema,
    UpdateReadingListDto: UpdateReadingListDtoSchema,
    UpdateReadingListPosition: UpdateReadingListPositionSchema,
    UpdateRelatedSeriesDto: UpdateRelatedSeriesDtoSchema,
    UpdateRemapRuleDto: UpdateRemapRuleDtoSchema,
    UpdateScrobbleProviderDto: UpdateScrobbleProviderDtoSchema,
    UpdateSeriesDto: UpdateSeriesDtoSchema,
    UpdateSeriesForTagDto: UpdateSeriesForTagDtoSchema,
    UpdateSeriesMetadataDto: UpdateSeriesMetadataDtoSchema,
    UpdateStreamPositionDto: UpdateStreamPositionDtoSchema,
    UpdateUserDto: UpdateUserDtoSchema,
    UpdateUserReviewDto: UpdateUserReviewDtoSchema,
    UpdateUsernameRequestDto: UpdateUsernameRequestDtoSchema,
    UpdateVolumeDto: UpdateVolumeDtoSchema,
    UpdateWantToReadDto: UpdateWantToReadDtoSchema,
    UploadCoverFileDto: UploadCoverFileDtoSchema,
    UploadUrlDto: UploadUrlDtoSchema,
    UserDto: UserDtoSchema,
    UserParams: UserParamsSchema,
    UserPreferencesDto: UserPreferencesDtoSchema,
    UserRatingAndReviewDto: UserRatingAndReviewDtoSchema,
    UserReadStatistics: UserReadStatisticsSchema,
    UserReadingProfileDto: UserReadingProfileDtoSchema,
    UserReviewDto: UserReviewDtoSchema,
    UserReviewExtendedDto: UserReviewExtendedDtoSchema,
    UserTokenInfoDto: UserTokenInfoDtoSchema,
    VolumeDto: VolumeDtoSchema,
    WritingStyle: WritingStyleSchema,
    YearMonthGroupingDto: YearMonthGroupingDtoSchema,
    YearMonthGroupingDtoStatCount: YearMonthGroupingDtoStatCountSchema,
  })
  .get('/api/Account/oidc-authenticated', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiAccountOidcAuthenticatedResponse200 },
    detail: {
      tags: ['Account'],
      summary:
        'Returns true if OIDC authentication cookies are present and the Kavita.Server.Extensions.IdentityServiceExtensions.OpenIdConnect\nscheme has been registered',
      description: 'Makes no guarantee about their validity',
      operationId: 'getApiAccountOidcAuthenticated',
    },
  })
  .post('/api/Account/clear-oidc-link', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary:
        'Remove the OIDC link for the authenticated user. This action will also remove the authentication cookie.\nThe caller should take note and redirect to login if no other authentication is currently present (I.e. JWT)',
      operationId: 'postApiAccountClearOidcLink',
    },
  })
  .get('/api/Account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserDto' },
    detail: {
      tags: ['Account'],
      summary: 'Returns the current user, as it would from login',
      description: 'Does not return tokens for the user',
      operationId: 'getApiAccount',
    },
  })
  .post('/api/Account/reset-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ResetPasswordDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: "Update a user's password",
      operationId: 'postApiAccountResetPassword',
    },
  })
  .post('/api/Account/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterDto',
    response: { 200: 'UserDto' },
    detail: {
      tags: ['Account'],
      summary:
        'Register the first user (admin) on the server. Will not do anything if an admin is already confirmed',
      operationId: 'postApiAccountRegister',
    },
  })
  .post('/api/Account/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginDto',
    response: { 200: 'UserDto' },
    detail: {
      tags: ['Account'],
      summary: 'Perform a login. Will send JWT Token of the logged in user back.',
      operationId: 'postApiAccountLogin',
    },
  })
  .get('/api/Account/refresh-account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserDto' },
    detail: {
      tags: ['Account'],
      summary: 'Returns an up-to-date user account',
      operationId: 'getApiAccountRefreshAccount',
    },
  })
  .post('/api/Account/refresh-token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenRequestDto',
    response: { 200: 'TokenRequestDto' },
    detail: {
      tags: ['Account'],
      summary: "Refreshes the user's JWT token",
      operationId: 'postApiAccountRefreshToken',
    },
  })
  .get('/api/Account/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiAccountRolesResponse200 },
    detail: {
      tags: ['Account'],
      summary: 'Get All Roles back. See Kavita.Models.Constants.PolicyConstants',
      operationId: 'getApiAccountRoles',
    },
  })
  .post('/api/Account/update/username', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUsernameRequestDto',
    response: { 200: 'InviteUserResponse' },
    detail: {
      tags: ['Account'],
      summary: "Initiates the flow to update a user's username.",
      operationId: 'postApiAccountUpdateUsername',
    },
  })
  .post('/api/Account/update/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateEmailDto',
    response: { 200: 'InviteUserResponse' },
    detail: {
      tags: ['Account'],
      summary:
        "Initiates the flow to update a user's email address.\n            \nIf email is not setup, then the email address is not changed in this API. A confirmation link is sent/dumped which will\nvalidate the email. It must be confirmed for the email to update.",
      operationId: 'postApiAccountUpdateEmail',
    },
  })
  .post('/api/Account/update/age-restriction', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateAgeRestrictionDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Change the Age Rating restriction for the user',
      operationId: 'postApiAccountUpdateAgeRestriction',
    },
  })
  .post('/api/Account/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUserDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary:
        'Update the user account. This can only affect Username, Email (will require confirming), Roles, and Library access.',
      description:
        "Users who's Kavita.Models.Entities.User.AppUser.IdentityProvider is not Kavita.Models.Entities.Enums.IdentityProvider.Kavita cannot be edited if Kavita.Models.DTOs.Settings.OidcConfigDto.SyncUserSettings is true",
      operationId: 'postApiAccountUpdate',
    },
  })
  .get('/api/Account/invite-url', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAccountInviteUrlQuery,
    response: { 200: ApiModel.getApiAccountInviteUrlResponse200 },
    detail: {
      tags: ['Account'],
      summary:
        'Requests the Invite Url for the AppUserId. Will return error if user is already validated.',
      operationId: 'getApiAccountInviteUrl',
    },
  })
  .post('/api/Account/invite', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InviteUserDto',
    response: { 200: 'InviteUserResponse' },
    detail: {
      tags: ['Account'],
      summary:
        'Invites a user to the server. Will generate a setup link for continuing setup. If email is not setup, a link will be presented to user to continue setup.',
      operationId: 'postApiAccountInvite',
    },
  })
  .post('/api/Account/confirm-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConfirmEmailDto',
    response: { 200: 'UserDto' },
    detail: {
      tags: ['Account'],
      summary: 'Last step in authentication flow, confirms the email token for email',
      operationId: 'postApiAccountConfirmEmail',
    },
  })
  .post('/api/Account/confirm-email-update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConfirmEmailUpdateDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary:
        'Final step in email update change. Given a confirmation token and the email, this will finish the email change.',
      description: 'This will force connected clients to re-authenticate',
      operationId: 'postApiAccountConfirmEmailUpdate',
    },
  })
  .post('/api/Account/confirm-password-reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConfirmPasswordResetDto',
    response: { 200: ApiModel.postApiAccountConfirmPasswordResetResponse200 },
    detail: { tags: ['Account'], operationId: 'postApiAccountConfirmPasswordReset' },
  })
  .post('/api/Account/forgot-password', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiAccountForgotPasswordQuery,
    response: { 200: ApiModel.postApiAccountForgotPasswordResponse200 },
    detail: {
      tags: ['Account'],
      summary:
        'Will send user a link to update their password to their email or prompt them if not accessible',
      operationId: 'postApiAccountForgotPassword',
    },
  })
  .get('/api/Account/email-confirmed', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiAccountEmailConfirmedResponse200 },
    detail: { tags: ['Account'], operationId: 'getApiAccountEmailConfirmed' },
  })
  .post('/api/Account/confirm-migration-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConfirmMigrationEmailDto',
    response: { 200: 'UserDto' },
    detail: { tags: ['Account'], operationId: 'postApiAccountConfirmMigrationEmail' },
  })
  .post('/api/Account/resend-confirmation-email', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiAccountResendConfirmationEmailQuery,
    response: { 200: 'InviteUserResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Resend an invite to a user already invited',
      operationId: 'postApiAccountResendConfirmationEmail',
    },
  })
  .get('/api/Account/opds-url', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAccountOpdsUrlQuery,
    response: { 200: ApiModel.getApiAccountOpdsUrlResponse200 },
    detail: {
      tags: ['Account'],
      summary: 'Returns the OPDS url for this user',
      operationId: 'getApiAccountOpdsUrl',
    },
  })
  .get('/api/Account/is-email-valid', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiAccountIsEmailValidResponse200 },
    detail: {
      tags: ['Account'],
      summary: "Is the user's current email valid or not",
      operationId: 'getApiAccountIsEmailValid',
    },
  })
  .get('/api/Account/auth-keys', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiAccountAuthKeysResponse200 },
    detail: {
      tags: ['Account'],
      summary: 'Returns all Auth Keys with the account',
      operationId: 'getApiAccountAuthKeys',
    },
  })
  .post('/api/Account/rotate-auth-key', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiAccountRotateAuthKeyQuery,
    body: 'RotateAuthKeyRequestDto',
    response: { 200: 'AuthKeyDto' },
    detail: {
      tags: ['Account'],
      summary: 'Rotate the Auth Key',
      operationId: 'postApiAccountRotateAuthKey',
    },
  })
  .post('/api/Account/create-auth-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RotateAuthKeyRequestDto',
    response: { 200: 'AuthKeyDto' },
    detail: {
      tags: ['Account'],
      summary: 'Creates a new Auth Key for a user.',
      operationId: 'postApiAccountCreateAuthKey',
    },
  })
  .delete('/api/Account/auth-key', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiAccountAuthKeyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Delete the Auth Key',
      operationId: 'deleteApiAccountAuthKey',
    },
  })
  .get('/api/Activity/current', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiActivityCurrentResponse200 },
    detail: {
      tags: ['Activity'],
      summary: 'Returns active reading sessions on the Server',
      operationId: 'getApiActivityCurrent',
    },
  })
  .get('/api/Admin/exists', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiAdminExistsResponse200 },
    detail: {
      tags: ['Admin'],
      summary:
        'Checks if an admin exists on the system. This is essentially a check to validate if the system has been set up.',
      operationId: 'getApiAdminExists',
    },
  })
  .post('/api/Annotation/all-filtered', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiAnnotationAllFilteredQuery,
    body: 'AnnotationFilterDto',
    response: { 200: ApiModel.postApiAnnotationAllFilteredResponse200 },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns a list of annotations for browsing',
      operationId: 'postApiAnnotationAllFiltered',
    },
  })
  .get('/api/Annotation/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnnotationAllQuery,
    response: { 200: ApiModel.getApiAnnotationAllResponse200 },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns the annotations for the given chapter',
      operationId: 'getApiAnnotationAll',
    },
  })
  .get('/api/Annotation/all-for-series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnnotationAllForSeriesQuery,
    response: { 200: 'AnnotationDto' },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns all annotations by Series',
      operationId: 'getApiAnnotationAllForSeries',
    },
  })
  .get('/api/Annotation/:annotationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAnnotationByAnnotationIdParams,
    response: { 200: 'AnnotationDto' },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns the Annotation by Id. User must have access to annotation.',
      operationId: 'getApiAnnotationByAnnotationId',
    },
  })
  .post('/api/Annotation/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationDto',
    response: { 200: 'AnnotationDto' },
    detail: {
      tags: ['Annotation'],
      summary: 'Create a new Annotation for the user against a Chapter',
      operationId: 'postApiAnnotationCreate',
    },
  })
  .post('/api/Annotation/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationDto',
    response: { 200: 'AnnotationDto' },
    detail: {
      tags: ['Annotation'],
      summary:
        'Update the modifiable fields (Spoiler, highlight slot, and comment) for an annotation',
      operationId: 'postApiAnnotationUpdate',
    },
  })
  .post('/api/Annotation/like', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiAnnotationLikeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary:
        'Adds a like for the currently authenticated user if not already from the annotations with given ids',
      operationId: 'postApiAnnotationLike',
    },
  })
  .post('/api/Annotation/unlike', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiAnnotationUnlikeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary:
        'Removes likes for the currently authenticated user if present from the annotations with given ids',
      operationId: 'postApiAnnotationUnlike',
    },
  })
  .delete('/api/Annotation', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiAnnotationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Delete the annotation for the user',
      operationId: 'deleteApiAnnotation',
    },
  })
  .post('/api/Annotation/bulk-delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiAnnotationBulkDeleteBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary:
        'Removes annotations in bulk. Requires every annotation to be owned by the authenticated user',
      operationId: 'postApiAnnotationBulkDelete',
    },
  })
  .post('/api/Annotation/export-filter', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiAnnotationExportFilterQuery,
    body: 'AnnotationFilterDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Exports annotations for the given users',
      operationId: 'postApiAnnotationExportFilter',
    },
  })
  .post('/api/Annotation/export', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiAnnotationExportBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Exports Annotations for the User',
      operationId: 'postApiAnnotationExport',
    },
  })
  .get('/api/Book/:chapterId/book-info', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBookByChapterIdBookInfoParams,
    response: { 200: 'BookInfoDto' },
    detail: {
      tags: ['Book'],
      summary: 'Retrieves information for the PDF and Epub reader. This will cache the file.',
      description: 'This only applies to Epub or PDF files',
      operationId: 'getApiBookByChapterIdBookInfo',
    },
  })
  .get('/api/Book/:chapterId/book-resources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBookByChapterIdBookResourcesParams,
    query: ApiModel.getApiBookByChapterIdBookResourcesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Book'],
      summary: 'This is an entry point to fetch resources from within an epub chapter/book.',
      operationId: 'getApiBookByChapterIdBookResources',
    },
  })
  .get('/api/Book/:chapterId/chapters', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBookByChapterIdChaptersParams,
    response: { 200: ApiModel.getApiBookByChapterIdChaptersResponse200 },
    detail: {
      tags: ['Book'],
      summary:
        'This will return a list of mappings from ID -> page num. ID will be the xhtml key and page num will be the reading order\nthis is used to rewrite anchors in the book text so that we always load properly in our reader.',
      description: 'This is essentially building the table of contents',
      operationId: 'getApiBookByChapterIdChapters',
    },
  })
  .get('/api/Book/:chapterId/book-page', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBookByChapterIdBookPageParams,
    query: ApiModel.getApiBookByChapterIdBookPageQuery,
    response: { 200: ApiModel.getApiBookByChapterIdBookPageResponse200 },
    detail: {
      tags: ['Book'],
      summary:
        'This returns a single page within the epub book. All html will be rewritten to be scoped within our reader,\nall css is scoped, etc.',
      operationId: 'getApiBookByChapterIdBookPage',
    },
  })
  .post('/api/Cbl/sync', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiCblSyncQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Cbl'],
      summary:
        'Enqueues the Reading List to be synced on a background thread. UI will be informed from Kavita.Models.DTOs.SignalR.MessageFactory.ReadingListUpdated event',
      operationId: 'postApiCblSync',
    },
  })
  .post('/api/Cbl/file-import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCblFileImportBody,
    response: { 200: 'CblSavedFileDto' },
    detail: {
      tags: ['Cbl'],
      summary: 'Saves an uploaded CBL file to disk without importing. Returns the saved file info.',
      operationId: 'postApiCblFileImport',
    },
  })
  .post('/api/Cbl/upload-cbl-file', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadUrlDto',
    response: { 200: 'CblSavedFileDto' },
    detail: {
      tags: ['Cbl'],
      summary: 'Downloads a CBL file from a URL and saves it to disk without importing.',
      operationId: 'postApiCblUploadCblFile',
    },
  })
  .post('/api/Cbl/repo-import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CblRepoImportRequestDto',
    response: { 200: ApiModel.postApiCblRepoImportResponse200 },
    detail: {
      tags: ['Cbl'],
      summary:
        'Downloads selected CBL files from the GitHub repo and saves them to disk without importing.',
      operationId: 'postApiCblRepoImport',
    },
  })
  .post('/api/Cbl/re-validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CblReValidateRequestDto',
    response: { 200: 'CblImportSummaryDto' },
    detail: {
      tags: ['Cbl'],
      summary:
        'Validates an already-saved CBL file on disk. Called by the import modal after remap rule changes.',
      operationId: 'postApiCblReValidate',
    },
  })
  .post('/api/Cbl/finalize-import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CblFinalizeRequestDto',
    response: { 200: 'CblImportSummaryDto' },
    detail: {
      tags: ['Cbl'],
      summary: 'Finalizes the import of a saved CBL file with user decisions',
      operationId: 'postApiCblFinalizeImport',
    },
  })
  .get('/api/Cbl/remap-rules', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiCblRemapRulesResponse200 },
    detail: {
      tags: ['Cbl'],
      summary:
        'Returns all remap rules accessible to the current user (own rules + global/admin rules).',
      operationId: 'getApiCblRemapRules',
    },
  })
  .post('/api/Cbl/remap-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateRemapRuleDto',
    response: { 200: 'RemapRuleDto' },
    detail: {
      tags: ['Cbl'],
      summary:
        'Creates a new remap rule, or updates an existing one if a rule with the same\nCBL matching key (normalized name + volume + number) already exists for this user.\nWhen no explicit VolumeId is provided, attempts to auto-resolve a matching volume\non the target series from the CBL volume string.',
      operationId: 'postApiCblRemapRules',
    },
  })
  .get('/api/Cbl/remap-rules/all', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiCblRemapRulesAllResponse200 },
    detail: {
      tags: ['Cbl'],
      summary: 'Returns all rules across all users',
      operationId: 'getApiCblRemapRulesAll',
    },
  })
  .post('/api/Cbl/remap-rules/:id/promote', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCblRemapRulesByIdPromoteParams,
    response: { 200: 'RemapRuleDto' },
    detail: {
      tags: ['Cbl'],
      summary: 'Promotes a remap rule to global scope. Admin-only.',
      operationId: 'postApiCblRemapRulesByIdPromote',
    },
  })
  .post('/api/Cbl/remap-rules/:id/demote', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCblRemapRulesByIdDemoteParams,
    response: { 200: 'RemapRuleDto' },
    detail: {
      tags: ['Cbl'],
      summary: 'Demotes a global remap rule back to user-scoped. Admin-only.',
      operationId: 'postApiCblRemapRulesByIdDemote',
    },
  })
  .post('/api/Cbl/remap-rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCblRemapRulesByIdParams,
    body: 'UpdateRemapRuleDto',
    response: { 200: 'RemapRuleDto' },
    detail: {
      tags: ['Cbl'],
      summary: 'Updates a remap rule with issue-level detail (volume/chapter).',
      operationId: 'postApiCblRemapRulesById',
    },
  })
  .delete('/api/Cbl/remap-rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCblRemapRulesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Cbl'],
      summary: 'Deletes a remap rule. Users can only delete their own rules.',
      operationId: 'deleteApiCblRemapRulesById',
    },
  })
  .get('/api/Cbl/browse', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCblBrowseQuery,
    response: { 200: 'CblRepoBrowseResultDto' },
    detail: {
      tags: ['Cbl'],
      summary: 'Provides the browse CBL Repo interface. Requires Download role.',
      operationId: 'getApiCblBrowse',
    },
  })
  .get('/api/Chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiChapterQuery,
    response: { 200: 'ChapterDto' },
    detail: { tags: ['Chapter'], summary: 'Gets a single chapter', operationId: 'getApiChapter' },
  })
  .delete('/api/Chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiChapterQuery,
    response: { 200: ApiModel.deleteApiChapterResponse200 },
    detail: { tags: ['Chapter'], summary: 'Removes a Chapter', operationId: 'deleteApiChapter' },
  })
  .get('/api/Chapter/restore-info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiChapterRestoreInfoQuery,
    response: { 200: ApiModel.getApiChapterRestoreInfoResponse200 },
    detail: {
      tags: ['Chapter'],
      summary: 'Returns information to restore chapters in the Kobo Sync UI',
      operationId: 'getApiChapterRestoreInfo',
    },
  })
  .post('/api/Chapter/delete-multiple', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiChapterDeleteMultipleQuery,
    body: 'DeleteChaptersDto',
    response: { 200: ApiModel.postApiChapterDeleteMultipleResponse200 },
    detail: {
      tags: ['Chapter'],
      summary: 'Deletes multiple chapters and any volumes with no leftover chapters',
      operationId: 'postApiChapterDeleteMultiple',
    },
  })
  .post('/api/Chapter/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateChapterDto',
    response: { 200: 'ChapterDto' },
    detail: {
      tags: ['Chapter'],
      summary: 'Update chapter metadata',
      operationId: 'postApiChapterUpdate',
    },
  })
  .get('/api/Chapter/chapter-detail-plus', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiChapterChapterDetailPlusQuery,
    response: { 200: 'ChapterDetailPlusDto' },
    detail: {
      tags: ['Chapter'],
      summary: 'Returns Ratings and Reviews for an individual Chapter',
      operationId: 'getApiChapterChapterDetailPlus',
    },
  })
  .get('/api/Collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCollectionQuery,
    response: { 200: ApiModel.getApiCollectionResponse200 },
    detail: {
      tags: ['Collection'],
      summary: 'Returns all Collection tags for a given User',
      operationId: 'getApiCollection',
    },
  })
  .delete('/api/Collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiCollectionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collection'],
      summary: 'Removes the collection tag from the user',
      operationId: 'deleteApiCollection',
    },
  })
  .get('/api/Collection/single', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCollectionSingleQuery,
    response: { 200: 'AppUserCollectionDto' },
    detail: {
      tags: ['Collection'],
      summary: 'Returns a single Collection tag by Id for a given user',
      operationId: 'getApiCollectionSingle',
    },
  })
  .get('/api/Collection/all-series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCollectionAllSeriesQuery,
    response: { 200: ApiModel.getApiCollectionAllSeriesResponse200 },
    detail: {
      tags: ['Collection'],
      summary:
        'Returns all collections that contain the Series for the user with the option to allow for promoted collections (non-user owned)',
      operationId: 'getApiCollectionAllSeries',
    },
  })
  .get('/api/Collection/name-exists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCollectionNameExistsQuery,
    response: { 200: ApiModel.getApiCollectionNameExistsResponse200 },
    detail: {
      tags: ['Collection'],
      summary: 'Checks if a collection exists with the name',
      operationId: 'getApiCollectionNameExists',
    },
  })
  .post('/api/Collection/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppUserCollectionDto',
    response: { 200: 'AppUserCollectionDto' },
    detail: {
      tags: ['Collection'],
      summary:
        'Updates an existing tag with a new title, promotion status, and summary.\n<remarks>UI does not contain controls to update title</remarks>',
      operationId: 'postApiCollectionUpdate',
    },
  })
  .post('/api/Collection/promote-multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromoteCollectionsDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Collection'],
      summary:
        "Promote/UnPromote multiple collections in one go. Will only update the authenticated user's collections and will only work if the user has promotion role",
      operationId: 'postApiCollectionPromoteMultiple',
    },
  })
  .post('/api/Collection/delete-multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteCollectionsDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Collection'],
      summary: 'Delete multiple collections in one go',
      operationId: 'postApiCollectionDeleteMultiple',
    },
  })
  .post('/api/Collection/update-for-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionTagBulkAddDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Collection'],
      summary: 'Adds multiple series to a collection. If tag id is 0, this will create a new tag.',
      operationId: 'postApiCollectionUpdateForSeries',
    },
  })
  .post('/api/Collection/update-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSeriesForTagDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Collection'],
      summary:
        'For a given tag, update the summary if summary has changed and remove a set of series from the tag.',
      operationId: 'postApiCollectionUpdateSeries',
    },
  })
  .get('/api/Collection/mal-stacks', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiCollectionMalStacksResponse200 },
    detail: {
      tags: ['Collection'],
      summary:
        'For the authenticated user, if they have an active Kavita+ subscription and a MAL username on record,\nfetch their Mal interest stacks (including restacks)',
      operationId: 'getApiCollectionMalStacks',
    },
  })
  .post('/api/Collection/import-stack', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MalStackDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Collection'],
      summary: 'Imports a MAL Stack into Kavita',
      operationId: 'postApiCollectionImportStack',
    },
  })
  .get('/api/ColorScape/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiColorScapeSeriesQuery,
    response: { 200: 'ColorScapeDto' },
    detail: {
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a series',
      operationId: 'getApiColorScapeSeries',
    },
  })
  .get('/api/ColorScape/volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiColorScapeVolumeQuery,
    response: { 200: 'ColorScapeDto' },
    detail: {
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a volume',
      operationId: 'getApiColorScapeVolume',
    },
  })
  .get('/api/ColorScape/chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiColorScapeChapterQuery,
    response: { 200: 'ColorScapeDto' },
    detail: {
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a chapter',
      operationId: 'getApiColorScapeChapter',
    },
  })
  .get('/api/ColorScape/person', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiColorScapePersonQuery,
    response: { 200: 'ColorScapeDto' },
    detail: {
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a person',
      operationId: 'getApiColorScapePerson',
    },
  })
  .get('/api/ColorScape/reading-list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiColorScapeReadingListQuery,
    response: { 200: 'ColorScapeDto' },
    detail: {
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a reading list',
      operationId: 'getApiColorScapeReadingList',
    },
  })
  .get('/api/ColorScape/collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiColorScapeCollectionQuery,
    response: { 200: 'ColorScapeDto' },
    detail: {
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a collection',
      operationId: 'getApiColorScapeCollection',
    },
  })
  .post('/api/Device/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateEmailDeviceDto',
    response: { 200: 'EmailDeviceDto' },
    detail: {
      tags: ['Device'],
      summary: 'Creates a new Device',
      operationId: 'postApiDeviceCreate',
    },
  })
  .post('/api/Device/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateEmailDeviceDto',
    response: { 200: 'EmailDeviceDto' },
    detail: {
      tags: ['Device'],
      summary: 'Updates an existing Device',
      operationId: 'postApiDeviceUpdate',
    },
  })
  .get('/api/Device', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiDeviceResponse200 },
    detail: { tags: ['Device'], operationId: 'getApiDevice' },
  })
  .delete('/api/Device', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiDeviceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Device'],
      summary: 'Deletes the device from the user',
      operationId: 'deleteApiDevice',
    },
  })
  .post('/api/Device/send-to', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendToEmailDeviceDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Device'],
      summary: "Sends a collection of chapters to the user's device",
      operationId: 'postApiDeviceSendTo',
    },
  })
  .post('/api/Device/send-series-to', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendSeriesToEmailDeviceDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Device'],
      summary: 'Attempts to send a whole series to a device.',
      operationId: 'postApiDeviceSendSeriesTo',
    },
  })
  .get('/api/Device/client/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDeviceClientDevicesQuery,
    response: { 200: ApiModel.getApiDeviceClientDevicesResponse200 },
    detail: {
      tags: ['Device'],
      summary: 'Get my client devices',
      operationId: 'getApiDeviceClientDevices',
    },
  })
  .get('/api/Device/client/all-devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDeviceClientAllDevicesQuery,
    response: { 200: ApiModel.getApiDeviceClientAllDevicesResponse200 },
    detail: {
      tags: ['Device'],
      summary: 'Get All user client devices',
      operationId: 'getApiDeviceClientAllDevices',
    },
  })
  .delete('/api/Device/client/device', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiDeviceClientDeviceQuery,
    response: { 200: ApiModel.deleteApiDeviceClientDeviceResponse200 },
    detail: {
      tags: ['Device'],
      summary: 'Removes the client device from DB',
      operationId: 'deleteApiDeviceClientDevice',
    },
  })
  .post('/api/Device/client/update-name', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateClientDeviceNameDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Device'],
      summary: 'Update the friendly name of the Device',
      operationId: 'postApiDeviceClientUpdateName',
    },
  })
  .get('/api/Download/volume-size', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDownloadVolumeSizeQuery,
    response: { 200: ApiModel.getApiDownloadVolumeSizeResponse200 },
    detail: {
      tags: ['Download'],
      summary: 'For a given volume, return the size in bytes',
      operationId: 'getApiDownloadVolumeSize',
    },
  })
  .post('/api/Download/bulk-volume-size', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkVolumeSizeRequest',
    response: { 200: ApiModel.postApiDownloadBulkVolumeSizeResponse200 },
    detail: {
      tags: ['Download'],
      summary: 'For a set of volumes, return the size in bytes',
      operationId: 'postApiDownloadBulkVolumeSize',
    },
  })
  .get('/api/Download/chapter-size', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDownloadChapterSizeQuery,
    response: { 200: ApiModel.getApiDownloadChapterSizeResponse200 },
    detail: {
      tags: ['Download'],
      summary: 'For a given chapter, return the size in bytes',
      operationId: 'getApiDownloadChapterSize',
    },
  })
  .post('/api/Download/bulk-chapter-size', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkChapterSizeRequest',
    response: { 200: ApiModel.postApiDownloadBulkChapterSizeResponse200 },
    detail: {
      tags: ['Download'],
      summary: 'For a set of chapters, return the size in bytes',
      operationId: 'postApiDownloadBulkChapterSize',
    },
  })
  .get('/api/Download/series-size', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDownloadSeriesSizeQuery,
    response: { 200: ApiModel.getApiDownloadSeriesSizeResponse200 },
    detail: {
      tags: ['Download'],
      summary: 'For a series, return the size in bytes',
      operationId: 'getApiDownloadSeriesSize',
    },
  })
  .get('/api/Download/readinglist-size', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDownloadReadinglistSizeQuery,
    response: { 200: ApiModel.getApiDownloadReadinglistSizeResponse200 },
    detail: {
      tags: ['Download'],
      summary:
        'Returns the filesize for all items of a reading list that the requesting user has access to',
      operationId: 'getApiDownloadReadinglistSize',
    },
  })
  .post('/api/Download/bulk-readinglist-size', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkReadingListSizeRequest',
    response: { 200: ApiModel.postApiDownloadBulkReadinglistSizeResponse200 },
    detail: {
      tags: ['Download'],
      summary: 'Returns the mapping of readinglist -> size',
      operationId: 'postApiDownloadBulkReadinglistSize',
    },
  })
  .post('/api/Download/bulk-series-size', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkSeriesSizeRequest',
    response: { 200: ApiModel.postApiDownloadBulkSeriesSizeResponse200 },
    detail: {
      tags: ['Download'],
      summary: 'For a set of series, return the size in bytes',
      operationId: 'postApiDownloadBulkSeriesSize',
    },
  })
  .get('/api/Download/volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDownloadVolumeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Download'],
      summary:
        'Downloads all chapters within a volume. If the chapters are multiple zips, they will all be zipped up.',
      operationId: 'getApiDownloadVolume',
    },
  })
  .get('/api/Download/chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDownloadChapterQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Download'],
      summary:
        'Returns the zip for a single chapter. If the chapter contains multiple files, they will be zipped.',
      operationId: 'getApiDownloadChapter',
    },
  })
  .get('/api/Download/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDownloadSeriesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Download'], operationId: 'getApiDownloadSeries' },
  })
  .post('/api/Download/bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DownloadBookmarkDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Download'],
      summary: 'Downloads all bookmarks in a zip for',
      operationId: 'postApiDownloadBookmarks',
    },
  })
  .get('/api/Email/all', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiEmailAllResponse200 },
    detail: { tags: ['Email'], operationId: 'getApiEmailAll' },
  })
  .post('/api/Filter/update/series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesFilterV2Dto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Filter'],
      summary: 'Creates or Updates the Series filter',
      operationId: 'postApiFilterUpdateSeries',
    },
  })
  .post('/api/Filter/update/reading-list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReadingListFilterDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Filter'],
      summary: 'Creates or Updates the Reading List filter',
      operationId: 'postApiFilterUpdateReadingList',
    },
  })
  .post('/api/Filter/update/person', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PersonFilterDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Filter'],
      summary: 'Creates or Updates the Person filter',
      operationId: 'postApiFilterUpdatePerson',
    },
  })
  .post('/api/Filter/update/annotation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationFilterDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Filter'],
      summary: 'Creates or Updates the Reading List filter',
      operationId: 'postApiFilterUpdateAnnotation',
    },
  })
  .get('/api/Filter', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiFilterResponse200 },
    detail: {
      tags: ['Filter'],
      summary: 'All Smart Filters for the authenticated user',
      operationId: 'getApiFilter',
    },
  })
  .delete('/api/Filter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiFilterQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Filter'],
      summary: 'Delete the smart filter for the authenticated user',
      description: 'User must not be in Kavita.Models.Constants.PolicyConstants.ReadOnlyRole',
      operationId: 'deleteApiFilter',
    },
  })
  .post('/api/Filter/encode/series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesFilterV2Dto',
    response: { 200: ApiModel.postApiFilterEncodeSeriesResponse200 },
    detail: {
      tags: ['Filter'],
      summary: 'Encode a Series filter',
      operationId: 'postApiFilterEncodeSeries',
    },
  })
  .post('/api/Filter/encode/reading-list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReadingListFilterDto',
    response: { 200: ApiModel.postApiFilterEncodeReadingListResponse200 },
    detail: {
      tags: ['Filter'],
      summary: 'Encode a Reading List filter',
      operationId: 'postApiFilterEncodeReadingList',
    },
  })
  .post('/api/Filter/encode/person', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PersonFilterDto',
    response: { 200: ApiModel.postApiFilterEncodePersonResponse200 },
    detail: {
      tags: ['Filter'],
      summary: 'Encode a Person Filter',
      operationId: 'postApiFilterEncodePerson',
    },
  })
  .post('/api/Filter/encode/annotation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationFilterDto',
    response: { 200: ApiModel.postApiFilterEncodeAnnotationResponse200 },
    detail: {
      tags: ['Filter'],
      summary: 'Encode an Annotation Filter',
      operationId: 'postApiFilterEncodeAnnotation',
    },
  })
  .post('/api/Filter/decode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DecodeFilterDto',
    response: { 200: 'IFilterDto' },
    detail: {
      tags: ['Filter'],
      summary: 'Decodes the Filter',
      description:
        'Decoded filter will always have the same shape of Kavita.Models.DTOs.Filtering.v2.IFilterDto`2.\n            The concrete class is driven by `EntityType`.\n            Classes: Kavita.Models.DTOs.Filtering.v2.Requests.SeriesFilterV2Dto, Kavita.Models.DTOs.Filtering.v2.Requests.PersonFilterDto, Kavita.Models.DTOs.Filtering.v2.Requests.AnnotationFilterDto, Kavita.Models.DTOs.Filtering.v2.Requests.ReadingListFilterDto',
      operationId: 'postApiFilterDecode',
    },
  })
  .post('/api/Filter/rename', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiFilterRenameQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Filter'],
      summary: 'Rename a Smart Filter given the filterId and new name',
      operationId: 'postApiFilterRename',
    },
  })
  .get('/api/Font/all', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiFontAllResponse200 },
    detail: { tags: ['Font'], summary: 'List out the fonts', operationId: 'getApiFontAll' },
  })
  .get('/api/Font', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiFontQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Font'], summary: 'Returns a font file', operationId: 'getApiFont' },
  })
  .delete('/api/Font', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiFontQuery,
    response: { 200: 'FontDeleteResultDto' },
    detail: {
      tags: ['Font'],
      summary:
        'Removes a font family from the system. The family is validated for in-use server side and only removed when\nit is not selected by a user, or when force is true.',
      operationId: 'deleteApiFont',
    },
  })
  .post('/api/Font/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiFontUploadBody,
    response: { 200: 'EpubFontDto' },
    detail: { tags: ['Font'], summary: 'Manual upload', operationId: 'postApiFontUpload' },
  })
  .post('/api/Font/upload-by-url', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiFontUploadByUrlQuery,
    response: { 200: ApiModel.postApiFontUploadByUrlResponse200 },
    detail: { tags: ['Font'], operationId: 'postApiFontUploadByUrl' },
  })
  .get('/api/Health', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiHealthResponse200 },
    detail: {
      tags: ['Health'],
      summary: 'No-op method that just returns Ok. Used for health checks in Docker containers.',
      operationId: 'getApiHealth',
    },
  })
  .get('/api/Image/chapter-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageChapterCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns cover image for Chapter',
      operationId: 'getApiImageChapterCover',
    },
  })
  .get('/api/Image/library-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageLibraryCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns cover image for Library',
      operationId: 'getApiImageLibraryCover',
    },
  })
  .get('/api/Image/volume-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageVolumeCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns cover image for Volume',
      operationId: 'getApiImageVolumeCover',
    },
  })
  .get('/api/Image/series-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageSeriesCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns cover image for Series',
      operationId: 'getApiImageSeriesCover',
    },
  })
  .get('/api/Image/collection-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageCollectionCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns cover image for Collection',
      operationId: 'getApiImageCollectionCover',
    },
  })
  .get('/api/Image/readinglist-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageReadinglistCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns cover image for a Reading List',
      operationId: 'getApiImageReadinglistCover',
    },
  })
  .get('/api/Image/bookmark', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageBookmarkQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns image for a given bookmark page',
      description:
        'This request is served unauthenticated, but user must be passed via api key to validate',
      operationId: 'getApiImageBookmark',
    },
  })
  .get('/api/Image/web-link', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageWebLinkQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns the image associated with a web-link',
      operationId: 'getApiImageWebLink',
    },
  })
  .get('/api/Image/publisher', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImagePublisherQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns the image associated with a publisher',
      operationId: 'getApiImagePublisher',
    },
  })
  .get('/api/Image/person-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImagePersonCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns cover image for Person',
      operationId: 'getApiImagePersonCover',
    },
  })
  .get('/api/Image/user-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageUserCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns cover image for User',
      operationId: 'getApiImageUserCover',
    },
  })
  .get('/api/Image/cover-upload', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageCoverUploadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Returns a temp coverupload image',
      description: 'Requires Admin Role to perform upload',
      operationId: 'getApiImageCoverUpload',
    },
  })
  .get('/api/Image/external/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageExternalSeriesQuery,
    response: { 200: ApiModel.getApiImageExternalSeriesResponse200 },
    detail: { tags: ['Image'], operationId: 'getApiImageExternalSeries' },
  })
  .get('/api/Image/external/volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageExternalVolumeQuery,
    response: { 200: ApiModel.getApiImageExternalVolumeResponse200 },
    detail: { tags: ['Image'], operationId: 'getApiImageExternalVolume' },
  })
  .get('/api/Image/external/chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiImageExternalChapterQuery,
    response: { 200: ApiModel.getApiImageExternalChapterResponse200 },
    detail: { tags: ['Image'], operationId: 'getApiImageExternalChapter' },
  })
  .post('/api/kavita-plus-audit/entries', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiKavitaPlusAuditEntriesQuery,
    body: 'KavitaPlusAuditFilterDto',
    response: { 200: ApiModel.postApiKavitaPlusAuditEntriesResponse200 },
    detail: {
      tags: ['KavitaPlusAudit'],
      summary: 'Returns a paged, filtered list of all Kavita+ audit events. Admin only.',
      operationId: 'postApiKavitaPlusAuditEntries',
    },
  })
  .get('/api/kavita-plus-audit/entries/series/:seriesId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiKavitaPlusAuditEntriesSeriesBySeriesIdParams,
    response: { 200: 'KavitaPlusAuditSeriesInfoDto' },
    detail: {
      tags: ['KavitaPlusAudit'],
      summary:
        'Returns Kavita+ audit info scoped to a single series, for the popover.\nScrobble events are filtered to the calling user unless they are an admin.',
      operationId: 'getApiKavitaPlusAuditEntriesSeriesBySeriesId',
    },
  })
  .get('/api/kavita-plus-audit/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'KavitaPlusAuditStatsDto' },
    detail: {
      tags: ['KavitaPlusAudit'],
      summary: 'Returns aggregate stats for the admin audit feed',
      operationId: 'getApiKavitaPlusAuditStats',
    },
  })
  .get('/api/kavita-plus-audit/my-stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'KavitaPlusMyAuditStatsDto' },
    detail: {
      tags: ['KavitaPlusAudit'],
      summary: 'Aggregate stats for my activity audit feed',
      operationId: 'getApiKavitaPlusAuditMyStats',
    },
  })
  .post('/api/kavita-plus-audit/my-activity', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiKavitaPlusAuditMyActivityQuery,
    body: 'KavitaPlusAuditFilterDto',
    response: { 200: ApiModel.postApiKavitaPlusAuditMyActivityResponse200 },
    detail: {
      tags: ['KavitaPlusAudit'],
      summary: "Returns the calling user's own Kavita+ activity, paged and filtered.",
      operationId: 'postApiKavitaPlusAuditMyActivity',
    },
  })
  .get('/api/kavita-plus-audit/failed-scrobble-events', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiKavitaPlusAuditFailedScrobbleEventsResponse200 },
    detail: { tags: ['KavitaPlusAudit'], operationId: 'getApiKavitaPlusAuditFailedScrobbleEvents' },
  })
  .get('/api/v3/content/:bookId/annotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV3ContentByBookIdAnnotationsParams,
    query: ApiModel.getApiV3ContentByBookIdAnnotationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['KoboAnnotation'],
      summary:
        'Returns annotations for the given book\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getApiV3ContentByBookIdAnnotations',
    },
  })
  .patch('/api/v3/content/:bookId/annotations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiV3ContentByBookIdAnnotationsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['KoboAnnotation'],
      summary: 'Update an annotation\n            \nNot intended for use beyond Kobo devices',
      operationId: 'patchApiV3ContentByBookIdAnnotations',
    },
  })
  .post('/api/v3/content/checkforchanges', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['KoboAnnotation'],
      summary:
        'Check if the given books have had any changes since their last ETag\n            \nNot intended for use beyond Kobo devices',
      operationId: 'postApiV3ContentCheckforchanges',
    },
  })
  .get('/api/Koreader/:apiKey/users/auth', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiKoreaderByApiKeyUsersAuthParams,
    response: { 200: t.Void() },
    detail: { tags: ['Koreader'], operationId: 'getApiKoreaderByApiKeyUsersAuth' },
  })
  .put('/api/Koreader/:apiKey/syncs/progress', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiKoreaderByApiKeySyncsProgressParams,
    body: 'KoreaderBookDto',
    response: { 200: 'KoreaderProgressUpdateDto' },
    detail: {
      tags: ['Koreader'],
      summary:
        'Syncs book progress with Kavita. Will attempt to save the underlying reader position if possible.',
      operationId: 'putApiKoreaderByApiKeySyncsProgress',
    },
  })
  .get('/api/Koreader/:apiKey/syncs/progress/:ebookHash', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiKoreaderByApiKeySyncsProgressByEbookHashParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Koreader'],
      summary: 'Gets book progress from Kavita, if not found will return a 400',
      operationId: 'getApiKoreaderByApiKeySyncsProgressByEbookHash',
    },
  })
  .post('/api/Library/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLibraryDto',
    response: { 200: 'LibraryDto' },
    detail: {
      tags: ['Library'],
      summary:
        'Creates a new Library. Upon library creation, adds new library to all Admin accounts.',
      operationId: 'postApiLibraryCreate',
    },
  })
  .get('/api/Library/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLibraryListQuery,
    response: { 200: ApiModel.getApiLibraryListResponse200 },
    detail: {
      tags: ['Library'],
      summary:
        'Returns a list of directories for a given path. If path is empty, returns root drives.',
      operationId: 'getApiLibraryList',
    },
  })
  .post('/api/Library/has-files-at-root', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckForFilesInFolderRootsDto',
    response: { 200: ApiModel.postApiLibraryHasFilesAtRootResponse200 },
    detail: {
      tags: ['Library'],
      summary:
        'For each root, checks if there are any supported files at root to warn the user during library creation about an invalid setup',
      operationId: 'postApiLibraryHasFilesAtRoot',
    },
  })
  .get('/api/Library', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLibraryQuery,
    response: { 200: 'LibraryDto' },
    detail: {
      tags: ['Library'],
      summary: 'Return a specific library',
      description:
        'If the user is not an admin, only id, type, and name will be returned (Kavita.Models.DTOs.LiteLibraryDto)',
      operationId: 'getApiLibrary',
    },
  })
  .get('/api/Library/libraries', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiLibraryLibrariesResponse200 },
    detail: {
      tags: ['Library'],
      summary: 'Return all libraries in the Server',
      operationId: 'getApiLibraryLibraries',
    },
  })
  .get('/api/Library/user-libraries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLibraryUserLibrariesQuery,
    response: { 200: ApiModel.getApiLibraryUserLibrariesResponse200 },
    detail: {
      tags: ['Library'],
      summary: 'Gets libraries for the given user that you also have access to',
      operationId: 'getApiLibraryUserLibraries',
    },
  })
  .get('/api/Library/jump-bar', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLibraryJumpBarQuery,
    response: { 200: ApiModel.getApiLibraryJumpBarResponse200 },
    detail: {
      tags: ['Library'],
      summary: 'For a given library, generate the jump bar information',
      operationId: 'getApiLibraryJumpBar',
    },
  })
  .post('/api/Library/grant-access', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLibraryForUserDto',
    response: { 200: 'MemberDto' },
    detail: {
      tags: ['Library'],
      summary: 'Grants a user account access to a Library',
      operationId: 'postApiLibraryGrantAccess',
    },
  })
  .post('/api/Library/scan', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiLibraryScanQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Scans a given library for file changes.',
      operationId: 'postApiLibraryScan',
    },
  })
  .post('/api/Library/folder-watch/retry', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiLibraryFolderWatchRetryQuery,
    response: { 200: 'FolderWatchStatusDto' },
    detail: {
      tags: ['Library'],
      summary: 'Watches the library again after its watcher missed a change or kept failing',
      operationId: 'postApiLibraryFolderWatchRetry',
    },
  })
  .get('/api/Library/watch-status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLibraryWatchStatusQuery,
    response: { 200: 'FolderWatchStatusDto' },
    detail: {
      tags: ['Library'],
      summary: 'How the library notices changes now and why',
      operationId: 'getApiLibraryWatchStatus',
    },
  })
  .post('/api/Library/scan-multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkActionDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Enqueues a bunch of library scans',
      operationId: 'postApiLibraryScanMultiple',
    },
  })
  .post('/api/Library/scan-all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiLibraryScanAllQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Library'],
      summary:
        'Scans a given library for file changes. If another scan task is in progress, will reschedule the invocation for 3 hours in future.',
      operationId: 'postApiLibraryScanAll',
    },
  })
  .post('/api/Library/refresh-metadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiLibraryRefreshMetadataQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Library'], operationId: 'postApiLibraryRefreshMetadata' },
  })
  .post('/api/Library/refresh-metadata-multiple', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiLibraryRefreshMetadataMultipleQuery,
    body: 'BulkActionDto',
    response: { 200: t.Void() },
    detail: { tags: ['Library'], operationId: 'postApiLibraryRefreshMetadataMultiple' },
  })
  .post('/api/Library/copy-settings-from', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CopySettingsFromLibraryDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Copy the library settings (adv tab + optional type) to a set of other libraries.',
      operationId: 'postApiLibraryCopySettingsFrom',
    },
  })
  .post('/api/Library/scan-folder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScanFolderDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Library'],
      summary:
        'Given a valid path, will invoke either a Scan Series or Scan Library. If the folder does not exist within Kavita, the request will be ignored',
      operationId: 'postApiLibraryScanFolder',
    },
  })
  .delete('/api/Library/delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiLibraryDeleteQuery,
    response: { 200: ApiModel.deleteApiLibraryDeleteResponse200 },
    detail: {
      tags: ['Library'],
      summary: 'Deletes the library and all series within it.',
      description: 'This does not touch any files',
      operationId: 'deleteApiLibraryDelete',
    },
  })
  .delete('/api/Library/delete-multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.deleteApiLibraryDeleteMultipleBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Deletes multiple libraries and all series within it.',
      description: 'This does not touch any files',
      operationId: 'deleteApiLibraryDeleteMultiple',
    },
  })
  .get('/api/Library/name-exists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLibraryNameExistsQuery,
    response: { 200: ApiModel.getApiLibraryNameExistsResponse200 },
    detail: {
      tags: ['Library'],
      summary: 'Checks if the library name exists or not',
      operationId: 'getApiLibraryNameExists',
    },
  })
  .post('/api/Library/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLibraryDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Updates an existing Library with new name, folders, and/or type.',
      description: 'Any folder or type change will invoke a scan.',
      operationId: 'postApiLibraryUpdate',
    },
  })
  .get('/api/Library/metadata-providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLibraryMetadataProvidersQuery,
    response: { 200: ApiModel.getApiLibraryMetadataProvidersResponse200 },
    detail: {
      tags: ['Library'],
      summary:
        'Return all Kavita.Models.Entities.Enums.MetadataProviders that are supported by the given Kavita.Models.Entities.Enums.LibraryType"/>',
      operationId: 'getApiLibraryMetadataProviders',
    },
  })
  .get('/api/Library/metadata-enabled-libraries', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiLibraryMetadataEnabledLibrariesResponse200 },
    detail: {
      tags: ['Library'],
      summary: 'Kavita.Models.Entities.Enums.LibraryType with KavitaPlus metadata support',
      operationId: 'getApiLibraryMetadataEnabledLibraries',
    },
  })
  .get('/api/Library/scrobble-enabled-libraries', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiLibraryScrobbleEnabledLibrariesResponse200 },
    detail: {
      tags: ['Library'],
      summary: 'Kavita.Models.Entities.Enums.LibraryType with KavitaPlus scrobble support',
      operationId: 'getApiLibraryScrobbleEnabledLibraries',
    },
  })
  .get('/api/Library/type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLibraryTypeQuery,
    response: { 200: 'LibraryType' },
    detail: {
      tags: ['Library'],
      summary: 'Returns the type of the underlying library',
      operationId: 'getApiLibraryType',
    },
  })
  .get('/api/License/valid-license', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLicenseValidLicenseQuery,
    response: { 200: ApiModel.getApiLicenseValidLicenseResponse200 },
    detail: {
      tags: ['License'],
      summary: "Checks if the user's license is valid or not",
      operationId: 'getApiLicenseValidLicense',
    },
  })
  .get('/api/License/has-license', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiLicenseHasLicenseResponse200 },
    detail: {
      tags: ['License'],
      summary:
        'Has any license registered with the instance. Does not validate against Kavita+ API',
      operationId: 'getApiLicenseHasLicense',
    },
  })
  .get('/api/License/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLicenseInfoQuery,
    response: { 200: 'LicenseInfoDto' },
    detail: {
      tags: ['License'],
      summary: 'Asks Kavita+ for the latest license info',
      operationId: 'getApiLicenseInfo',
    },
  })
  .post('/api/License', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLicenseDto',
    response: { 200: 'KavitaPlusRegisterResultDto' },
    detail: {
      tags: ['License'],
      summary: 'Updates server license',
      description: 'Caches the result when successful',
      operationId: 'postApiLicense',
    },
  })
  .delete('/api/License', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['License'],
      summary: 'Remove the Kavita+ License on the Server',
      operationId: 'deleteApiLicense',
    },
  })
  .post('/api/License/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLicenseDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['License'],
      summary: 'Break the registration between Kavita+ and this instance',
      operationId: 'postApiLicenseReset',
    },
  })
  .post('/api/License/resend-license', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.postApiLicenseResendLicenseResponse200 },
    detail: {
      tags: ['License'],
      summary: 'Resend the welcome email to the user',
      operationId: 'postApiLicenseResendLicense',
    },
  })
  .get('/api/License/provider-health', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiLicenseProviderHealthQuery,
    response: { 200: ApiModel.getApiLicenseProviderHealthResponse200 },
    detail: {
      tags: ['License'],
      summary:
        'Provides a 15 min snapshot of Kavita+ Providers (Hardcover, AniList, MangaBaka, etc.) API health.\nKavita caches every 45 mins.',
      operationId: 'getApiLicenseProviderHealth',
    },
  })
  .get('/api/License/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'KavitaPlusLicenseUsageDto' },
    detail: {
      tags: ['License'],
      summary: 'Providers how many interactions this license has had with Kavita+ over a lifetime',
      operationId: 'getApiLicenseStats',
    },
  })
  .delete('/api/License/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CancelKavitaPlusLicenseDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['License'],
      summary:
        'Cancels the active Kavita+ Subscription tied to this server. License will elapse at end of billing period.',
      operationId: 'deleteApiLicenseCancel',
    },
  })
  .get('/api/License/products', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiLicenseProductsResponse200 },
    detail: {
      tags: ['License'],
      summary:
        'Returns the available Kavita+ products (billing interval and list price) the renew flow can select.',
      operationId: 'getApiLicenseProducts',
    },
  })
  .post('/api/License/renew', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RenewKavitaPlusLicenseDto',
    response: { 200: ApiModel.postApiLicenseRenewResponse200 },
    detail: {
      tags: ['License'],
      summary:
        'Renews the subscription on the given billing interval and returns the Stripe Checkout (Pay Now) URL the customer visits to pay.',
      operationId: 'postApiLicenseRenew',
    },
  })
  .post('/api/License/change-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangeEmailOnLicenseDto',
    response: { 200: ApiModel.postApiLicenseChangeEmailResponse200 },
    detail: {
      tags: ['License'],
      summary:
        'Change email on Kavita+ License/Stripe - Sends a confirmation email on Kavita+ side. No-op for server.',
      operationId: 'postApiLicenseChangeEmail',
    },
  })
  .get('/api/Locale', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiLocaleResponse200 },
    detail: {
      tags: ['Locale'],
      summary: 'Returns all applicable locales on the server',
      description: 'This can be cached as it will not change per version.',
      operationId: 'getApiLocale',
    },
  })
  .post('/api/Manage/series-metadata', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiManageSeriesMetadataQuery,
    body: 'ManageMatchFilterDto',
    response: { 200: ApiModel.postApiManageSeriesMetadataResponse200 },
    detail: {
      tags: ['Manage'],
      summary:
        'Returns a list of all Series that is Kavita+ applicable to metadata match and the status of it',
      operationId: 'postApiManageSeriesMetadata',
    },
  })
  .get('/api/Manage/matched-series-counts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MatchedExternalSeriesCountDto' },
    detail: {
      tags: ['Manage'],
      summary: 'Returns high level counts for matched series page',
      operationId: 'getApiManageMatchedSeriesCounts',
    },
  })
  .get('/api/Metadata/genres', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataGenresQuery,
    response: { 200: ApiModel.getApiMetadataGenresResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Fetches genres from the instance',
      operationId: 'getApiMetadataGenres',
    },
  })
  .post('/api/Metadata/genres-with-counts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserParams',
    response: { 200: ApiModel.postApiMetadataGenresWithCountsResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Returns a list of Genres with counts for counts when Genre is on Series/Chapter',
      operationId: 'postApiMetadataGenresWithCounts',
    },
  })
  .get('/api/Metadata/people-by-role', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataPeopleByRoleQuery,
    response: { 200: ApiModel.getApiMetadataPeopleByRoleResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Fetches people from the instance by role',
      operationId: 'getApiMetadataPeopleByRole',
    },
  })
  .get('/api/Metadata/people', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataPeopleQuery,
    response: { 200: ApiModel.getApiMetadataPeopleResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Fetches people from the instance',
      operationId: 'getApiMetadataPeople',
    },
  })
  .get('/api/Metadata/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataTagsQuery,
    response: { 200: ApiModel.getApiMetadataTagsResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Fetches all tags from the instance',
      operationId: 'getApiMetadataTags',
    },
  })
  .get('/api/Metadata/readinglist-tags', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiMetadataReadinglistTagsResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Fetches Reading List Tags from the instance',
      operationId: 'getApiMetadataReadinglistTags',
    },
  })
  .post('/api/Metadata/tags-with-counts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserParams',
    response: { 200: ApiModel.postApiMetadataTagsWithCountsResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Returns a list of Tags with counts for counts when Tag is on Series/Chapter',
      operationId: 'postApiMetadataTagsWithCounts',
    },
  })
  .get('/api/Metadata/age-ratings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataAgeRatingsQuery,
    response: { 200: ApiModel.getApiMetadataAgeRatingsResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Fetches all age ratings from the instance',
      description: 'This API is cached for 1 hour, varying by libraryIds',
      operationId: 'getApiMetadataAgeRatings',
    },
  })
  .get('/api/Metadata/publication-status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataPublicationStatusQuery,
    response: { 200: ApiModel.getApiMetadataPublicationStatusResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: "Fetches all publication status' from the instance",
      description: 'This API is cached for 1 hour, varying by libraryIds',
      operationId: 'getApiMetadataPublicationStatus',
    },
  })
  .get('/api/Metadata/languages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataLanguagesQuery,
    response: { 200: ApiModel.getApiMetadataLanguagesResponse200 },
    detail: {
      tags: ['Metadata'],
      summary:
        'Fetches all age languages from the libraries passed (or if none passed, all in the server)',
      description:
        'This does not perform RBS for the user if they have Library access due to the non-sensitive nature of languages',
      operationId: 'getApiMetadataLanguages',
    },
  })
  .get('/api/Metadata/all-languages', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiMetadataAllLanguagesResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Returns all languages Kavita can accept',
      operationId: 'getApiMetadataAllLanguages',
    },
  })
  .get('/api/Metadata/all-bcp47-languages', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiMetadataAllBcp47LanguagesResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Returns a list of all BCP47 Languages. `IsoCode` stores the BCP47 code',
      operationId: 'getApiMetadataAllBcp47Languages',
    },
  })
  .get('/api/Metadata/language-title', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataLanguageTitleQuery,
    response: { 200: ApiModel.getApiMetadataLanguageTitleResponse200 },
    detail: {
      tags: ['Metadata'],
      summary: 'Given a language code returns the display name',
      operationId: 'getApiMetadataLanguageTitle',
    },
  })
  .get('/api/Metadata/series-detail-plus', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMetadataSeriesDetailPlusQuery,
    response: { 200: 'SeriesDetailPlusDto' },
    detail: {
      tags: ['Metadata'],
      summary: 'Fetches the details needed from Kavita+ for Series Detail page',
      description: 'This will hit upstream K+ if the data in local db is 2 weeks old',
      operationId: 'getApiMetadataSeriesDetailPlus',
    },
  })
  .get('/api/OAuth/start', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiOAuthStartQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['OAuth'],
      summary: 'Start the OAuth flow for the given upstream, redirect (302!) to KavitaPlus',
      operationId: 'getApiOAuthStart',
    },
  })
  .get('/api/OAuth/callback', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiOAuthCallbackQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['OAuth'],
      summary: 'Callback from KavitaPlus.',
      operationId: 'getApiOAuthCallback',
    },
  })
  .get('/api/Opds/:apiKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: "Returns the Catalogue for Kavita's OPDS Service",
      operationId: 'getApiOpdsByApiKey',
    },
  })
  .post('/api/Opds/:apiKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOpdsByApiKeyParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: "Returns the Catalogue for Kavita's OPDS Service",
      operationId: 'postApiOpdsByApiKey',
    },
  })
  .get('/api/Opds/:apiKey/smart-filters/:filterId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeySmartFiltersByFilterIdParams,
    query: ApiModel.getApiOpdsByApiKeySmartFiltersByFilterIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: "Get the User's Smart Filter - Supports Pagination",
      description:
        'Smart filters have different entity types, this will resolve to the underlying entity',
      operationId: 'getApiOpdsByApiKeySmartFiltersByFilterId',
    },
  })
  .get('/api/Opds/:apiKey/smart-filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeySmartFiltersParams,
    query: ApiModel.getApiOpdsByApiKeySmartFiltersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: "Get the User's Smart Filters (Dashboard Context) - Supports Pagination",
      operationId: 'getApiOpdsByApiKeySmartFilters',
    },
  })
  .get('/api/Opds/:apiKey/libraries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyLibrariesParams,
    query: ApiModel.getApiOpdsByApiKeyLibrariesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: "Get the User's Libraries - No Pagination Support",
      operationId: 'getApiOpdsByApiKeyLibraries',
    },
  })
  .get('/api/Opds/:apiKey/want-to-read', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyWantToReadParams,
    query: ApiModel.getApiOpdsByApiKeyWantToReadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: "Get the User's Want to Read list - Supports Pagination",
      operationId: 'getApiOpdsByApiKeyWantToRead',
    },
  })
  .get('/api/Opds/:apiKey/collections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyCollectionsParams,
    query: ApiModel.getApiOpdsByApiKeyCollectionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'Get all Collections - Supports Pagination',
      operationId: 'getApiOpdsByApiKeyCollections',
    },
  })
  .get('/api/Opds/:apiKey/collections/:collectionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyCollectionsByCollectionIdParams,
    query: ApiModel.getApiOpdsByApiKeyCollectionsByCollectionIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'Get Series for a given Collection - Supports Pagination',
      operationId: 'getApiOpdsByApiKeyCollectionsByCollectionId',
    },
  })
  .get('/api/Opds/:apiKey/reading-list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyReadingListParams,
    query: ApiModel.getApiOpdsByApiKeyReadingListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: "Get a User's Reading Lists - Supports Pagination",
      operationId: 'getApiOpdsByApiKeyReadingList',
    },
  })
  .get('/api/Opds/:apiKey/reading-list/:readingListId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyReadingListByReadingListIdParams,
    query: ApiModel.getApiOpdsByApiKeyReadingListByReadingListIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'Returns individual items (chapters) from Reading List by ID - Supports Pagination',
      operationId: 'getApiOpdsByApiKeyReadingListByReadingListId',
    },
  })
  .get('/api/Opds/:apiKey/libraries/:libraryId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyLibrariesByLibraryIdParams,
    query: ApiModel.getApiOpdsByApiKeyLibrariesByLibraryIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'Returns Series from the Library - Supports Pagination',
      operationId: 'getApiOpdsByApiKeyLibrariesByLibraryId',
    },
  })
  .get('/api/Opds/:apiKey/recently-added', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyRecentlyAddedParams,
    query: ApiModel.getApiOpdsByApiKeyRecentlyAddedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'Returns Recently Added (Dashboard Feed) - Supports Pagination',
      operationId: 'getApiOpdsByApiKeyRecentlyAdded',
    },
  })
  .get('/api/Opds/:apiKey/recently-updated', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyRecentlyUpdatedParams,
    query: ApiModel.getApiOpdsByApiKeyRecentlyUpdatedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary:
        'Get the Recently Updated Series (Dashboard) - Pagination available, total pages will not be filled due to underlying implementation',
      operationId: 'getApiOpdsByApiKeyRecentlyUpdated',
    },
  })
  .get('/api/Opds/:apiKey/on-deck', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyOnDeckParams,
    query: ApiModel.getApiOpdsByApiKeyOnDeckQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'Get the On Deck (Dashboard) - Supports Pagination',
      operationId: 'getApiOpdsByApiKeyOnDeck',
    },
  })
  .get('/api/Opds/:apiKey/series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeySeriesParams,
    query: ApiModel.getApiOpdsByApiKeySeriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'OPDS Search endpoint',
      operationId: 'getApiOpdsByApiKeySeries',
    },
  })
  .get('/api/Opds/:apiKey/search', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeySearchParams,
    response: { 200: t.Void() },
    detail: { tags: ['Opds'], operationId: 'getApiOpdsByApiKeySearch' },
  })
  .get('/api/Opds/:apiKey/series/:seriesId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeySeriesBySeriesIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'Returns the items within a Series (Series Detail)',
      operationId: 'getApiOpdsByApiKeySeriesBySeriesId',
    },
  })
  .get('/api/Opds/:apiKey/series/:seriesId/volume/:volumeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'Returns items for a given Volume',
      operationId: 'getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeId',
    },
  })
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId/chapter/:chapterId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeIdChapterByChapterIdParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Opds'],
        summary: 'Gets items for a given Chapter',
        operationId: 'getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeIdChapterByChapterId',
      },
    },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId/chapter/:chapterId/download/:filename',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeIdChapterByChapterIdDownloadByFilenameParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Opds'],
        summary: 'Downloads a file (user must have download permission)',
        operationId:
          'getApiOpdsByApiKeySeriesBySeriesIdVolumeByVolumeIdChapterByChapterIdDownloadByFilename',
      },
    },
  )
  .get('/api/Opds/:apiKey/image', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyImageParams,
    query: ApiModel.getApiOpdsByApiKeyImageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Opds'],
      summary: 'This returns a streamed image following OPDS-PS v1.2',
      operationId: 'getApiOpdsByApiKeyImage',
    },
  })
  .get('/api/Opds/:apiKey/favicon', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOpdsByApiKeyFaviconParams,
    response: { 200: t.Void() },
    detail: { tags: ['Opds'], operationId: 'getApiOpdsByApiKeyFavicon' },
  })
  .post('/api/Panels/save-progress', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiPanelsSaveProgressQuery,
    body: 'ProgressDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Panels'],
      summary:
        'Saves the progress of a given chapter. This will generate a reading session with the estimated time from the\nlast progress till the current',
      operationId: 'postApiPanelsSaveProgress',
    },
  })
  .get('/api/Panels/get-progress', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPanelsGetProgressQuery,
    response: { 200: 'ProgressDto' },
    detail: {
      tags: ['Panels'],
      summary: 'Gets the Progress of a given chapter',
      operationId: 'getApiPanelsGetProgress',
    },
  })
  .get('/api/Person', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPersonQuery,
    response: { 200: 'PersonDto' },
    detail: { tags: ['Person'], operationId: 'getApiPerson' },
  })
  .get('/api/Person/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPersonSearchQuery,
    response: { 200: ApiModel.getApiPersonSearchResponse200 },
    detail: {
      tags: ['Person'],
      summary: 'Find a person by name or alias against a query string',
      operationId: 'getApiPersonSearch',
    },
  })
  .get('/api/Person/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPersonRolesQuery,
    response: { 200: ApiModel.getApiPersonRolesResponse200 },
    detail: {
      tags: ['Person'],
      summary: 'Returns all roles for a Person',
      operationId: 'getApiPersonRoles',
    },
  })
  .post('/api/Person/all', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiPersonAllQuery,
    body: 'PersonFilterDto',
    response: { 200: ApiModel.postApiPersonAllResponse200 },
    detail: {
      tags: ['Person'],
      summary: 'Returns a list of authors and artists for browsing',
      operationId: 'postApiPersonAll',
    },
  })
  .post('/api/Person/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdatePersonDto',
    response: { 200: 'PersonDto' },
    detail: { tags: ['Person'], summary: 'Updates the Person', operationId: 'postApiPersonUpdate' },
  })
  .get('/api/Person/coversdb-image', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPersonCoversdbImageQuery,
    response: { 200: ApiModel.getApiPersonCoversdbImageResponse200 },
    detail: {
      tags: ['Person'],
      summary:
        'Returns the CoversDB image url for a Person, if one can be matched. Does not apply the cover.',
      operationId: 'getApiPersonCoversdbImage',
    },
  })
  .get('/api/Person/series-known-for', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPersonSeriesKnownForQuery,
    response: { 200: ApiModel.getApiPersonSeriesKnownForResponse200 },
    detail: {
      tags: ['Person'],
      summary:
        'Returns the top 20 series that the "person" is known for. This will use Average Rating when applicable (Kavita+ field), else it\'s a random sort',
      operationId: 'getApiPersonSeriesKnownFor',
    },
  })
  .get('/api/Person/chapters-by-role', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPersonChaptersByRoleQuery,
    response: { 200: ApiModel.getApiPersonChaptersByRoleResponse200 },
    detail: {
      tags: ['Person'],
      summary: 'Returns all individual chapters by role. Limited to 20 results.',
      operationId: 'getApiPersonChaptersByRole',
    },
  })
  .post('/api/Person/merge', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PersonMergeDto',
    response: { 200: 'PersonDto' },
    detail: {
      tags: ['Person'],
      summary: 'Merges Persons into one, this action is irreversible',
      operationId: 'postApiPersonMerge',
    },
  })
  .post('/api/Person/valid-alias', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PersonAliasCheckDto',
    response: { 200: ApiModel.postApiPersonValidAliasResponse200 },
    detail: {
      tags: ['Person'],
      summary:
        'Ensure the alias is valid to be added. For example, the alias cannot be on another person or be the same as the current person name/alias.',
      operationId: 'postApiPersonValidAlias',
    },
  })
  .post('/api/Plugin/authenticate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiPluginAuthenticateQuery,
    response: { 200: 'UserDto' },
    detail: {
      tags: ['Plugin'],
      summary:
        'Authenticate with the Server given an auth key. This will log you in by returning the user object and the JWT token.',
      description:
        'This API is not fully built out and may require more information in later releases',
      operationId: 'postApiPluginAuthenticate',
    },
  })
  .get('/api/Plugin/version', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPluginVersionQuery,
    response: { 200: ApiModel.getApiPluginVersionResponse200 },
    detail: {
      tags: ['Plugin'],
      summary: 'Returns the version of the Kavita install',
      description: 'This will log unauthorized requests to Security log',
      operationId: 'getApiPluginVersion',
    },
  })
  .get('/api/Plugin/authkey-expires', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AuthKeyExpiresAtDto' },
    detail: {
      tags: ['Plugin'],
      summary: 'Returns the expiration (UTC) of the authenticated Auth key (or null if none set)',
      description: 'Will always return null if the Auth Key does not belong to this account',
      operationId: 'getApiPluginAuthkeyExpires',
    },
  })
  .get('/api/Plugin/parse', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPluginParseQuery,
    response: { 200: 'ParseResultDto' },
    detail: {
      tags: ['Plugin'],
      summary:
        'Parse a string and return Parsed information from it. Does not support any directory fallback parsing',
      operationId: 'getApiPluginParse',
    },
  })
  .post('/api/Plugin/parse-bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ParseBulkRequestDto',
    response: { 200: 'ParseBulkResponseDto' },
    detail: { tags: ['Plugin'], operationId: 'postApiPluginParseBulk' },
  })
  .post('/api/Rating/series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateRatingDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Rating'],
      summary: "Update the users' rating of the given series",
      operationId: 'postApiRatingSeries',
    },
  })
  .post('/api/Rating/chapter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateRatingDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Rating'],
      summary: "Update the users' rating of the given chapter",
      operationId: 'postApiRatingChapter',
    },
  })
  .get('/api/Rating/overall-series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRatingOverallSeriesQuery,
    response: { 200: 'RatingDto' },
    detail: {
      tags: ['Rating'],
      summary: 'Overall rating from all Kavita users for a given Series',
      description: 'If the authenticated user is the only user to have rated the series, returns 0',
      operationId: 'getApiRatingOverallSeries',
    },
  })
  .get('/api/Rating/overall-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRatingOverallChapterQuery,
    response: { 200: 'RatingDto' },
    detail: {
      tags: ['Rating'],
      summary: 'Overall rating from all Kavita users for a given Chapter',
      description:
        'If the authenticated user is the only user to have rated the chapter, returns 0',
      operationId: 'getApiRatingOverallChapter',
    },
  })
  .get('/api/Reader/pdf', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderPdfQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Returns the PDF for the chapterId.',
      operationId: 'getApiReaderPdf',
    },
  })
  .get('/api/Reader/image', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderImageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Returns an image for a given chapter. Will perform bounding checks',
      description: 'This will cache the chapter images for reading',
      operationId: 'getApiReaderImage',
    },
  })
  .get('/api/Reader/thumbnail', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderThumbnailQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Returns a thumbnail for the given page number',
      operationId: 'getApiReaderThumbnail',
    },
  })
  .get('/api/Reader/bookmark-image', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderBookmarkImageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary:
        'Returns an image for a given bookmark series. Side effect: This will cache the bookmark images for reading.',
      description: 'We must use api key as bookmarks could be leaked to other users via the API',
      operationId: 'getApiReaderBookmarkImage',
    },
  })
  .get('/api/Reader/file-dimensions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderFileDimensionsQuery,
    response: { 200: ApiModel.getApiReaderFileDimensionsResponse200 },
    detail: {
      tags: ['Reader'],
      summary:
        'Returns the file dimensions for all pages in a chapter. If the underlying chapter is PDF, use extractPDF to unpack as images.',
      description:
        'This has a side effect of caching the images.\n            This will only be populated on archive filetypes and not in bookmark mode',
      operationId: 'getApiReaderFileDimensions',
    },
  })
  .get('/api/Reader/chapter-info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderChapterInfoQuery,
    response: { 200: 'ChapterInfoDto' },
    detail: {
      tags: ['Reader'],
      summary:
        'Returns various information about a Chapter. Side effect: This will cache the chapter images for reading.',
      description:
        'This is generally the first call when attempting to read to allow pre-generation of assets needed for reading',
      operationId: 'getApiReaderChapterInfo',
    },
  })
  .get('/api/Reader/bookmark-info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderBookmarkInfoQuery,
    response: { 200: 'BookmarkInfoDto' },
    detail: {
      tags: ['Reader'],
      summary:
        'Returns various information about all bookmark files for a Series. Side effect: This will cache the bookmark images for reading.',
      operationId: 'getApiReaderBookmarkInfo',
    },
  })
  .post('/api/Reader/mark-chapter-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkChapterReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Mark a single chapter as read',
      operationId: 'postApiReaderMarkChapterRead',
    },
  })
  .post('/api/Reader/mark-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary:
        'Marks a Series as read. All volumes and chapters will be marked as read during this process.',
      operationId: 'postApiReaderMarkRead',
    },
  })
  .post('/api/Reader/mark-unread', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary:
        'Marks a Series as Unread. All volumes and chapters will be marked as unread during this process.',
      operationId: 'postApiReaderMarkUnread',
    },
  })
  .post('/api/Reader/mark-volume-unread', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkVolumeReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Marks all chapters within a volume as unread',
      operationId: 'postApiReaderMarkVolumeUnread',
    },
  })
  .post('/api/Reader/mark-volume-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkVolumeReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Marks all chapters within a volume as Read',
      operationId: 'postApiReaderMarkVolumeRead',
    },
  })
  .post('/api/Reader/mark-multiple-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkVolumesReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary:
        'Marks all chapters within a list of volumes as Read. All volumes must belong to the same Series.',
      operationId: 'postApiReaderMarkMultipleRead',
    },
  })
  .post('/api/Reader/mark-multiple-unread', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkVolumesReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary:
        'Marks all chapters within a list of volumes as Unread. All volumes must belong to the same Series.',
      operationId: 'postApiReaderMarkMultipleUnread',
    },
  })
  .post('/api/Reader/mark-multiple-series-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkMultipleSeriesAsReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Marks all chapters within a list of series as Read.',
      operationId: 'postApiReaderMarkMultipleSeriesRead',
    },
  })
  .post('/api/Reader/mark-multiple-series-unread', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkMultipleSeriesAsReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Marks all chapters within a list of series as Unread.',
      operationId: 'postApiReaderMarkMultipleSeriesUnread',
    },
  })
  .get('/api/Reader/get-progress', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderGetProgressQuery,
    response: { 200: 'ProgressDto' },
    detail: {
      tags: ['Reader'],
      summary: 'Returns Progress (page number) for a chapter for the logged in user',
      operationId: 'getApiReaderGetProgress',
    },
  })
  .post('/api/Reader/progress', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProgressDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Save page against Chapter for authenticated user',
      operationId: 'postApiReaderProgress',
    },
  })
  .get('/api/Reader/continue-point', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderContinuePointQuery,
    response: { 200: 'ChapterDto' },
    detail: {
      tags: ['Reader'],
      summary:
        'Continue point is the chapter which you should start reading again from. If there is no progress on a series, then the first chapter will be returned (non-special unless only specials).\nOtherwise, loop through the chapters and volumes in order to find the next chapter which has progress.',
      operationId: 'getApiReaderContinuePoint',
    },
  })
  .get('/api/Reader/has-progress', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderHasProgressQuery,
    response: { 200: ApiModel.getApiReaderHasProgressResponse200 },
    detail: {
      tags: ['Reader'],
      summary: 'Returns if the user has reading progress on the Series',
      operationId: 'getApiReaderHasProgress',
    },
  })
  .get('/api/Reader/chapter-bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderChapterBookmarksQuery,
    response: { 200: ApiModel.getApiReaderChapterBookmarksResponse200 },
    detail: {
      tags: ['Reader'],
      summary: 'Returns a list of bookmarked pages for a given Chapter',
      operationId: 'getApiReaderChapterBookmarks',
    },
  })
  .post('/api/Reader/all-bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesFilterV2Dto',
    response: { 200: ApiModel.postApiReaderAllBookmarksResponse200 },
    detail: {
      tags: ['Reader'],
      summary: 'Returns a list of all bookmarked pages for a User',
      operationId: 'postApiReaderAllBookmarks',
    },
  })
  .post('/api/Reader/remove-bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RemoveBookmarkForSeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Removes all bookmarks for all chapters linked to a Series',
      operationId: 'postApiReaderRemoveBookmarks',
    },
  })
  .post('/api/Reader/bulk-remove-bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkRemoveBookmarkForSeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Removes all bookmarks for all chapters linked to a Series',
      operationId: 'postApiReaderBulkRemoveBookmarks',
    },
  })
  .get('/api/Reader/volume-bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderVolumeBookmarksQuery,
    response: { 200: ApiModel.getApiReaderVolumeBookmarksResponse200 },
    detail: {
      tags: ['Reader'],
      summary: 'Returns all bookmarked pages for a given volume',
      operationId: 'getApiReaderVolumeBookmarks',
    },
  })
  .get('/api/Reader/series-bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderSeriesBookmarksQuery,
    response: { 200: ApiModel.getApiReaderSeriesBookmarksResponse200 },
    detail: {
      tags: ['Reader'],
      summary: 'Returns all bookmarked pages for a given series',
      operationId: 'getApiReaderSeriesBookmarks',
    },
  })
  .post('/api/Reader/bookmark', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookmarkDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Bookmarks a page against a Chapter',
      description: 'This has a side effect of caching the chapter files to disk',
      operationId: 'postApiReaderBookmark',
    },
  })
  .post('/api/Reader/unbookmark', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookmarkDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Removes a bookmarked page for a Chapter',
      operationId: 'postApiReaderUnbookmark',
    },
  })
  .get('/api/Reader/next-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderNextChapterQuery,
    response: { 200: ApiModel.getApiReaderNextChapterResponse200 },
    detail: {
      tags: ['Reader'],
      summary: 'Returns the next logical chapter from the series.',
      operationId: 'getApiReaderNextChapter',
    },
  })
  .get('/api/Reader/prev-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderPrevChapterQuery,
    response: { 200: ApiModel.getApiReaderPrevChapterResponse200 },
    detail: {
      tags: ['Reader'],
      summary: 'Returns the previous logical chapter from the series.',
      operationId: 'getApiReaderPrevChapter',
    },
  })
  .get('/api/Reader/time-left', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderTimeLeftQuery,
    response: { 200: 'HourEstimateRangeDto' },
    detail: {
      tags: ['Reader'],
      summary:
        'For the current user, returns an estimate on how long it would take to finish reading the series.',
      description:
        'For Epubs, this does not check words inside a chapter due to overhead so may not work in all cases.',
      operationId: 'getApiReaderTimeLeft',
    },
  })
  .get('/api/Reader/time-left-for-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderTimeLeftForChapterQuery,
    response: { 200: 'HourEstimateRangeDto' },
    detail: {
      tags: ['Reader'],
      summary:
        'For the current user, returns an estimate on how long it would take to finish reading the chapter.',
      description:
        'For Epubs, this does not check words inside a chapter due to overhead so may not work in all cases.',
      operationId: 'getApiReaderTimeLeftForChapter',
    },
  })
  .get('/api/Reader/ptoc', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderPtocQuery,
    response: { 200: ApiModel.getApiReaderPtocResponse200 },
    detail: {
      tags: ['Reader'],
      summary: "Returns the user's personal table of contents for the given chapter",
      operationId: 'getApiReaderPtoc',
    },
  })
  .delete('/api/Reader/ptoc', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiReaderPtocQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: "Deletes the user's personal table of content for the given chapter",
      operationId: 'deleteApiReaderPtoc',
    },
  })
  .post('/api/Reader/create-ptoc', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePersonalToCDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Reader'],
      summary: 'Create a new personal table of content entry for a given chapter',
      description: 'The title and page number must be unique to that book',
      operationId: 'postApiReaderCreatePtoc',
    },
  })
  .get('/api/Reader/prompt-reread/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderPromptRereadSeriesQuery,
    response: { 200: 'RereadDto' },
    detail: {
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given series',
      operationId: 'getApiReaderPromptRereadSeries',
    },
  })
  .get('/api/Reader/prompt-reread/volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderPromptRereadVolumeQuery,
    response: { 200: 'RereadDto' },
    detail: {
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given volume',
      operationId: 'getApiReaderPromptRereadVolume',
    },
  })
  .get('/api/Reader/prompt-reread/chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderPromptRereadChapterQuery,
    response: { 200: 'RereadDto' },
    detail: {
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given chapter',
      operationId: 'getApiReaderPromptRereadChapter',
    },
  })
  .get('/api/Reader/first-progress-date', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReaderFirstProgressDateQuery,
    response: { 200: ApiModel.getApiReaderFirstProgressDateResponse200 },
    detail: { tags: ['Reader'], operationId: 'getApiReaderFirstProgressDate' },
  })
  .get('/api/ReadingList', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListQuery,
    response: { 200: 'ReadingListDto' },
    detail: {
      tags: ['ReadingList'],
      summary: 'Fetches a single Reading List',
      operationId: 'getApiReadingList',
    },
  })
  .delete('/api/ReadingList', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiReadingListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Deletes a reading list',
      operationId: 'deleteApiReadingList',
    },
  })
  .post('/api/ReadingList/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingListListsQuery,
    response: { 200: ApiModel.postApiReadingListListsResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary: 'Returns reading lists (paginated) for a given user.',
      operationId: 'postApiReadingListLists',
    },
  })
  .post('/api/ReadingList/all', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingListAllQuery,
    body: 'ReadingListFilterDto',
    response: { 200: ApiModel.postApiReadingListAllResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary: 'Returns reading lists (paginated) for a given user.',
      operationId: 'postApiReadingListAll',
    },
  })
  .get('/api/ReadingList/lists-for-series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListListsForSeriesQuery,
    response: { 200: ApiModel.getApiReadingListListsForSeriesResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary: 'Returns all Reading Lists the user has access to that the given series within it.',
      operationId: 'getApiReadingListListsForSeries',
    },
  })
  .get('/api/ReadingList/lists-for-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListListsForChapterQuery,
    response: { 200: ApiModel.getApiReadingListListsForChapterResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary:
        'Returns all Reading Lists the user has access to that has the given chapter within it.',
      operationId: 'getApiReadingListListsForChapter',
    },
  })
  .get('/api/ReadingList/items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListItemsQuery,
    response: { 200: ApiModel.getApiReadingListItemsResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary:
        'Fetches all reading list items for a given list including rich metadata around series, volume, chapters, and progress',
      description: 'This call is expensive',
      operationId: 'getApiReadingListItems',
    },
  })
  .post('/api/ReadingList/update-position', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateReadingListPosition',
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Updates an items position',
      operationId: 'postApiReadingListUpdatePosition',
    },
  })
  .post('/api/ReadingList/delete-item', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateReadingListPosition',
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Deletes a list item from the list. Item orders will update as a result.',
      operationId: 'postApiReadingListDeleteItem',
    },
  })
  .post('/api/ReadingList/remove-read', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingListRemoveReadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Removes all entries that are fully read from the reading list',
      operationId: 'postApiReadingListRemoveRead',
    },
  })
  .post('/api/ReadingList/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateReadingListDto',
    response: { 200: 'ReadingListDto' },
    detail: {
      tags: ['ReadingList'],
      summary: 'Creates a new List with a unique title. Returns the new ReadingList back',
      operationId: 'postApiReadingListCreate',
    },
  })
  .post('/api/ReadingList/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateReadingListDto',
    response: { 200: 'ReadingListDto' },
    detail: {
      tags: ['ReadingList'],
      summary: 'Update the properties (title, summary) of a reading list',
      operationId: 'postApiReadingListUpdate',
    },
  })
  .post('/api/ReadingList/update-by-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateReadingListBySeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a Series to a reading list',
      operationId: 'postApiReadingListUpdateBySeries',
    },
  })
  .post('/api/ReadingList/update-by-multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateReadingListByMultipleDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a list of volumes and chapters to a reading list',
      operationId: 'postApiReadingListUpdateByMultiple',
    },
  })
  .post('/api/ReadingList/update-by-multiple-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateReadingListByMultipleSeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a list of series to a reading list',
      operationId: 'postApiReadingListUpdateByMultipleSeries',
    },
  })
  .post('/api/ReadingList/update-by-volume', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateReadingListByVolumeDto',
    response: { 200: t.Void() },
    detail: { tags: ['ReadingList'], operationId: 'postApiReadingListUpdateByVolume' },
  })
  .post('/api/ReadingList/update-by-chapter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateReadingListByChapterDto',
    response: { 200: t.Void() },
    detail: { tags: ['ReadingList'], operationId: 'postApiReadingListUpdateByChapter' },
  })
  .get('/api/ReadingList/people', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListPeopleQuery,
    response: { 200: ApiModel.getApiReadingListPeopleResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary: 'Returns a list of a given role associated with the reading list',
      operationId: 'getApiReadingListPeople',
    },
  })
  .get('/api/ReadingList/all-people', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListAllPeopleQuery,
    response: { 200: ApiModel.getApiReadingListAllPeopleResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary: 'Returns all people in given roles for a reading list',
      operationId: 'getApiReadingListAllPeople',
    },
  })
  .get('/api/ReadingList/next-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListNextChapterQuery,
    response: { 200: ApiModel.getApiReadingListNextChapterResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary: 'Returns the next chapter within the reading list',
      operationId: 'getApiReadingListNextChapter',
    },
  })
  .get('/api/ReadingList/prev-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListPrevChapterQuery,
    response: { 200: ApiModel.getApiReadingListPrevChapterResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary: 'Returns the prev chapter within the reading list',
      operationId: 'getApiReadingListPrevChapter',
    },
  })
  .get('/api/ReadingList/name-exists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListNameExistsQuery,
    response: { 200: ApiModel.getApiReadingListNameExistsResponse200 },
    detail: {
      tags: ['ReadingList'],
      summary: 'Checks if a reading list exists with the name',
      operationId: 'getApiReadingListNameExists',
    },
  })
  .post('/api/ReadingList/promote-multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PromoteReadingListsDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary:
        "Promote/UnPromote multiple reading lists in one go. Will only update the authenticated user's reading lists and will only work if the user has promotion role",
      operationId: 'postApiReadingListPromoteMultiple',
    },
  })
  .post('/api/ReadingList/delete-multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteReadingListsDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Delete multiple reading lists in one go',
      operationId: 'postApiReadingListDeleteMultiple',
    },
  })
  .get('/api/ReadingList/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingListInfoQuery,
    response: { 200: 'ReadingListInfoDto' },
    detail: {
      tags: ['ReadingList'],
      summary: 'Returns random information about a Reading List',
      operationId: 'getApiReadingListInfo',
    },
  })
  .post('/api/ReadingList/export-as-cbl', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingListExportAsCblQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary: 'Export a Reading List to CBL format',
      operationId: 'postApiReadingListExportAsCbl',
    },
  })
  .post('/api/ReadingList/regenerate-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingListRegenerateCoverQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingList'],
      summary:
        'Regenerates the cover image for a reading list, you must own the given reading list to do this',
      operationId: 'postApiReadingListRegenerateCover',
    },
  })
  .get('/api/reading-profile/all', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiReadingProfileAllResponse200 },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Gets all non-implicit reading profiles for a user',
      operationId: 'getApiReadingProfileAll',
    },
  })
  .get('/api/reading-profile/:libraryId/:seriesId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiReadingProfileByLibraryIdBySeriesIdParams,
    query: ApiModel.getApiReadingProfileByLibraryIdBySeriesIdQuery,
    response: { 200: 'UserReadingProfileDto' },
    detail: {
      tags: ['ReadingProfile'],
      summary:
        'Returns the ReadingProfile that should be applied to the given series, walks up the tree.\nSeries -> Library -> Default',
      operationId: 'getApiReadingProfileByLibraryIdBySeriesId',
    },
  })
  .get('/api/reading-profile/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingProfileSeriesQuery,
    response: { 200: ApiModel.getApiReadingProfileSeriesResponse200 },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Returns all Reading Profiles bound to a series',
      operationId: 'getApiReadingProfileSeries',
    },
  })
  .post('/api/reading-profile/series', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingProfileSeriesQuery,
    body: 'UserReadingProfileDto',
    response: { 200: 'UserReadingProfileDto' },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Update the implicit reading profile for a series, creates one if none exists',
      description:
        'Any modification to the reader settings during reading will create an implicit profile. Use "update-parent" to save to the bound series profile.',
      operationId: 'postApiReadingProfileSeries',
    },
  })
  .get('/api/reading-profile/library', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReadingProfileLibraryQuery,
    response: { 200: ApiModel.getApiReadingProfileLibraryResponse200 },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Returns all the Reading profiles bound to the library',
      operationId: 'getApiReadingProfileLibrary',
    },
  })
  .post('/api/reading-profile/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserReadingProfileDto',
    response: { 200: 'UserReadingProfileDto' },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Creates a new reading profile for the current user',
      operationId: 'postApiReadingProfileCreate',
    },
  })
  .post('/api/reading-profile/promote', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingProfilePromoteQuery,
    response: { 200: 'UserReadingProfileDto' },
    detail: {
      tags: ['ReadingProfile'],
      summary:
        'Promotes the implicit profile to a user profile. Removes the series from other profiles',
      operationId: 'postApiReadingProfilePromote',
    },
  })
  .post('/api/reading-profile/update-parent', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingProfileUpdateParentQuery,
    body: 'UserReadingProfileDto',
    response: { 200: 'UserReadingProfileDto' },
    detail: {
      tags: ['ReadingProfile'],
      summary:
        'Updates the non-implicit reading profile for the given series, and removes implicit profiles',
      operationId: 'postApiReadingProfileUpdateParent',
    },
  })
  .post('/api/reading-profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserReadingProfileDto',
    response: { 200: 'UserReadingProfileDto' },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Updates the given reading profile, must belong to the current user',
      description: 'This does not update connected series and libraries.',
      operationId: 'postApiReadingProfile',
    },
  })
  .delete('/api/reading-profile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiReadingProfileQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Deletes the given profile, requires the profile to belong to the logged-in user',
      operationId: 'deleteApiReadingProfile',
    },
  })
  .post('/api/reading-profile/series/:seriesId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiReadingProfileSeriesBySeriesIdParams,
    body: ApiModel.postApiReadingProfileSeriesBySeriesIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Sets the reading profile for a given series, removes the old one',
      operationId: 'postApiReadingProfileSeriesBySeriesId',
    },
  })
  .delete('/api/reading-profile/series/:seriesId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiReadingProfileSeriesBySeriesIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Clears the reading profile for the given series for the currently logged-in user',
      operationId: 'deleteApiReadingProfileSeriesBySeriesId',
    },
  })
  .post('/api/reading-profile/library/:libraryId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiReadingProfileLibraryByLibraryIdParams,
    body: ApiModel.postApiReadingProfileLibraryByLibraryIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Sets the reading profile for a given library, removes the old one',
      operationId: 'postApiReadingProfileLibraryByLibraryId',
    },
  })
  .delete('/api/reading-profile/library/:libraryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiReadingProfileLibraryByLibraryIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Clears the reading profile for the given library for the currently logged-in user',
      operationId: 'deleteApiReadingProfileLibraryByLibraryId',
    },
  })
  .post('/api/reading-profile/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkSetSeriesProfiles',
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingProfile'],
      summary:
        'Assigns the reading profile to all passes series, and deletes their implicit profiles',
      operationId: 'postApiReadingProfileBulk',
    },
  })
  .post('/api/reading-profile/set-devices', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReadingProfileSetDevicesQuery,
    body: ApiModel.postApiReadingProfileSetDevicesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['ReadingProfile'],
      summary: 'Set the assigned devices for a reading profile',
      operationId: 'postApiReadingProfileSetDevices',
    },
  })
  .post('/api/Review/series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUserReviewDto',
    response: { 200: 'UserReviewDto' },
    detail: {
      tags: ['Review'],
      summary: "Updates the user's review for a given series",
      operationId: 'postApiReviewSeries',
    },
  })
  .delete('/api/Review/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiReviewSeriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Review'],
      summary: "Deletes the user's review for the given series",
      operationId: 'deleteApiReviewSeries',
    },
  })
  .post('/api/Review/chapter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUserReviewDto',
    response: { 200: 'UserReviewDto' },
    detail: {
      tags: ['Review'],
      summary: "Update the user's review for a given chapter",
      operationId: 'postApiReviewChapter',
    },
  })
  .delete('/api/Review/chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiReviewChapterQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Review'],
      summary: "Deletes the user's review for the given chapter",
      operationId: 'deleteApiReviewChapter',
    },
  })
  .get('/api/Review/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReviewAllQuery,
    response: { 200: ApiModel.getApiReviewAllResponse200 },
    detail: {
      tags: ['Review'],
      summary:
        'Returns all reviews for the user. If you are authenticated as the user, will always return data, regardless of ShareReviews setting',
      operationId: 'getApiReviewAll',
    },
  })
  .get('/api/Review/my-series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiReviewMySeriesQuery,
    response: { 200: 'UserRatingAndReviewDto' },
    detail: { tags: ['Review'], operationId: 'getApiReviewMySeries' },
  })
  .get('/api/Scrobbling/scrobble-settings', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiScrobblingScrobbleSettingsResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary:
        'Returns all scrobble providers for a user. This list is guaranteed to contain an entry for each currently\nvalid scrobble provider. If the user has none setup, returns the empty default values.',
      operationId: 'getApiScrobblingScrobbleSettings',
    },
  })
  .post('/api/Scrobbling/update-scrobble-settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiScrobblingUpdateScrobbleSettingsQuery,
    body: 'ScrobbleProviderSettingsDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Scrobbling'],
      summary:
        'Updates the scrobble settings for a given provider. Libraries are filtered on supported types',
      operationId: 'postApiScrobblingUpdateScrobbleSettings',
    },
  })
  .post('/api/Scrobbling/update-user-scrobble-provider', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateScrobbleProviderDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Update authentication details for the given provider',
      description: 'Kicks of a sync background job, listen on signalr for when it completes',
      operationId: 'postApiScrobblingUpdateUserScrobbleProvider',
    },
  })
  .post('/api/Scrobbling/generate-scrobble-events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiScrobblingGenerateScrobbleEventsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Generate scrobble events from history. Should only be ran once per user.',
      operationId: 'postApiScrobblingGenerateScrobbleEvents',
    },
  })
  .post('/api/Scrobbling/generate-scrobble-events-all', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.postApiScrobblingGenerateScrobbleEventsAllResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Generate scrobble events from history for all valid providers.',
      operationId: 'postApiScrobblingGenerateScrobbleEventsAll',
    },
  })
  .get('/api/Scrobbling/token-expired', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiScrobblingTokenExpiredQuery,
    response: { 200: ApiModel.getApiScrobblingTokenExpiredResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary:
        'Checks if the current Scrobbling token for the given Provider has expired for the current user',
      operationId: 'getApiScrobblingTokenExpired',
    },
  })
  .get('/api/Scrobbling/expired-tokens', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiScrobblingExpiredTokensResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Returns all expired tokens for the current user',
      operationId: 'getApiScrobblingExpiredTokens',
    },
  })
  .get('/api/Scrobbling/scrobble-errors', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiScrobblingScrobbleErrorsResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Returns all scrobbling errors for the instance',
      description: 'Requires admin',
      operationId: 'getApiScrobblingScrobbleErrors',
    },
  })
  .post('/api/Scrobbling/clear-errors', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Clears the scrobbling errors table',
      operationId: 'postApiScrobblingClearErrors',
    },
  })
  .post('/api/Scrobbling/scrobble-events', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiScrobblingScrobbleEventsQuery,
    body: 'ScrobbleEventFilter',
    response: { 200: ApiModel.postApiScrobblingScrobbleEventsResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Returns the scrobbling history for the user',
      description: 'User must have a valid license',
      operationId: 'postApiScrobblingScrobbleEvents',
    },
  })
  .get('/api/Scrobbling/holds', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiScrobblingHoldsResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Returns all scrobble holds for the current user',
      operationId: 'getApiScrobblingHolds',
    },
  })
  .get('/api/Scrobbling/has-hold', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiScrobblingHasHoldQuery,
    response: { 200: ApiModel.getApiScrobblingHasHoldResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary: 'If there is an active hold on the series',
      operationId: 'getApiScrobblingHasHold',
    },
  })
  .get('/api/Scrobbling/library-allows-scrobbling', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiScrobblingLibraryAllowsScrobblingQuery,
    response: { 200: ApiModel.getApiScrobblingLibraryAllowsScrobblingResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Does the library the series is in allow scrobbling?',
      operationId: 'getApiScrobblingLibraryAllowsScrobbling',
    },
  })
  .post('/api/Scrobbling/add-hold', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiScrobblingAddHoldQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Scrobbling'],
      summary: "Adds a hold against the Series for user's scrobbling",
      operationId: 'postApiScrobblingAddHold',
    },
  })
  .delete('/api/Scrobbling/remove-hold', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiScrobblingRemoveHoldQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Scrobbling'],
      summary: "Remove a hold against the Series for user's scrobbling",
      operationId: 'deleteApiScrobblingRemoveHold',
    },
  })
  .post('/api/Scrobbling/bulk-remove-events', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiScrobblingBulkRemoveEventsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Delete the given scrobble events if they belong to that user',
      operationId: 'postApiScrobblingBulkRemoveEvents',
    },
  })
  .delete('/api/Scrobbling/remove-error/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiScrobblingRemoveErrorByIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['Scrobbling'], operationId: 'deleteApiScrobblingRemoveErrorById' },
  })
  .post('/api/Scrobbling/retry-scrobble', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KavitaPlusAuditEntryDto',
    response: { 200: ApiModel.postApiScrobblingRetryScrobbleResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary:
        'Attempts to retry Scrobble Events for the current authenticated user (or admin-allowed).',
      operationId: 'postApiScrobblingRetryScrobble',
    },
  })
  .get('/api/Scrobbling/next-scrobble-time', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiScrobblingNextScrobbleTimeResponse200 },
    detail: {
      tags: ['Scrobbling'],
      summary: 'Returns when Scrobbling upload will next execute',
      operationId: 'getApiScrobblingNextScrobbleTime',
    },
  })
  .get('/api/Search/series-for-mangafile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSearchSeriesForMangafileQuery,
    response: { 200: 'SeriesDto' },
    detail: {
      tags: ['Search'],
      summary:
        "Returns the series for the MangaFile id. If the user does not have access (shouldn't happen by the UI),\nthen null is returned",
      operationId: 'getApiSearchSeriesForMangafile',
    },
  })
  .get('/api/Search/series-for-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSearchSeriesForChapterQuery,
    response: { 200: 'SeriesDto' },
    detail: {
      tags: ['Search'],
      summary:
        "Returns the series for the Chapter id. If the user does not have access (shouldn't happen by the UI),\nthen null is returned",
      operationId: 'getApiSearchSeriesForChapter',
    },
  })
  .get('/api/Search/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSearchSearchQuery,
    response: { 200: 'SearchResultGroupDto' },
    detail: {
      tags: ['Search'],
      summary: 'Searches against different entities in the system against a query string',
      operationId: 'getApiSearchSearch',
    },
  })
  .get('/api/Search/chapters-by-series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSearchChaptersBySeriesQuery,
    response: { 200: ApiModel.getApiSearchChaptersBySeriesResponse200 },
    detail: {
      tags: ['Search'],
      summary:
        'Returns all chapters for a given series with localized titles. Used for CBL chapter-level matching.',
      operationId: 'getApiSearchChaptersBySeries',
    },
  })
  .post('/api/Series/v2', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSeriesV2Query,
    body: 'SeriesFilterV2Dto',
    response: { 200: ApiModel.postApiSeriesV2Response200 },
    detail: {
      tags: ['Series'],
      summary: 'Gets series with the applied Filter',
      operationId: 'postApiSeriesV2',
    },
  })
  .get('/api/Series/:seriesId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSeriesBySeriesIdParams,
    response: { 200: 'SeriesDto' },
    detail: {
      tags: ['Series'],
      summary: 'Fetches a Series for a given Id',
      operationId: 'getApiSeriesBySeriesId',
    },
  })
  .delete('/api/Series/:seriesId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSeriesBySeriesIdParams,
    response: { 200: ApiModel.deleteApiSeriesBySeriesIdResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Deletes a series from Kavita',
      operationId: 'deleteApiSeriesBySeriesId',
    },
  })
  .post('/api/Series/delete-multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteSeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Deletes multiple series from Kavita at once',
      operationId: 'postApiSeriesDeleteMultiple',
    },
  })
  .get('/api/Series/volumes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesVolumesQuery,
    response: { 200: ApiModel.getApiSeriesVolumesResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Returns All volumes for a series with progress information and Chapters',
      operationId: 'getApiSeriesVolumes',
    },
  })
  .get('/api/Series/volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesVolumeQuery,
    response: { 200: 'VolumeDto' },
    detail: {
      tags: ['Series'],
      summary: 'Returns a single Volume with progress information and Chapters',
      operationId: 'getApiSeriesVolume',
    },
  })
  .get('/api/Series/chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesChapterQuery,
    response: { 200: 'ChapterDto' },
    detail: {
      tags: ['Series'],
      summary: 'Returns a single Chapter with progress information',
      operationId: 'getApiSeriesChapter',
    },
  })
  .post('/api/Series/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSeriesDto',
    response: { 200: 'SeriesDto' },
    detail: { tags: ['Series'], summary: 'Updates the Series', operationId: 'postApiSeriesUpdate' },
  })
  .post('/api/Series/recently-added-v2', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSeriesRecentlyAddedV2Query,
    body: 'SeriesFilterV2Dto',
    response: { 200: ApiModel.postApiSeriesRecentlyAddedV2Response200 },
    detail: {
      tags: ['Series'],
      summary: 'Gets all recently added series',
      operationId: 'postApiSeriesRecentlyAddedV2',
    },
  })
  .post('/api/Series/recently-updated-series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSeriesRecentlyUpdatedSeriesQuery,
    response: { 200: ApiModel.postApiSeriesRecentlyUpdatedSeriesResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Returns series that were recently updated, like adding or removing a chapter',
      operationId: 'postApiSeriesRecentlyUpdatedSeries',
    },
  })
  .post('/api/Series/all-v2', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSeriesAllV2Query,
    body: 'SeriesFilterV2Dto',
    response: { 200: ApiModel.postApiSeriesAllV2Response200 },
    detail: {
      tags: ['Series'],
      summary: 'Returns all series for the library',
      operationId: 'postApiSeriesAllV2',
    },
  })
  .post('/api/Series/on-deck', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSeriesOnDeckQuery,
    response: { 200: ApiModel.postApiSeriesOnDeckResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Fetches series that are on deck aka have progress on them.',
      operationId: 'postApiSeriesOnDeck',
    },
  })
  .post('/api/Series/remove-from-on-deck', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSeriesRemoveFromOnDeckQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Removes a series from displaying on deck until the next read event on that series',
      operationId: 'postApiSeriesRemoveFromOnDeck',
    },
  })
  .get('/api/Series/currently-reading', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesCurrentlyReadingQuery,
    response: { 200: ApiModel.getApiSeriesCurrentlyReadingResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get series a user is currently reading, requires the user to share their profile',
      operationId: 'getApiSeriesCurrentlyReading',
    },
  })
  .post('/api/Series/refresh-metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshSeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Runs a Cover Image Generation task',
      operationId: 'postApiSeriesRefreshMetadata',
    },
  })
  .post('/api/Series/scan', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshSeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary:
        'Scan a series and force each file to be updated. This should be invoked via the User, hence why we force.',
      operationId: 'postApiSeriesScan',
    },
  })
  .post('/api/Series/analyze', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshSeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Run a file analysis on the series.',
      operationId: 'postApiSeriesAnalyze',
    },
  })
  .get('/api/Series/metadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesMetadataQuery,
    response: { 200: 'SeriesMetadataDto' },
    detail: {
      tags: ['Series'],
      summary: 'Returns metadata for a given series',
      operationId: 'getApiSeriesMetadata',
    },
  })
  .post('/api/Series/metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateSeriesMetadataDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Update series metadata',
      operationId: 'postApiSeriesMetadata',
    },
  })
  .get('/api/Series/series-by-collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesSeriesByCollectionQuery,
    response: { 200: ApiModel.getApiSeriesSeriesByCollectionResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Returns all Series grouped by the passed Collection Id with Pagination.',
      operationId: 'getApiSeriesSeriesByCollection',
    },
  })
  .post('/api/Series/series-by-ids', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesByIdsDto',
    response: { 200: ApiModel.postApiSeriesSeriesByIdsResponse200 },
    detail: {
      tags: ['Series'],
      summary:
        "Fetches Series for a set of Ids. This will check User for permission access and filter out any Ids that don't exist or\nthe user does not have access to.",
      operationId: 'postApiSeriesSeriesByIds',
    },
  })
  .get('/api/Series/age-rating', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesAgeRatingQuery,
    response: { 200: ApiModel.getApiSeriesAgeRatingResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get the age rating for the Kavita.Models.Entities.Enums.AgeRating enum value',
      operationId: 'getApiSeriesAgeRating',
    },
  })
  .get('/api/Series/series-detail', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesSeriesDetailQuery,
    response: { 200: 'SeriesDetailDto' },
    detail: {
      tags: ['Series'],
      summary: 'Get a special DTO for Series Detail page.',
      description: 'Do not rely on this API externally. May change without hesitation.',
      operationId: 'getApiSeriesSeriesDetail',
    },
  })
  .get('/api/Series/related', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesRelatedQuery,
    response: { 200: ApiModel.getApiSeriesRelatedResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Fetches the related series for a given series',
      operationId: 'getApiSeriesRelated',
    },
  })
  .get('/api/Series/all-related', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesAllRelatedQuery,
    response: { 200: 'RelatedSeriesDto' },
    detail: {
      tags: ['Series'],
      summary: 'Returns all related series against the passed series Id',
      operationId: 'getApiSeriesAllRelated',
    },
  })
  .post('/api/Series/update-related', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateRelatedSeriesDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary:
        'Update the relations attached to the Series. Does not generate associated Sequel/Prequel pairs on target series.',
      operationId: 'postApiSeriesUpdateRelated',
    },
  })
  .get('/api/Series/external-series-detail', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesExternalSeriesDetailQuery,
    response: { 200: 'ExternalSeriesDetailDto' },
    detail: {
      tags: ['Series'],
      summary: 'Returns external series metadata around a Given External Series',
      operationId: 'getApiSeriesExternalSeriesDetail',
    },
  })
  .get('/api/Series/next-expected', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesNextExpectedQuery,
    response: { 200: 'NextExpectedChapterDto' },
    detail: {
      tags: ['Series'],
      summary:
        'Based on the delta times between when chapters are added, for series that are not Completed/Cancelled/Hiatus, forecast the next\ndate when it will be available.',
      operationId: 'getApiSeriesNextExpected',
    },
  })
  .post('/api/Series/match', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MatchSeriesDto',
    response: { 200: 'MatchSeriesResultDto' },
    detail: {
      tags: ['Series'],
      summary: 'Sends a request to Kavita+ API for all potential matches, sorted by relevance',
      operationId: 'postApiSeriesMatch',
    },
  })
  .post('/api/Series/update-match', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSeriesUpdateMatchQuery,
    body: 'ExternalMetadataIdsDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'This will perform the fix match',
      operationId: 'postApiSeriesUpdateMatch',
    },
  })
  .post('/api/Series/dont-match', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiSeriesDontMatchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary:
        'When true, will not perform a match and will prevent Kavita from attempting to match/scrobble against this series',
      operationId: 'postApiSeriesDontMatch',
    },
  })
  .get('/api/Series/match-info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSeriesMatchInfoQuery,
    response: { 200: 'MatchSeriesInfoDto' },
    detail: {
      tags: ['Series'],
      summary:
        'Returns extra information around an existing match (and series) to display on the Match Screen.',
      operationId: 'getApiSeriesMatchInfo',
    },
  })
  .get('/api/Series/series-with-annotations', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSeriesSeriesWithAnnotationsResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Returns all Series that a user has access to',
      operationId: 'getApiSeriesSeriesWithAnnotations',
    },
  })
  .post('/api/Server/clear-cache', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Performs an ad-hoc cleanup of Cache',
      operationId: 'postApiServerClearCache',
    },
  })
  .post('/api/Server/cleanup-want-to-read', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary:
        'Performs an ad-hoc cleanup of Want To Read, by removing want to read series for users, where the series are fully read and in Completed publication status.',
      operationId: 'postApiServerCleanupWantToRead',
    },
  })
  .post('/api/Server/cleanup', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Performs the nightly maintenance work on the Server. Can be heavy.',
      operationId: 'postApiServerCleanup',
    },
  })
  .post('/api/Server/backup-db', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Performs an ad-hoc backup of the Database',
      operationId: 'postApiServerBackupDb',
    },
  })
  .post('/api/Server/analyze-files', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'This is a one time task that needs to be ran for v0.7 statistics to work',
      operationId: 'postApiServerAnalyzeFiles',
    },
  })
  .get('/api/Server/server-info-slim', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerInfoSlimDto' },
    detail: {
      tags: ['Server'],
      summary: 'Returns non-sensitive information about the current system',
      description: 'This is just for the UI and is extremely lightweight',
      operationId: 'getApiServerServerInfoSlim',
    },
  })
  .post('/api/Server/convert-media', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary:
        'Triggers the scheduling of the convert media job. This will convert all media to the target encoding. Only one job will run at a time.',
      operationId: 'postApiServerConvertMedia',
    },
  })
  .get('/api/Server/logs', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Downloads all the log files via a zip',
      operationId: 'getApiServerLogs',
    },
  })
  .post('/api/Server/debug-export', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary:
        'Starts building a scrubbed debug export. Admins get `DebugExportReady` with the export id when it is done',
      operationId: 'postApiServerDebugExport',
    },
  })
  .get('/api/Server/debug-export/:exportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiServerDebugExportByExportIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Downloads a finished debug export',
      operationId: 'getApiServerDebugExportByExportId',
    },
  })
  .get('/api/Server/check-for-updates', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Checks for updates and pushes an event to the UI',
      description:
        'Some users have websocket issues so this is not always reliable to alert the user',
      operationId: 'getApiServerCheckForUpdates',
    },
  })
  .get('/api/Server/check-update', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiServerCheckUpdateQuery,
    response: { 200: 'UpdateNotificationDto' },
    detail: {
      tags: ['Server'],
      summary:
        'Checks for updates, if no updates that are > current version installed, returns null',
      operationId: 'getApiServerCheckUpdate',
    },
  })
  .get('/api/Server/check-out-of-date', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiServerCheckOutOfDateQuery,
    response: { 200: ApiModel.getApiServerCheckOutOfDateResponse200 },
    detail: {
      tags: ['Server'],
      summary: 'Returns how many versions out of date this install is',
      operationId: 'getApiServerCheckOutOfDate',
    },
  })
  .get('/api/Server/changelog', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiServerChangelogQuery,
    response: { 200: ApiModel.getApiServerChangelogResponse200 },
    detail: {
      tags: ['Server'],
      summary: 'Pull the Changelog for Kavita from Github and display',
      operationId: 'getApiServerChangelog',
    },
  })
  .get('/api/Server/jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiServerJobsResponse200 },
    detail: {
      tags: ['Server'],
      summary: 'Returns a list of reoccurring jobs. Scheduled ad-hoc jobs will not be returned.',
      operationId: 'getApiServerJobs',
    },
  })
  .get('/api/Server/activity', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ActivitySnapshotDto' },
    detail: {
      tags: ['Server'],
      summary:
        'What is running, delayed and coming up, so a client can rebuild its activity list after a refresh or a server restart',
      operationId: 'getApiServerActivity',
    },
  })
  .get('/api/Server/media-errors', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiServerMediaErrorsResponse200 },
    detail: {
      tags: ['Server'],
      summary:
        'Returns a list of issues found during scanning or reading in which files may have corruption or bad metadata (structural metadata)',
      operationId: 'getApiServerMediaErrors',
    },
  })
  .post('/api/Server/media-errors/dismiss', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiServerMediaErrorsDismissBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Dismiss one or more media error',
      operationId: 'postApiServerMediaErrorsDismiss',
    },
  })
  .post('/api/Server/media-errors/undismiss', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiServerMediaErrorsUndismissBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Undismiss one or more media error',
      operationId: 'postApiServerMediaErrorsUndismiss',
    },
  })
  .get('/api/Server/media-errors-for-series', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiServerMediaErrorsForSeriesQuery,
    response: { 200: ApiModel.getApiServerMediaErrorsForSeriesResponse200 },
    detail: {
      tags: ['Server'],
      summary: 'Get the media errors for a given series',
      operationId: 'getApiServerMediaErrorsForSeries',
    },
  })
  .post('/api/Server/clear-media-alerts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Deletes all media errors',
      operationId: 'postApiServerClearMediaAlerts',
    },
  })
  .post('/api/Server/bust-kavitaplus-cache', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Bust Kavita+ Cache',
      operationId: 'postApiServerBustKavitaplusCache',
    },
  })
  .post('/api/Server/sync-themes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Runs the Sync Themes task',
      operationId: 'postApiServerSyncThemes',
    },
  })
  .get('/api/Server/is-task-running', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiServerIsTaskRunningQuery,
    response: { 200: ApiModel.getApiServerIsTaskRunningResponse200 },
    detail: {
      tags: ['Server'],
      summary:
        'Returns true if a task is currently running or has been queued. Can be scoped to a queue, default to the default queue',
      operationId: 'getApiServerIsTaskRunning',
    },
  })
  .get('/api/Settings/base-url', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsBaseUrlResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Returns the base url for this instance (if set)',
      operationId: 'getApiSettingsBaseUrl',
    },
  })
  .get('/api/Settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerSettingDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Returns the server settings',
      operationId: 'getApiSettings',
    },
  })
  .post('/api/Settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ServerSettingDto',
    response: { 200: 'ServerSettingDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Update Server settings',
      operationId: 'postApiSettings',
    },
  })
  .post('/api/Settings/reset', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerSettingDto' },
    detail: { tags: ['Settings'], operationId: 'postApiSettingsReset' },
  })
  .post('/api/Settings/reset-ip-addresses', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerSettingDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Resets the IP Addresses',
      operationId: 'postApiSettingsResetIpAddresses',
    },
  })
  .post('/api/Settings/reset-base-url', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerSettingDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Resets the Base url',
      operationId: 'postApiSettingsResetBaseUrl',
    },
  })
  .get('/api/Settings/is-email-setup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSettingsIsEmailSetupQuery,
    response: { 200: ApiModel.getApiSettingsIsEmailSetupResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Is the minimum information setup for Email to work',
      operationId: 'getApiSettingsIsEmailSetup',
    },
  })
  .get('/api/Settings/task-frequencies', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsTaskFrequenciesResponse200 },
    detail: {
      tags: ['Settings'],
      summary:
        'All values allowed for Task Scheduling APIs. A custom cron job is not included. Disabled is not applicable for Cleanup.',
      operationId: 'getApiSettingsTaskFrequencies',
    },
  })
  .get('/api/Settings/library-types', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsLibraryTypesResponse200 },
    detail: { tags: ['Settings'], operationId: 'getApiSettingsLibraryTypes' },
  })
  .get('/api/Settings/log-levels', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsLogLevelsResponse200 },
    detail: { tags: ['Settings'], operationId: 'getApiSettingsLogLevels' },
  })
  .get('/api/Settings/opds-enabled', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsOpdsEnabledResponse200 },
    detail: { tags: ['Settings'], operationId: 'getApiSettingsOpdsEnabled' },
  })
  .get('/api/Settings/kobo-enabled', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsKoboEnabledResponse200 },
    detail: { tags: ['Settings'], operationId: 'getApiSettingsKoboEnabled' },
  })
  .get('/api/Settings/kepubify-supported', () => { throw new Error('Not implemented') }, {
    response: { 200: 'KepubifyStatusDto' },
    detail: { tags: ['Settings'], operationId: 'getApiSettingsKepubifySupported' },
  })
  .post('/api/Settings/kepubify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateKepubifyDto',
    response: { 200: 'KepubifyStatusDto' },
    detail: {
      tags: ['Settings'],
      summary:
        'Saves EnableKepubify and queues the check. Returns Checking, the result comes as a kepubify-checked event',
      operationId: 'postApiSettingsKepubify',
    },
  })
  .get('/api/Settings/is-valid-cron', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSettingsIsValidCronQuery,
    response: { 200: ApiModel.getApiSettingsIsValidCronResponse200 },
    detail: {
      tags: ['Settings'],
      summary: "Is the cron expression valid for Kavita's scheduler",
      operationId: 'getApiSettingsIsValidCron',
    },
  })
  .post('/api/Settings/test-email-url', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EmailTestResultDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Sends a test email to see if email settings are hooked up correctly',
      operationId: 'postApiSettingsTestEmailUrl',
    },
  })
  .get('/api/Settings/metadata-settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetadataSettingsDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Get the metadata settings for Kavita+ users.',
      operationId: 'getApiSettingsMetadataSettings',
    },
  })
  .post('/api/Settings/metadata-settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MetadataSettingsDto',
    response: { 200: 'MetadataSettingsDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Update the metadata settings for Kavita+ Metadata feature',
      operationId: 'postApiSettingsMetadataSettings',
    },
  })
  .post('/api/Settings/run-metadata-mappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RunMetadataMappingsRequestDto',
    response: { 200: t.Void() },
    detail: { tags: ['Settings'], operationId: 'postApiSettingsRunMetadataMappings' },
  })
  .post('/api/Settings/import-field-mappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportFieldMappingsDto',
    response: { 200: 'FieldMappingsImportResultDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Import field mappings',
      operationId: 'postApiSettingsImportFieldMappings',
    },
  })
  .get('/api/Settings/oidc', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OidcPublicConfigDto' },
    detail: {
      tags: ['Settings'],
      summary: 'Retrieve publicly required configuration regarding Oidc',
      operationId: 'getApiSettingsOidc',
    },
  })
  .post('/api/Settings/reset-external-ids', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Settings'], operationId: 'postApiSettingsResetExternalIds' },
  })
  .post('/api/Settings/is-valid-authority', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthorityValidationDto',
    response: { 200: 'AuthorityValidationResult' },
    detail: {
      tags: ['Settings'],
      summary: 'Validate if the given authority is reachable from the server',
      operationId: 'postApiSettingsIsValidAuthority',
    },
  })
  .get('/api/Stats/server/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerStatisticsDto' },
    detail: { tags: ['Stats'], operationId: 'getApiStatsServerStats' },
  })
  .get('/api/Stats/server/count/publication-status', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsServerCountPublicationStatusResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsServerCountPublicationStatus' },
  })
  .get('/api/Stats/server/count/manga-format', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsServerCountMangaFormatResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsServerCountMangaFormat' },
  })
  .get('/api/Stats/popular-decades', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsPopularDecadesResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsPopularDecades' },
  })
  .get('/api/Stats/popular-libraries', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsPopularLibrariesResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsPopularLibraries' },
  })
  .get('/api/Stats/popular-series', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsPopularSeriesResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsPopularSeries' },
  })
  .get('/api/Stats/popular-reading-list', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsPopularReadingListResponse200 },
    detail: {
      tags: ['Stats'],
      summary:
        'Gets the top 5 most popular reading lists. Counts a reading list as active if a user has read at least some',
      operationId: 'getApiStatsPopularReadingList',
    },
  })
  .get('/api/Stats/popular-genres', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsPopularGenresResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsPopularGenres' },
  })
  .get('/api/Stats/popular-tags', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsPopularTagsResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsPopularTags' },
  })
  .get('/api/Stats/popular-people', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsPopularPeopleQuery,
    response: { 200: ApiModel.getApiStatsPopularPeopleResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsPopularPeople' },
  })
  .get('/api/Stats/most-active-users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsMostActiveUsersQuery,
    response: { 200: ApiModel.getApiStatsMostActiveUsersResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Top 5 most active readers for the given timeframe',
      operationId: 'getApiStatsMostActiveUsers',
    },
  })
  .get('/api/Stats/server/file-breakdown', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsServerFileBreakdownResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'A breakdown of different files, their size, and format',
      operationId: 'getApiStatsServerFileBreakdown',
    },
  })
  .get('/api/Stats/server/file-extension', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsServerFileExtensionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Stats'],
      summary: 'Generates a csv of all file paths for a given extension',
      operationId: 'getApiStatsServerFileExtension',
    },
  })
  .get('/api/Stats/reading-counts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsReadingCountsQuery,
    response: { 200: ApiModel.getApiStatsReadingCountsResponse200 },
    detail: {
      tags: ['Stats'],
      summary:
        'Returns reading history events for a give or all users, broken up by day, and format',
      operationId: 'getApiStatsReadingCounts',
    },
  })
  .get('/api/Stats/day-breakdown', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsDayBreakdownQuery,
    response: { 200: ApiModel.getApiStatsDayBreakdownResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsDayBreakdown' },
  })
  .get('/api/Stats/pages-per-year', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsPagesPerYearQuery,
    response: { 200: ApiModel.getApiStatsPagesPerYearResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Returns a count of pages read per year for a given userId.',
      operationId: 'getApiStatsPagesPerYear',
    },
  })
  .get('/api/Stats/words-per-year', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsWordsPerYearQuery,
    response: { 200: ApiModel.getApiStatsWordsPerYearResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Returns a count of words read per year for a given userId.',
      operationId: 'getApiStatsWordsPerYear',
    },
  })
  .get('/api/Stats/files-added-over-time', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStatsFilesAddedOverTimeResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsFilesAddedOverTime' },
  })
  .get('/api/Stats/device/client-type', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DeviceClientBreakdownDto' },
    detail: {
      tags: ['Stats'],
      summary: 'Returns client type breakdown for the current month',
      operationId: 'getApiStatsDeviceClientType',
    },
  })
  .get('/api/Stats/device/device-type', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StringStatCount' },
    detail: {
      tags: ['Stats'],
      summary: 'Desktop vs Mobile spread over this month',
      operationId: 'getApiStatsDeviceDeviceType',
    },
  })
  .get('/api/Stats/reading-activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsReadingActivityQuery,
    response: { 200: ApiModel.getApiStatsReadingActivityResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsReadingActivity' },
  })
  .get('/api/Stats/reading-pace', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsReadingPaceQuery,
    response: { 200: 'ReadingPaceDto' },
    detail: { tags: ['Stats'], operationId: 'getApiStatsReadingPace' },
  })
  .get('/api/Stats/genre-breakdown', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsGenreBreakdownQuery,
    response: { 200: 'StringBreakDownDto' },
    detail: {
      tags: ['Stats'],
      summary: 'Returns the top 10 genres that the user likes reading',
      operationId: 'getApiStatsGenreBreakdown',
    },
  })
  .get('/api/Stats/tag-breakdown', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsTagBreakdownQuery,
    response: { 200: 'StringBreakDownDto' },
    detail: {
      tags: ['Stats'],
      summary: 'Returns top 10 tags that user likes reading',
      operationId: 'getApiStatsTagBreakdown',
    },
  })
  .get('/api/Stats/page-spread', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsPageSpreadQuery,
    response: { 200: 'SpreadStatsDto' },
    detail: { tags: ['Stats'], operationId: 'getApiStatsPageSpread' },
  })
  .get('/api/Stats/word-spread', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsWordSpreadQuery,
    response: { 200: 'SpreadStatsDto' },
    detail: { tags: ['Stats'], operationId: 'getApiStatsWordSpread' },
  })
  .get('/api/Stats/favorite-authors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsFavoriteAuthorsQuery,
    response: { 200: 'MostReadAuthorsDto' },
    detail: { tags: ['Stats'], operationId: 'getApiStatsFavoriteAuthors' },
  })
  .get('/api/Stats/avg-time-by-hour', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsAvgTimeByHourQuery,
    response: { 200: 'ReadTimeByHourDto' },
    detail: {
      tags: ['Stats'],
      summary: 'Returns the avg time read by hour in the given filter',
      operationId: 'getApiStatsAvgTimeByHour',
    },
  })
  .get('/api/Stats/reads-by-month', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsReadsByMonthQuery,
    response: { 200: ApiModel.getApiStatsReadsByMonthResponse200 },
    detail: { tags: ['Stats'], operationId: 'getApiStatsReadsByMonth' },
  })
  .get('/api/Stats/total-reads', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsTotalReadsQuery,
    response: { 200: ApiModel.getApiStatsTotalReadsResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Returns the total amount reads in the given filter',
      operationId: 'getApiStatsTotalReads',
    },
  })
  .get('/api/Stats/user-stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsUserStatsQuery,
    response: { 200: 'ProfileStatBarDto' },
    detail: { tags: ['Stats'], operationId: 'getApiStatsUserStats' },
  })
  .get('/api/Stats/user-read', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsUserReadQuery,
    response: { 200: 'UserReadStatistics' },
    detail: { tags: ['Stats'], operationId: 'getApiStatsUserRead' },
  })
  .get('/api/Stats/reading-history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStatsReadingHistoryQuery,
    response: { 200: ApiModel.getApiStatsReadingHistoryResponse200 },
    detail: {
      tags: ['Stats'],
      summary: "Return a user's reading session history",
      operationId: 'getApiStatsReadingHistory',
    },
  })
  .get('/api/Stats/reading-history/series/:seriesId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiStatsReadingHistorySeriesBySeriesIdParams,
    query: ApiModel.getApiStatsReadingHistorySeriesBySeriesIdQuery,
    response: { 200: ApiModel.getApiStatsReadingHistorySeriesBySeriesIdResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Return the authenticated users reading session history for a given series',
      operationId: 'getApiStatsReadingHistorySeriesBySeriesId',
    },
  })
  .get('/api/Stream/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStreamDashboardQuery,
    response: { 200: ApiModel.getApiStreamDashboardResponse200 },
    detail: {
      tags: ['Stream'],
      summary: "Returns the layout of the user's dashboard",
      operationId: 'getApiStreamDashboard',
    },
  })
  .get('/api/Stream/sidenav', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiStreamSidenavQuery,
    response: { 200: ApiModel.getApiStreamSidenavResponse200 },
    detail: {
      tags: ['Stream'],
      summary: "Return's the user's side nav",
      operationId: 'getApiStreamSidenav',
    },
  })
  .get('/api/Stream/external-sources', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiStreamExternalSourcesResponse200 },
    detail: {
      tags: ['Stream'],
      summary: "Return's the user's external sources",
      operationId: 'getApiStreamExternalSources',
    },
  })
  .post('/api/Stream/create-external-source', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExternalSourceDto',
    response: { 200: 'ExternalSourceDto' },
    detail: {
      tags: ['Stream'],
      summary: 'Create an external Source',
      operationId: 'postApiStreamCreateExternalSource',
    },
  })
  .post('/api/Stream/update-external-source', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExternalSourceDto',
    response: { 200: 'ExternalSourceDto' },
    detail: {
      tags: ['Stream'],
      summary: 'Updates an existing external source',
      operationId: 'postApiStreamUpdateExternalSource',
    },
  })
  .post('/api/Stream/external-source-exists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExternalSourceDto',
    response: { 200: ApiModel.postApiStreamExternalSourceExistsResponse200 },
    detail: {
      tags: ['Stream'],
      summary: 'Validates the external source by host is unique (for this user)',
      operationId: 'postApiStreamExternalSourceExists',
    },
  })
  .delete('/api/Stream/delete-external-source', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiStreamDeleteExternalSourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Stream'],
      summary: "Delete's the external source",
      operationId: 'deleteApiStreamDeleteExternalSource',
    },
  })
  .post('/api/Stream/add-dashboard-stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiStreamAddDashboardStreamQuery,
    response: { 200: 'DashboardStreamDto' },
    detail: {
      tags: ['Stream'],
      summary:
        "Creates a Dashboard Stream from a SmartFilter and adds it to the user's dashboard as visible",
      operationId: 'postApiStreamAddDashboardStream',
    },
  })
  .post('/api/Stream/update-dashboard-stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardStreamDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Stream'],
      summary: 'Updates the visibility of a dashboard stream',
      operationId: 'postApiStreamUpdateDashboardStream',
    },
  })
  .post('/api/Stream/update-dashboard-position', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateStreamPositionDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Stream'],
      summary: 'Updates the position of a dashboard stream',
      operationId: 'postApiStreamUpdateDashboardPosition',
    },
  })
  .post('/api/Stream/add-sidenav-stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiStreamAddSidenavStreamQuery,
    response: { 200: 'SideNavStreamDto' },
    detail: {
      tags: ['Stream'],
      summary:
        "Creates a SideNav Stream from a SmartFilter and adds it to the user's sidenav as visible",
      operationId: 'postApiStreamAddSidenavStream',
    },
  })
  .post('/api/Stream/add-sidenav-stream-from-external-source', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiStreamAddSidenavStreamFromExternalSourceQuery,
    response: { 200: 'SideNavStreamDto' },
    detail: {
      tags: ['Stream'],
      summary:
        "Creates a SideNav Stream from a SmartFilter and adds it to the user's sidenav as visible",
      operationId: 'postApiStreamAddSidenavStreamFromExternalSource',
    },
  })
  .post('/api/Stream/update-sidenav-stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SideNavStreamDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Stream'],
      summary: 'Updates the visibility of a dashboard stream',
      operationId: 'postApiStreamUpdateSidenavStream',
    },
  })
  .post('/api/Stream/update-sidenav-position', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateStreamPositionDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Stream'],
      summary: 'Updates the position of a dashboard stream',
      operationId: 'postApiStreamUpdateSidenavPosition',
    },
  })
  .post('/api/Stream/bulk-sidenav-stream-visibility', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkUpdateSideNavStreamVisibilityDto',
    response: { 200: t.Void() },
    detail: { tags: ['Stream'], operationId: 'postApiStreamBulkSidenavStreamVisibility' },
  })
  .delete('/api/Stream/smart-filter-side-nav-stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiStreamSmartFilterSideNavStreamQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Stream'],
      summary: "Removes a Smart Filter from a user's SideNav Streams",
      operationId: 'deleteApiStreamSmartFilterSideNavStream',
    },
  })
  .delete('/api/Stream/smart-filter-dashboard-stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiStreamSmartFilterDashboardStreamQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Stream'],
      summary: "Removes a Smart Filter from a user's Dashboard Streams",
      operationId: 'deleteApiStreamSmartFilterDashboardStream',
    },
  })
  .get('/api/Tachiyomi/latest-chapter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTachiyomiLatestChapterQuery,
    response: { 200: 'TachiyomiChapterDto' },
    detail: {
      tags: ['Tachiyomi'],
      summary:
        'Given the series Id, this should return the latest chapter that has been fully read.',
      operationId: 'getApiTachiyomiLatestChapter',
    },
  })
  .post('/api/Tachiyomi/mark-chapter-until-as-read', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiTachiyomiMarkChapterUntilAsReadQuery,
    response: { 200: ApiModel.postApiTachiyomiMarkChapterUntilAsReadResponse200 },
    detail: {
      tags: ['Tachiyomi'],
      summary:
        'Marks every chapter that is sorted below the passed number as Read. This will not mark any specials as read.',
      description:
        'This is built for Tachiyomi and is not expected to be called by any other place',
      operationId: 'postApiTachiyomiMarkChapterUntilAsRead',
    },
  })
  .get('/api/Theme', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiThemeResponse200 },
    detail: { tags: ['Theme'], summary: 'Returns all Themes', operationId: 'getApiTheme' },
  })
  .delete('/api/Theme', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiThemeQuery,
    response: { 200: ApiModel.deleteApiThemeResponse200 },
    detail: {
      tags: ['Theme'],
      summary: 'Attempts to delete a theme. If already in use by users, will not allow',
      operationId: 'deleteApiTheme',
    },
  })
  .post('/api/Theme/update-default', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateDefaultThemeDto',
    response: { 200: t.Void() },
    detail: { tags: ['Theme'], operationId: 'postApiThemeUpdateDefault' },
  })
  .get('/api/Theme/download-content', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiThemeDownloadContentQuery,
    response: { 200: ApiModel.getApiThemeDownloadContentResponse200 },
    detail: {
      tags: ['Theme'],
      summary: 'Returns css content to the UI. UI is expected to escape the content',
      operationId: 'getApiThemeDownloadContent',
    },
  })
  .get('/api/Theme/browse', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiThemeBrowseResponse200 },
    detail: {
      tags: ['Theme'],
      summary: 'Browse themes that can be used on this server',
      operationId: 'getApiThemeBrowse',
    },
  })
  .post('/api/Theme/download-theme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DownloadableSiteThemeDto',
    response: { 200: 'SiteThemeDto' },
    detail: {
      tags: ['Theme'],
      summary: 'Downloads a SiteTheme from upstream',
      operationId: 'postApiThemeDownloadTheme',
    },
  })
  .post('/api/Theme/upload-theme', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiThemeUploadThemeBody,
    response: { 200: 'SiteThemeDto' },
    detail: {
      tags: ['Theme'],
      summary: 'Uploads a new theme file',
      operationId: 'postApiThemeUploadTheme',
    },
  })
  .post('/api/Upload/upload-by-url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadUrlDto',
    response: { 200: ApiModel.postApiUploadUploadByUrlResponse200 },
    detail: {
      tags: ['Upload'],
      summary:
        'This stores a file (image) in temp directory for use in a cover image replacement flow.\nThis is automatically cleaned up.',
      operationId: 'postApiUploadUploadByUrl',
    },
  })
  .post('/api/Upload/upload-chapter-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiUploadUploadChapterCoverQuery,
    response: { 200: ApiModel.postApiUploadUploadChapterCoverResponse200 },
    detail: { tags: ['Upload'], operationId: 'postApiUploadUploadChapterCover' },
  })
  .post('/api/Upload/upload-volume-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiUploadUploadVolumeCoverQuery,
    response: { 200: ApiModel.postApiUploadUploadVolumeCoverResponse200 },
    detail: { tags: ['Upload'], operationId: 'postApiUploadUploadVolumeCover' },
  })
  .post('/api/Upload/upload-series-cover', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiUploadUploadSeriesCoverQuery,
    response: { 200: ApiModel.postApiUploadUploadSeriesCoverResponse200 },
    detail: { tags: ['Upload'], operationId: 'postApiUploadUploadSeriesCover' },
  })
  .post('/api/Upload/upload-by-file', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiUploadUploadByFileBody,
    response: { 200: ApiModel.postApiUploadUploadByFileResponse200 },
    detail: {
      tags: ['Upload'],
      summary:
        'Stages an uploaded image file in the temp directory for use in a cover image replacement flow.\nThis is automatically cleaned up.',
      operationId: 'postApiUploadUploadByFile',
    },
  })
  .post('/api/Upload/series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadCoverFileDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Upload'],
      summary: 'Replaces series cover image and locks it with a base64 encoded image',
      operationId: 'postApiUploadSeries',
    },
  })
  .post('/api/Upload/collection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadCoverFileDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Upload'],
      summary: 'Replaces collection tag cover image and locks it with a base64 encoded image',
      operationId: 'postApiUploadCollection',
    },
  })
  .post('/api/Upload/reading-list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadCoverFileDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Upload'],
      summary: 'Replaces reading list cover image and locks it with a base64 encoded image',
      description:
        'This is the only API that can be called by non-admins, but the authenticated user must have a readinglist permission',
      operationId: 'postApiUploadReadingList',
    },
  })
  .post('/api/Upload/chapter', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadCoverFileDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Upload'],
      summary:
        "Replaces chapter cover image and locks it with a base64 encoded image. This will update the parent volume's cover image.",
      operationId: 'postApiUploadChapter',
    },
  })
  .post('/api/Upload/volume', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadCoverFileDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Upload'],
      summary: 'Replaces volume cover image and locks it with a base64 encoded image.',
      description: 'This will not update the underlying chapter',
      operationId: 'postApiUploadVolume',
    },
  })
  .post('/api/Upload/library', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadCoverFileDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Upload'],
      summary:
        'Replaces library cover image with a base64 encoded image. If empty string passed, will reset to null.',
      operationId: 'postApiUploadLibrary',
    },
  })
  .post('/api/Upload/person', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadCoverFileDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Upload'],
      summary: 'Replaces person tag cover image and locks it with a base64 encoded image',
      operationId: 'postApiUploadPerson',
    },
  })
  .post('/api/Upload/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadCoverFileDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Upload'],
      summary: 'Replaces user cover image and locks it with a base64 encoded image',
      description: 'You MUST be the user in question',
      operationId: 'postApiUploadUser',
    },
  })
  .delete('/api/Users/delete-user', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiUsersDeleteUserQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Users'], operationId: 'deleteApiUsersDeleteUser' },
  })
  .get('/api/Users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiUsersQuery,
    response: { 200: ApiModel.getApiUsersResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Returns all users of this server',
      operationId: 'getApiUsers',
    },
  })
  .get('/api/Users/profile-info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiUsersProfileInfoQuery,
    response: { 200: 'MemberInfoDto' },
    detail: {
      tags: ['Users'],
      summary: 'Get Information about a given user',
      operationId: 'getApiUsersProfileInfo',
    },
  })
  .get('/api/Users/has-profile-shared', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiUsersHasProfileSharedQuery,
    response: { 200: ApiModel.getApiUsersHasProfileSharedResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Does the requested user have their profile sharing on',
      operationId: 'getApiUsersHasProfileShared',
    },
  })
  .get('/api/Users/has-reading-progress', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiUsersHasReadingProgressQuery,
    response: { 200: ApiModel.getApiUsersHasReadingProgressResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Is there any reading progress on this library',
      operationId: 'getApiUsersHasReadingProgress',
    },
  })
  .get('/api/Users/has-library-access', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiUsersHasLibraryAccessQuery,
    response: { 200: ApiModel.getApiUsersHasLibraryAccessResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Does the user have access to this library',
      operationId: 'getApiUsersHasLibraryAccess',
    },
  })
  .post('/api/Users/update-preferences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserPreferencesDto',
    response: { 200: 'UserPreferencesDto' },
    detail: {
      tags: ['Users'],
      summary: 'Update the user preferences',
      description: 'If the user has ReadOnly role, they will not be able to perform this action',
      operationId: 'postApiUsersUpdatePreferences',
    },
  })
  .get('/api/Users/get-preferences', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserPreferencesDto' },
    detail: {
      tags: ['Users'],
      summary: 'Returns the preferences of the user',
      operationId: 'getApiUsersGetPreferences',
    },
  })
  .get('/api/Users/kobo-sync-points', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiUsersKoboSyncPointsResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Returns all sync points for the currently active user',
      operationId: 'getApiUsersKoboSyncPoints',
    },
  })
  .delete('/api/Users/kobo-sync-point', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiUsersKoboSyncPointQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete a kobo sync point. By id',
      operationId: 'deleteApiUsersKoboSyncPoint',
    },
  })
  .post('/api/Users/kobo-sync-point/undo-remove-books', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UndoKoboRemoveBookDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Undo removal of books for the given sync point',
      operationId: 'postApiUsersKoboSyncPointUndoRemoveBooks',
    },
  })
  .get('/api/Users/names', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiUsersNamesResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Returns a list of the user names within the system',
      operationId: 'getApiUsersNames',
    },
  })
  .get('/api/Users/tokens', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiUsersTokensResponse200 },
    detail: {
      tags: ['Users'],
      summary:
        'Returns all users with tokens registered and their token information. Does not send the tokens.',
      description: 'Kavita+ only',
      operationId: 'getApiUsersTokens',
    },
  })
  .get('/api/Volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiVolumeQuery,
    response: { 200: 'VolumeDto' },
    detail: {
      tags: ['Volume'],
      summary: 'Returns the appropriate Volume',
      operationId: 'getApiVolume',
    },
  })
  .delete('/api/Volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiVolumeQuery,
    response: { 200: ApiModel.deleteApiVolumeResponse200 },
    detail: {
      tags: ['Volume'],
      summary: 'Delete the Volume from the DB',
      operationId: 'deleteApiVolume',
    },
  })
  .post('/api/Volume/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateVolumeDto',
    response: { 200: 'VolumeDto' },
    detail: {
      tags: ['Volume'],
      summary: 'Updates the information on the Volume',
      operationId: 'postApiVolumeUpdate',
    },
  })
  .post('/api/Volume/multiple', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiVolumeMultipleBody,
    response: { 200: ApiModel.postApiVolumeMultipleResponse200 },
    detail: {
      tags: ['Volume'],
      summary: 'Delete multiple Volumes from the DB',
      operationId: 'postApiVolumeMultiple',
    },
  })
  .post('/api/want-to-read/v2', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiWantToReadV2Query,
    body: 'SeriesFilterV2Dto',
    response: { 200: ApiModel.postApiWantToReadV2Response200 },
    detail: {
      tags: ['WantToRead'],
      summary:
        "Return all Series that are in the current logged in user's Want to Read list, filtered",
      operationId: 'postApiWantToReadV2',
    },
  })
  .get('/api/want-to-read', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiWantToReadQuery,
    response: { 200: ApiModel.getApiWantToReadResponse200 },
    detail: { tags: ['WantToRead'], operationId: 'getApiWantToRead' },
  })
  .post('/api/want-to-read/add-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateWantToReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['WantToRead'],
      summary:
        "Given a list of Series Ids, add them to the current logged in user's Want To Read list",
      operationId: 'postApiWantToReadAddSeries',
    },
  })
  .post('/api/want-to-read/remove-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateWantToReadDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['WantToRead'],
      summary:
        "Given a list of Series Ids, remove them from the current logged in user's Want To Read list",
      operationId: 'postApiWantToReadRemoveSeries',
    },
  })
