import { Type, type Static } from 'typebox'

export const ALMediaTitleSchema = Type.Object(
  {
    englishTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    romajiTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nativeTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    preferredTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ALMediaTitle', additionalProperties: false },
)

export type ALMediaTitle = Static<typeof ALMediaTitleSchema>

export const MessageEventPrioritySchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'MessageEventPriority',
    description:
      'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
  },
)

export type MessageEventPriority = Static<typeof MessageEventPrioritySchema>

export const SignalRMessageDtoSchema = Type.Object(
  {
    body: Type.Optional(Type.Any()),
    name: Type.Union([Type.String(), Type.Null()]),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    progress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventTimeUtc: Type.Optional(Type.String({ format: 'date-time' })),
    priority: Type.Optional(MessageEventPrioritySchema),
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    correlationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SignalRMessageDto', additionalProperties: false },
)

export type SignalRMessageDto = Static<typeof SignalRMessageDtoSchema>

export const ScheduledScanDtoSchema = Type.Object(
  {
    jobId: Type.Union([Type.String(), Type.Null()]),
    libraryId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    runAtUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ScheduledScanDto', additionalProperties: false },
)

export type ScheduledScanDto = Static<typeof ScheduledScanDtoSchema>

export const ScheduledFolderScanDtoSchema = Type.Object(
  {
    libraryId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fromFolderWatcher: Type.Optional(Type.Boolean()),
    runAtUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    folders: Type.Union([Type.Array(Type.String()), Type.Null()]),
    folderCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ScheduledFolderScanDto', additionalProperties: false },
)

export type ScheduledFolderScanDto = Static<typeof ScheduledFolderScanDtoSchema>

export const UpcomingTaskDtoSchema = Type.Object(
  {
    taskId: Type.Union([Type.String(), Type.Null()]),
    cron: Type.Union([Type.String(), Type.Null()]),
    nextRunUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'UpcomingTaskDto', additionalProperties: false },
)

export type UpcomingTaskDto = Static<typeof UpcomingTaskDtoSchema>

export const MediaErrorReasonSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
  ],
  {
    ref: 'MediaErrorReason',
    description:
      'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
  },
)

export type MediaErrorReason = Static<typeof MediaErrorReasonSchema>

export const ScanIssueSummaryItemDtoSchema = Type.Object(
  {
    filePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(MediaErrorReasonSchema),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScanIssueSummaryItemDto', additionalProperties: false },
)

export type ScanIssueSummaryItemDto = Static<typeof ScanIssueSummaryItemDtoSchema>

export const LibraryScanEndedEventBodyDtoSchema = Type.Object(
  {
    libraryId: Type.Optional(Type.Integer()),
    libraryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesAdded: Type.Optional(Type.Integer()),
    seriesRemoved: Type.Optional(Type.Integer()),
    seriesFailed: Type.Optional(Type.Integer()),
    chaptersAdded: Type.Optional(Type.Integer()),
    chaptersUpdated: Type.Optional(Type.Integer()),
    chaptersRemoved: Type.Optional(Type.Integer()),
    problemFiles: Type.Optional(Type.Integer()),
    newProblemFiles: Type.Optional(Type.Integer()),
    recentProblemFiles: Type.Optional(
      Type.Union([Type.Array(ScanIssueSummaryItemDtoSchema), Type.Null()]),
    ),
    endsJob: Type.Optional(Type.Boolean()),
  },
  { ref: 'LibraryScanEndedEventBodyDto', additionalProperties: false },
)

export type LibraryScanEndedEventBodyDto = Static<typeof LibraryScanEndedEventBodyDtoSchema>

export const RecentJobDtoSchema = Type.Object(
  {
    correlationId: Type.Union([Type.String(), Type.Null()]),
    startedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    endedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    steps: Type.Optional(Type.Union([Type.Array(SignalRMessageDtoSchema), Type.Null()])),
    completed: Type.Optional(Type.Boolean()),
    scanSummaries: Type.Optional(
      Type.Union([Type.Array(LibraryScanEndedEventBodyDtoSchema), Type.Null()]),
    ),
  },
  { ref: 'RecentJobDto', additionalProperties: false },
)

export type RecentJobDto = Static<typeof RecentJobDtoSchema>

export const ActivitySnapshotDtoSchema = Type.Object(
  {
    bootId: Type.Optional(Type.String({ format: 'uuid' })),
    startedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    running: Type.Optional(Type.Union([Type.Array(SignalRMessageDtoSchema), Type.Null()])),
    scheduled: Type.Optional(Type.Union([Type.Array(ScheduledScanDtoSchema), Type.Null()])),
    scheduledTotal: Type.Optional(Type.Integer()),
    scheduledFolderScans: Type.Optional(
      Type.Union([Type.Array(ScheduledFolderScanDtoSchema), Type.Null()]),
    ),
    upcoming: Type.Optional(Type.Union([Type.Array(UpcomingTaskDtoSchema), Type.Null()])),
    recentJobs: Type.Optional(Type.Union([Type.Array(RecentJobDtoSchema), Type.Null()])),
    recentEntries: Type.Optional(Type.Union([Type.Array(SignalRMessageDtoSchema), Type.Null()])),
  },
  { ref: 'ActivitySnapshotDto', additionalProperties: false },
)

export type ActivitySnapshotDto = Static<typeof ActivitySnapshotDtoSchema>

export const AgeRatingSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(-1),
  ],
  {
    ref: 'AgeRating',
    description:
      'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
  },
)

export type AgeRating = Static<typeof AgeRatingSchema>

export const AgeRatingDtoSchema = Type.Object(
  { value: Type.Optional(AgeRatingSchema), title: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'AgeRatingDto', additionalProperties: false },
)

export type AgeRatingDto = Static<typeof AgeRatingDtoSchema>

export const AgeRestrictionDtoSchema = Type.Object(
  { ageRating: AgeRatingSchema, includeUnknowns: Type.Boolean() },
  { ref: 'AgeRestrictionDto', additionalProperties: false },
)

export type AgeRestrictionDto = Static<typeof AgeRestrictionDtoSchema>

export const AnnotationDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    xPath: Type.Union([Type.String(), Type.Null()]),
    endingXPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    selectedText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commentHtml: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commentPlainText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    context: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    highlightCount: Type.Optional(Type.Integer()),
    containsSpoiler: Type.Optional(Type.Boolean()),
    pageNumber: Type.Optional(Type.Integer()),
    selectedSlotIndex: Type.Optional(Type.Integer()),
    likes: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    libraryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chapterId: Type.Integer(),
    volumeId: Type.Integer(),
    seriesId: Type.Integer(),
    libraryId: Type.Integer(),
    ownerUserId: Type.Integer(),
    ownerUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ageRating: Type.Optional(AgeRatingSchema),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastModifiedUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AnnotationDto', additionalProperties: false },
)

export type AnnotationDto = Static<typeof AnnotationDtoSchema>

export const FilterComparisonSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(15),
    Type.Literal(16),
    Type.Literal(17),
  ],
  {
    ref: 'FilterComparison',
    description:
      'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
  },
)

export type FilterComparison = Static<typeof FilterComparisonSchema>

export const AnnotationFilterFieldSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
  ],
  {
    ref: 'AnnotationFilterField',
    description:
      'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
  },
)

export type AnnotationFilterField = Static<typeof AnnotationFilterFieldSchema>

export const AnnotationFilterStatementDtoSchema = Type.Object(
  {
    comparison: Type.Optional(FilterComparisonSchema),
    field: Type.Optional(AnnotationFilterFieldSchema),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AnnotationFilterStatementDto', additionalProperties: false },
)

export type AnnotationFilterStatementDto = Static<typeof AnnotationFilterStatementDtoSchema>

export const FilterCombinationSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'FilterCombination',
  description: 'Members:\n- `0` — Or\n- `1` — And',
})

export type FilterCombination = Static<typeof FilterCombinationSchema>

export const AnnotationSortFieldSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'AnnotationSortField',
    description: 'Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color',
  },
)

export type AnnotationSortField = Static<typeof AnnotationSortFieldSchema>

export const AnnotationSortOptionDtoSchema = Type.Object(
  {
    sortField: Type.Optional(AnnotationSortFieldSchema),
    isAscending: Type.Optional(Type.Boolean()),
  },
  { ref: 'AnnotationSortOptionDto', additionalProperties: false },
)

export type AnnotationSortOptionDto = Static<typeof AnnotationSortOptionDtoSchema>

export const FilterEntityTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'FilterEntityType',
    description:
      'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
  },
)

export type FilterEntityType = Static<typeof FilterEntityTypeSchema>

export const AnnotationFilterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statements: Type.Optional(
      Type.Union([Type.Array(AnnotationFilterStatementDtoSchema), Type.Null()]),
    ),
    combination: Type.Optional(FilterCombinationSchema),
    sortOptions: Type.Optional(AnnotationSortOptionDtoSchema),
    entityType: Type.Optional(FilterEntityTypeSchema),
    limitTo: Type.Optional(Type.Integer()),
  },
  { ref: 'AnnotationFilterDto', additionalProperties: false },
)

export type AnnotationFilterDto = Static<typeof AnnotationFilterDtoSchema>

export const KavitaPlusApiNameSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
  ],
  {
    ref: 'KavitaPlusApiName',
    description:
      'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
  },
)

export type KavitaPlusApiName = Static<typeof KavitaPlusApiNameSchema>

export const DailyBucketDtoSchema = Type.Object(
  { date: Type.Optional(Type.String({ format: 'date' })), count: Type.Optional(Type.Integer()) },
  { ref: 'DailyBucketDto', additionalProperties: false },
)

export type DailyBucketDto = Static<typeof DailyBucketDtoSchema>

export const ApiUsageDtoSchema = Type.Object(
  {
    apiName: Type.Optional(KavitaPlusApiNameSchema),
    lifetimeCount: Type.Optional(Type.Integer()),
    last30DaysCount: Type.Optional(Type.Integer()),
    dailyBuckets: Type.Optional(Type.Union([Type.Array(DailyBucketDtoSchema), Type.Null()])),
  },
  { ref: 'ApiUsageDto', additionalProperties: false },
)

export type ApiUsageDto = Static<typeof ApiUsageDtoSchema>

export const ScrobbleProviderSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
  ],
  {
    ref: 'ScrobbleProvider',
    description:
      'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
  },
)

export type ScrobbleProvider = Static<typeof ScrobbleProviderSchema>

export const AppUserCollectionDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    promoted: Type.Optional(Type.Boolean()),
    ageRating: Type.Optional(AgeRatingSchema),
    itemCount: Type.Optional(Type.Integer()),
    owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastSyncUtc: Type.Optional(Type.String({ format: 'date-time' })),
    source: Type.Optional(ScrobbleProviderSchema),
    sourceUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalSourceCount: Type.Optional(Type.Integer()),
    missingSeriesFromSource: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasCoverImage: Type.Optional(Type.Boolean()),
    coverImageLocked: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppUserCollectionDto', additionalProperties: false },
)

export type AppUserCollectionDto = Static<typeof AppUserCollectionDtoSchema>

export const AppUserKoboSyncPreferencesSchema = Type.Object(
  {
    syncItemLimit: Type.Optional(Type.Integer({ minimum: 25, maximum: 100 })),
    forwardToKoboStore: Type.Optional(Type.Boolean()),
    librarySyncEnabled: Type.Optional(Type.Boolean()),
    syncLibraries: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    readingListSyncEnabled: Type.Optional(Type.Boolean()),
    syncReadingLists: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    collectionSyncEnabled: Type.Optional(Type.Boolean()),
    syncCollections: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    managedCollection: Type.Optional(Type.Integer()),
    hasManagedCollection: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'AppUserKoboSyncPreferences', additionalProperties: false },
)

export type AppUserKoboSyncPreferences = Static<typeof AppUserKoboSyncPreferencesSchema>

export const AppUserOpdsPreferencesSchema = Type.Object(
  {
    embedProgressIndicator: Type.Optional(Type.Boolean()),
    includeContinueFrom: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppUserOpdsPreferences', additionalProperties: false },
)

export type AppUserOpdsPreferences = Static<typeof AppUserOpdsPreferencesSchema>

export const AppUserSocialPreferencesSchema = Type.Object(
  {
    shareReviews: Type.Optional(Type.Boolean()),
    shareAnnotations: Type.Optional(Type.Boolean()),
    viewOtherAnnotations: Type.Optional(Type.Boolean()),
    socialLibraries: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    socialMaxAgeRating: Type.Optional(AgeRatingSchema),
    socialIncludeUnknowns: Type.Optional(Type.Boolean()),
    shareProfile: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppUserSocialPreferences', additionalProperties: false },
)

export type AppUserSocialPreferences = Static<typeof AppUserSocialPreferencesSchema>

export const AuditLogMatchExternalIdsParamsDtoSchema = Type.Object(
  {
    aniListId: Type.Optional(Type.Integer()),
    malId: Type.Optional(Type.Integer()),
    mangaBakaId: Type.Optional(Type.Integer()),
    mangaBakaEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cbrId: Type.Optional(Type.Integer()),
    hardcoverId: Type.Optional(Type.Integer()),
  },
  { ref: 'AuditLogMatchExternalIdsParamsDto', additionalProperties: false },
)

export type AuditLogMatchExternalIdsParamsDto = Static<
  typeof AuditLogMatchExternalIdsParamsDtoSchema
>

export const AuditStatusSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'AuditStatus',
  description: 'Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info',
})

export type AuditStatus = Static<typeof AuditStatusSchema>

export const AuditSubjectTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
  ],
  {
    ref: 'AuditSubjectType',
    description:
      'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
  },
)

export type AuditSubjectType = Static<typeof AuditSubjectTypeSchema>

export const AuthKeyProviderSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'AuthKeyProvider',
  description: 'Members:\n- `0` — User\n- `1` — System',
})

export type AuthKeyProvider = Static<typeof AuthKeyProviderSchema>

export const AuthKeyDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    key: Type.Union([Type.String(), Type.Null()]),
    name: Type.Union([Type.String(), Type.Null()]),
    createdAtUtc: Type.Optional(Type.String({ format: 'date-time' })),
    expiresAtUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lastAccessedAtUtc: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    provider: Type.Optional(AuthKeyProviderSchema),
  },
  { ref: 'AuthKeyDto', additionalProperties: false },
)

export type AuthKeyDto = Static<typeof AuthKeyDtoSchema>

export const AuthKeyExpiresAtDtoSchema = Type.Object(
  { expiresAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]) },
  { ref: 'AuthKeyExpiresAtDto', additionalProperties: false },
)

export type AuthKeyExpiresAtDto = Static<typeof AuthKeyExpiresAtDtoSchema>

export const AuthenticationTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'AuthenticationType',
    description:
      'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
  },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const AuthorChapterDtoSchema = Type.Object(
  {
    libraryId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AuthorChapterDto', additionalProperties: false },
)

export type AuthorChapterDto = Static<typeof AuthorChapterDtoSchema>

export const AuthorityValidationDtoSchema = Type.Object(
  { authority: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'AuthorityValidationDto', additionalProperties: false },
)

export type AuthorityValidationDto = Static<typeof AuthorityValidationDtoSchema>

export const AuthorityValidationResultSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'AuthorityValidationResult',
    description:
      'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
  },
)

export type AuthorityValidationResult = Static<typeof AuthorityValidationResultSchema>

export const BookChapterItemSchema = Type.Cyclic(
  {
    BookChapterItemSchema: Type.Object(
      {
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        part: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page: Type.Optional(Type.Integer()),
        children: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookChapterItemSchema')), Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'BookChapterItemSchema',
  { ref: 'BookChapterItem' },
)

export type BookChapterItem = Static<typeof BookChapterItemSchema>

export const MangaFormatSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'MangaFormat',
    description:
      'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
  },
)

export type MangaFormat = Static<typeof MangaFormatSchema>

export const PublicationStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'PublicationStatus',
    description:
      'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
  },
)

export type PublicationStatus = Static<typeof PublicationStatusSchema>

export const BookInfoDtoSchema = Type.Object(
  {
    bookTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    volumeId: Type.Optional(Type.Integer()),
    seriesFormat: Type.Optional(MangaFormatSchema),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chapterNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    volumeNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    libraryId: Type.Optional(Type.Integer()),
    pages: Type.Optional(Type.Integer()),
    isSpecial: Type.Optional(Type.Boolean()),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesPublicationStatus: Type.Optional(PublicationStatusSchema),
  },
  { ref: 'BookInfoDto', additionalProperties: false },
)

export type BookInfoDto = Static<typeof BookInfoDtoSchema>

export const BookPageLayoutModeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'BookPageLayoutMode',
    description:
      'Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)',
  },
)

export type BookPageLayoutMode = Static<typeof BookPageLayoutModeSchema>

export const MetadataProviderSchema = Type.Union(
  [Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'MetadataProvider',
    description: 'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
  },
)

export type MetadataProvider = Static<typeof MetadataProviderSchema>

export const SeriesDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originalName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pages: Type.Optional(Type.Integer()),
    coverImageLocked: Type.Optional(Type.Boolean()),
    lastChapterAdded: Type.Optional(Type.String({ format: 'date-time' })),
    lastChapterAddedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    userRating: Type.Optional(Type.Number()),
    hasUserRated: Type.Optional(Type.Boolean()),
    totalReads: Type.Optional(Type.Integer()),
    pagesRead: Type.Optional(Type.Integer()),
    latestReadDate: Type.Optional(Type.String({ format: 'date-time' })),
    format: Type.Optional(MangaFormatSchema),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    sortNameLocked: Type.Optional(Type.Boolean()),
    localizedNameLocked: Type.Optional(Type.Boolean()),
    nameLocked: Type.Optional(Type.Boolean()),
    wordCount: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    libraryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minHoursToRead: Type.Optional(Type.Integer()),
    maxHoursToRead: Type.Optional(Type.Integer()),
    avgHoursToRead: Type.Optional(Type.Number()),
    folderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lowestFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastFolderScanned: Type.Optional(Type.String({ format: 'date-time' })),
    hasCoverImage: Type.Optional(Type.Boolean()),
    dontMatch: Type.Optional(Type.Boolean()),
    isBlacklisted: Type.Optional(Type.Boolean()),
    isStandAlone: Type.Optional(Type.Boolean()),
    metadataProviderOverride: Type.Optional(MetadataProviderSchema),
    aniListId: Type.Optional(Type.Integer()),
    malId: Type.Optional(Type.Integer()),
    hardcoverId: Type.Optional(Type.Integer()),
    metronId: Type.Optional(Type.Integer()),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Integer()),
    mangaBakaEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cbrId: Type.Optional(Type.Integer()),
  },
  { ref: 'SeriesDto', additionalProperties: false },
)

export type SeriesDto = Static<typeof SeriesDtoSchema>

export const BookmarkDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    page: Type.Integer(),
    volumeId: Type.Integer(),
    seriesId: Type.Integer(),
    chapterId: Type.Integer(),
    imageOffset: Type.Optional(Type.Integer()),
    xPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    series: Type.Optional(SeriesDtoSchema),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BookmarkDto', additionalProperties: false },
)

export type BookmarkDto = Static<typeof BookmarkDtoSchema>

export const LibraryTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
  ],
  {
    ref: 'LibraryType',
    description:
      'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
  },
)

export type LibraryType = Static<typeof LibraryTypeSchema>

export const FileDimensionDtoSchema = Type.Object(
  {
    width: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer()),
    pageNumber: Type.Optional(Type.Integer()),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isWide: Type.Optional(Type.Boolean()),
  },
  { ref: 'FileDimensionDto', additionalProperties: false },
)

export type FileDimensionDto = Static<typeof FileDimensionDtoSchema>

export const BookmarkInfoDtoSchema = Type.Object(
  {
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesFormat: Type.Optional(MangaFormatSchema),
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    libraryType: Type.Optional(LibraryTypeSchema),
    pages: Type.Optional(Type.Integer()),
    pageDimensions: Type.Optional(Type.Union([Type.Array(FileDimensionDtoSchema), Type.Null()])),
    doublePairs: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Integer()), Type.Null()]),
    ),
  },
  { ref: 'BookmarkInfoDto', additionalProperties: false },
)

export type BookmarkInfoDto = Static<typeof BookmarkInfoDtoSchema>

export const BookmarkSearchResultDtoSchema = Type.Object(
  {
    libraryId: Type.Optional(Type.Integer()),
    volumeId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Integer()),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BookmarkSearchResultDto', additionalProperties: false },
)

export type BookmarkSearchResultDto = Static<typeof BookmarkSearchResultDtoSchema>

export const BreakPointSchema = Type.Union(
  [Type.Literal(0), Type.Literal(768), Type.Literal(1280), Type.Literal(1440)],
  {
    ref: 'BreakPoint',
    description: 'Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop',
  },
)

export type BreakPoint = Static<typeof BreakPointSchema>

export const BrowseGenreDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Union([Type.String(), Type.Null()]),
    seriesCount: Type.Optional(Type.Integer()),
    chapterCount: Type.Optional(Type.Integer()),
  },
  { ref: 'BrowseGenreDto', additionalProperties: false },
)

export type BrowseGenreDto = Static<typeof BrowseGenreDtoSchema>

export const PersonRoleSchema = Type.Union(
  [
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(15),
  ],
  {
    ref: 'PersonRole',
    description:
      'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
  },
)

export type PersonRole = Static<typeof PersonRoleSchema>

export const BrowsePersonDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Union([Type.String(), Type.Null()]),
    hasCoverImage: Type.Optional(Type.Boolean()),
    coverImageLocked: Type.Optional(Type.Boolean()),
    aliases: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    aniListId: Type.Optional(Type.Integer()),
    malId: Type.Optional(Type.Integer()),
    hardcoverId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    webLinks: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    roles: Type.Optional(Type.Union([Type.Array(PersonRoleSchema), Type.Null()])),
    seriesCount: Type.Optional(Type.Integer()),
    chapterCount: Type.Optional(Type.Integer()),
  },
  { ref: 'BrowsePersonDto', additionalProperties: false },
)

export type BrowsePersonDto = Static<typeof BrowsePersonDtoSchema>

export const BrowseTagDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Union([Type.String(), Type.Null()]),
    seriesCount: Type.Optional(Type.Integer()),
    chapterCount: Type.Optional(Type.Integer()),
  },
  { ref: 'BrowseTagDto', additionalProperties: false },
)

export type BrowseTagDto = Static<typeof BrowseTagDtoSchema>

export const BulkActionDtoSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    force: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'BulkActionDto', additionalProperties: false },
)

export type BulkActionDto = Static<typeof BulkActionDtoSchema>

export const BulkChapterSizeRequestSchema = Type.Object(
  { chapterIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'BulkChapterSizeRequest', additionalProperties: false },
)

export type BulkChapterSizeRequest = Static<typeof BulkChapterSizeRequestSchema>

export const BulkReadingListSizeRequestSchema = Type.Object(
  { readingListIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'BulkReadingListSizeRequest', additionalProperties: false },
)

export type BulkReadingListSizeRequest = Static<typeof BulkReadingListSizeRequestSchema>

export const BulkRemoveBookmarkForSeriesDtoSchema = Type.Object(
  { seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'BulkRemoveBookmarkForSeriesDto', additionalProperties: false },
)

export type BulkRemoveBookmarkForSeriesDto = Static<typeof BulkRemoveBookmarkForSeriesDtoSchema>

export const BulkSeriesSizeRequestSchema = Type.Object(
  { seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'BulkSeriesSizeRequest', additionalProperties: false },
)

export type BulkSeriesSizeRequest = Static<typeof BulkSeriesSizeRequestSchema>

export const BulkSetSeriesProfilesSchema = Type.Object(
  {
    profileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'BulkSetSeriesProfiles', additionalProperties: false },
)

export type BulkSetSeriesProfiles = Static<typeof BulkSetSeriesProfilesSchema>

export const BulkUpdateSideNavStreamVisibilityDtoSchema = Type.Object(
  { ids: Type.Union([Type.Array(Type.Integer()), Type.Null()]), visibility: Type.Boolean() },
  { ref: 'BulkUpdateSideNavStreamVisibilityDto', additionalProperties: false },
)

export type BulkUpdateSideNavStreamVisibilityDto = Static<
  typeof BulkUpdateSideNavStreamVisibilityDtoSchema
>

export const BulkVolumeSizeRequestSchema = Type.Object(
  { volumeIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'BulkVolumeSizeRequest', additionalProperties: false },
)

export type BulkVolumeSizeRequest = Static<typeof BulkVolumeSizeRequestSchema>

export const CancelKavitaPlusLicenseDtoSchema = Type.Object(
  {
    email: Type.Union([Type.String(), Type.Null()]),
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CancelKavitaPlusLicenseDto', additionalProperties: false },
)

export type CancelKavitaPlusLicenseDto = Static<typeof CancelKavitaPlusLicenseDtoSchema>

export const CblImportReasonSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
  ],
  {
    ref: 'CblImportReason',
    description:
      'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
  },
)

export type CblImportReason = Static<typeof CblImportReasonSchema>

export const CblMatchTierSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(-1),
  ],
  {
    ref: 'CblMatchTier',
    description:
      'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
  },
)

export type CblMatchTier = Static<typeof CblMatchTierSchema>

export const CblSeriesCandidateSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CblSeriesCandidate', additionalProperties: false },
)

export type CblSeriesCandidate = Static<typeof CblSeriesCandidateSchema>

export const CblBookResultSchema = Type.Object(
  {
    order: Type.Optional(Type.Integer()),
    series: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    volume: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    libraryId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    readingListName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(CblImportReasonSchema),
    matchTier: Type.Optional(CblMatchTierSchema),
    chapterId: Type.Optional(Type.Integer()),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    matchedSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    libraryType: Type.Optional(LibraryTypeSchema),
    chapterNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    candidates: Type.Optional(Type.Union([Type.Array(CblSeriesCandidateSchema), Type.Null()])),
  },
  { ref: 'CblBookResult', additionalProperties: false },
)

export type CblBookResult = Static<typeof CblBookResultSchema>

export const CblItemDecisionSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    volumeId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Integer()),
  },
  { ref: 'CblItemDecision', additionalProperties: false },
)

export type CblItemDecision = Static<typeof CblItemDecisionSchema>

export const CblImportDecisionsSchema = Type.Object(
  {
    itemResolutions: Type.Optional(
      Type.Union([Type.Record(Type.String(), CblItemDecisionSchema), Type.Null()]),
    ),
    saveAsRemapRules: Type.Optional(Type.Boolean()),
  },
  { ref: 'CblImportDecisions', additionalProperties: false },
)

export type CblImportDecisions = Static<typeof CblImportDecisionsSchema>

export const ReadingListProviderSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'ReadingListProvider',
    description: 'Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url',
  },
)

export type ReadingListProvider = Static<typeof ReadingListProviderSchema>

export const CblFinalizeRequestDtoSchema = Type.Object(
  {
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    decisions: Type.Optional(CblImportDecisionsSchema),
    provider: Type.Optional(ReadingListProviderSchema),
    repoPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sha: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    promote: Type.Optional(Type.Boolean()),
  },
  { ref: 'CblFinalizeRequestDto', additionalProperties: false },
)

export type CblFinalizeRequestDto = Static<typeof CblFinalizeRequestDtoSchema>

export const CblImportResultSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'CblImportResult',
    description: 'Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success',
  },
)

export type CblImportResult = Static<typeof CblImportResultSchema>

export const CblImportSummaryDtoSchema = Type.Object(
  {
    cblName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    results: Type.Optional(Type.Union([Type.Array(CblBookResultSchema), Type.Null()])),
    success: Type.Optional(CblImportResultSchema),
    successfulInserts: Type.Optional(Type.Union([Type.Array(CblBookResultSchema), Type.Null()])),
    isUpdate: Type.Optional(Type.Boolean()),
    readingListId: Type.Optional(Type.Integer()),
  },
  { ref: 'CblImportSummaryDto', additionalProperties: false },
)

export type CblImportSummaryDto = Static<typeof CblImportSummaryDtoSchema>

export const CblReValidateRequestDtoSchema = Type.Object(
  { fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'CblReValidateRequestDto', additionalProperties: false },
)

export type CblReValidateRequestDto = Static<typeof CblReValidateRequestDtoSchema>

export const CblRemapRuleKindSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'CblRemapRuleKind',
    description: 'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter',
  },
)

export type CblRemapRuleKind = Static<typeof CblRemapRuleKindSchema>

export const CblRepoItemDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isDirectory: Type.Optional(Type.Boolean()),
    sha: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    existingReadingListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    alreadySynced: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'CblRepoItemDto', additionalProperties: false },
)

export type CblRepoItemDto = Static<typeof CblRepoItemDtoSchema>

export const GithubRateLimitDtoSchema = Type.Object(
  {
    remaining: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    resetsAtUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    isLow: Type.Optional(Type.Boolean({ readOnly: true })),
    isExhausted: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'GithubRateLimitDto', additionalProperties: false },
)

export type GithubRateLimitDto = Static<typeof GithubRateLimitDtoSchema>

export const CblRepoBrowseResultDtoSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(CblRepoItemDtoSchema), Type.Null()])),
    rateLimit: Type.Optional(GithubRateLimitDtoSchema),
    fromCache: Type.Optional(Type.Boolean()),
  },
  { ref: 'CblRepoBrowseResultDto', additionalProperties: false },
)

export type CblRepoBrowseResultDto = Static<typeof CblRepoBrowseResultDtoSchema>

export const CblRepoImportRequestDtoSchema = Type.Object(
  { items: Type.Optional(Type.Union([Type.Array(CblRepoItemDtoSchema), Type.Null()])) },
  { ref: 'CblRepoImportRequestDto', additionalProperties: false },
)

export type CblRepoImportRequestDto = Static<typeof CblRepoImportRequestDtoSchema>

export const CblSavedFileDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provider: Type.Optional(ReadingListProviderSchema),
    repoPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sha: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CblSavedFileDto', additionalProperties: false },
)

export type CblSavedFileDto = Static<typeof CblSavedFileDtoSchema>

export const ChangeEmailOnLicenseDtoSchema = Type.Object(
  {
    oldEmail: Type.Union([Type.String(), Type.Null()]),
    newEmail: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ChangeEmailOnLicenseDto', additionalProperties: false },
)

export type ChangeEmailOnLicenseDto = Static<typeof ChangeEmailOnLicenseDtoSchema>

export const RatingAuthoritySchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'RatingAuthority',
  description: 'Members:\n- `0` — User\n- `1` — Critic',
})

export type RatingAuthority = Static<typeof RatingAuthoritySchema>

export const UserReviewDtoSchema = Type.Object(
  {
    tagline: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    body: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bodyJustText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    libraryId: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userId: Type.Optional(Type.Integer()),
    totalVotes: Type.Optional(Type.Integer()),
    rating: Type.Optional(Type.Number()),
    rawBody: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    score: Type.Optional(Type.Integer()),
    siteUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isExternal: Type.Optional(Type.Boolean()),
    provider: Type.Optional(ScrobbleProviderSchema),
    authority: Type.Optional(RatingAuthoritySchema),
  },
  { ref: 'UserReviewDto', additionalProperties: false },
)

export type UserReviewDto = Static<typeof UserReviewDtoSchema>

export const RatingDtoSchema = Type.Object(
  {
    averageScore: Type.Optional(Type.Integer()),
    provider: Type.Optional(ScrobbleProviderSchema),
    authority: Type.Optional(RatingAuthoritySchema),
    providerUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RatingDto', additionalProperties: false },
)

export type RatingDto = Static<typeof RatingDtoSchema>

export const ChapterDetailPlusDtoSchema = Type.Object(
  {
    rating: Type.Optional(Type.Number()),
    hasBeenRated: Type.Optional(Type.Boolean()),
    reviews: Type.Optional(Type.Union([Type.Array(UserReviewDtoSchema), Type.Null()])),
    ratings: Type.Optional(Type.Union([Type.Array(RatingDtoSchema), Type.Null()])),
  },
  { ref: 'ChapterDetailPlusDto', additionalProperties: false },
)

export type ChapterDetailPlusDto = Static<typeof ChapterDetailPlusDtoSchema>

export const MangaFileDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    filePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pages: Type.Optional(Type.Integer()),
    bytes: Type.Optional(Type.Integer()),
    format: Type.Optional(MangaFormatSchema),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    extension: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    koreaderHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MangaFileDto', additionalProperties: false },
)

export type MangaFileDto = Static<typeof MangaFileDtoSchema>

export const PersonDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Union([Type.String(), Type.Null()]),
    hasCoverImage: Type.Optional(Type.Boolean()),
    coverImageLocked: Type.Optional(Type.Boolean()),
    aliases: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    aniListId: Type.Optional(Type.Integer()),
    malId: Type.Optional(Type.Integer()),
    hardcoverId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    webLinks: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    roles: Type.Optional(Type.Union([Type.Array(PersonRoleSchema), Type.Null()])),
  },
  { ref: 'PersonDto', additionalProperties: false },
)

export type PersonDto = Static<typeof PersonDtoSchema>

export const GenreTagDtoSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), title: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'GenreTagDto', additionalProperties: false },
)

export type GenreTagDto = Static<typeof GenreTagDtoSchema>

export const TagDtoSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), title: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'TagDto', additionalProperties: false },
)

export type TagDto = Static<typeof TagDtoSchema>

export const ChapterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    range: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    minNumber: Type.Optional(Type.Number()),
    maxNumber: Type.Optional(Type.Number()),
    sortOrder: Type.Optional(Type.Number()),
    pages: Type.Optional(Type.Integer()),
    isSpecial: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    files: Type.Optional(Type.Union([Type.Array(MangaFileDtoSchema), Type.Null()])),
    pagesRead: Type.Optional(Type.Integer()),
    totalReads: Type.Optional(Type.Integer()),
    lastReadingProgressUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastReadingProgress: Type.Optional(Type.String({ format: 'date-time' })),
    coverImageLocked: Type.Optional(Type.Boolean()),
    volumeId: Type.Optional(Type.Integer()),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastModifiedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    releaseDate: Type.Optional(Type.String({ format: 'date-time' })),
    titleName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ageRating: Type.Optional(AgeRatingSchema),
    wordCount: Type.Optional(Type.Integer()),
    volumeTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minHoursToRead: Type.Optional(Type.Integer()),
    maxHoursToRead: Type.Optional(Type.Integer()),
    avgHoursToRead: Type.Optional(Type.Number()),
    webLinks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isbn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    writers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    coverArtists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    publishers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    characters: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    pencillers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    inkers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    imprints: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    colorists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    letterers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    editors: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    translators: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    teams: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    locations: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(GenreTagDtoSchema), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(TagDtoSchema), Type.Null()])),
    publicationStatus: Type.Optional(PublicationStatusSchema),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    count: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
    languageLocked: Type.Optional(Type.Boolean()),
    summaryLocked: Type.Optional(Type.Boolean()),
    ageRatingLocked: Type.Optional(Type.Boolean()),
    publicationStatusLocked: Type.Optional(Type.Boolean()),
    genresLocked: Type.Optional(Type.Boolean()),
    tagsLocked: Type.Optional(Type.Boolean()),
    writerLocked: Type.Optional(Type.Boolean()),
    characterLocked: Type.Optional(Type.Boolean()),
    coloristLocked: Type.Optional(Type.Boolean()),
    editorLocked: Type.Optional(Type.Boolean()),
    inkerLocked: Type.Optional(Type.Boolean()),
    imprintLocked: Type.Optional(Type.Boolean()),
    lettererLocked: Type.Optional(Type.Boolean()),
    pencillerLocked: Type.Optional(Type.Boolean()),
    publisherLocked: Type.Optional(Type.Boolean()),
    translatorLocked: Type.Optional(Type.Boolean()),
    teamLocked: Type.Optional(Type.Boolean()),
    locationLocked: Type.Optional(Type.Boolean()),
    coverArtistLocked: Type.Optional(Type.Boolean()),
    releaseDateLocked: Type.Optional(Type.Boolean()),
    titleNameLocked: Type.Optional(Type.Boolean()),
    sortOrderLocked: Type.Optional(Type.Boolean()),
    hasCoverImage: Type.Optional(Type.Boolean()),
    format: Type.Optional(MangaFormatSchema),
    aniListId: Type.Optional(Type.Integer()),
    malId: Type.Optional(Type.Integer()),
    hardcoverId: Type.Optional(Type.Integer()),
    metronId: Type.Optional(Type.Integer()),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Integer()),
    cbrId: Type.Optional(Type.Integer()),
  },
  { ref: 'ChapterDto', additionalProperties: false },
)

export type ChapterDto = Static<typeof ChapterDtoSchema>

export const ChapterInfoDtoSchema = Type.Object(
  {
    chapterNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    volumeNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    volumeId: Type.Optional(Type.Integer()),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesFormat: Type.Optional(MangaFormatSchema),
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    libraryType: Type.Optional(LibraryTypeSchema),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pages: Type.Optional(Type.Integer()),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isSpecial: Type.Optional(Type.Boolean()),
    subtitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesTotalPages: Type.Optional(Type.Integer()),
    seriesTotalPagesRead: Type.Optional(Type.Integer()),
    seriesPublicationStatus: Type.Optional(PublicationStatusSchema),
    pageDimensions: Type.Optional(Type.Union([Type.Array(FileDimensionDtoSchema), Type.Null()])),
    doublePairs: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Integer()), Type.Null()]),
    ),
  },
  { ref: 'ChapterInfoDto', additionalProperties: false },
)

export type ChapterInfoDto = Static<typeof ChapterInfoDtoSchema>

export const ChapterRestoreInfoDtoSchema = Type.Object(
  {
    chapterId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    seriesTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    removedAtUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ChapterRestoreInfoDto', additionalProperties: false },
)

export type ChapterRestoreInfoDto = Static<typeof ChapterRestoreInfoDtoSchema>

export const CharacterRoleSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'CharacterRole',
  description: 'Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background',
})

export type CharacterRole = Static<typeof CharacterRoleSchema>

export const CheckForFilesInFolderRootsDtoSchema = Type.Object(
  { roots: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
  { ref: 'CheckForFilesInFolderRootsDto', additionalProperties: false },
)

export type CheckForFilesInFolderRootsDto = Static<typeof CheckForFilesInFolderRootsDtoSchema>

export const ClientDeviceTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
  ],
  {
    ref: 'ClientDeviceType',
    description:
      'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
  },
)

export type ClientDeviceType = Static<typeof ClientDeviceTypeSchema>

export const ClientDevicePlatformSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
  ],
  {
    ref: 'ClientDevicePlatform',
    description:
      'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
  },
)

export type ClientDevicePlatform = Static<typeof ClientDevicePlatformSchema>

export const ClientInfoDtoSchema = Type.Object(
  {
    userAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ipAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authType: Type.Optional(AuthenticationTypeSchema),
    clientType: Type.Optional(ClientDeviceTypeSchema),
    appVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    browser: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    browserVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platform: Type.Optional(ClientDevicePlatformSchema),
    deviceType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    screenWidth: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    screenHeight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    orientation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ClientInfoDto', additionalProperties: false },
)

export type ClientInfoDto = Static<typeof ClientInfoDtoSchema>

export const ClientDeviceDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    friendlyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uiFingerprint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    currentClientInfo: Type.Optional(ClientInfoDtoSchema),
    firstSeenUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastSeenUtc: Type.Optional(Type.String({ format: 'date-time' })),
    ownerUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ownerUserId: Type.Optional(Type.Integer()),
  },
  { ref: 'ClientDeviceDto', additionalProperties: false },
)

export type ClientDeviceDto = Static<typeof ClientDeviceDtoSchema>

export const ClientDeviceTypeStatCountSchema = Type.Object(
  { value: Type.Optional(ClientDeviceTypeSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'ClientDeviceTypeStatCount', additionalProperties: false },
)

export type ClientDeviceTypeStatCount = Static<typeof ClientDeviceTypeStatCountSchema>

export const CollectionTagBulkAddDtoSchema = Type.Object(
  {
    collectionTagId: Type.Optional(Type.Integer()),
    collectionTagTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'CollectionTagBulkAddDto', additionalProperties: false },
)

export type CollectionTagBulkAddDto = Static<typeof CollectionTagBulkAddDtoSchema>

export const ColorScapeDtoSchema = Type.Object(
  {
    primary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    secondary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ColorScapeDto', additionalProperties: false },
)

export type ColorScapeDto = Static<typeof ColorScapeDtoSchema>

export const ConfirmEmailDtoSchema = Type.Object(
  {
    email: Type.String({ minLength: 1 }),
    token: Type.String({ minLength: 1 }),
    password: Type.String({ minLength: 6, maxLength: 256 }),
    username: Type.String({ minLength: 1 }),
  },
  { ref: 'ConfirmEmailDto', additionalProperties: false },
)

export type ConfirmEmailDto = Static<typeof ConfirmEmailDtoSchema>

export const ConfirmEmailUpdateDtoSchema = Type.Object(
  { email: Type.String({ minLength: 1 }), token: Type.String({ minLength: 1 }) },
  { ref: 'ConfirmEmailUpdateDto', additionalProperties: false },
)

export type ConfirmEmailUpdateDto = Static<typeof ConfirmEmailUpdateDtoSchema>

export const ConfirmMigrationEmailDtoSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ConfirmMigrationEmailDto', additionalProperties: false },
)

export type ConfirmMigrationEmailDto = Static<typeof ConfirmMigrationEmailDtoSchema>

export const ConfirmPasswordResetDtoSchema = Type.Object(
  {
    email: Type.String({ minLength: 1 }),
    token: Type.String({ minLength: 1 }),
    password: Type.String({ minLength: 6, maxLength: 256 }),
  },
  { ref: 'ConfirmPasswordResetDto', additionalProperties: false },
)

export type ConfirmPasswordResetDto = Static<typeof ConfirmPasswordResetDtoSchema>

export const ConflictResolutionSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'ConflictResolution',
    description: 'Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace',
  },
)

export type ConflictResolution = Static<typeof ConflictResolutionSchema>

export const CopySettingsFromLibraryDtoSchema = Type.Object(
  {
    sourceLibraryId: Type.Optional(Type.Integer()),
    targetLibraryIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    includeType: Type.Optional(Type.Boolean()),
  },
  { ref: 'CopySettingsFromLibraryDto', additionalProperties: false },
)

export type CopySettingsFromLibraryDto = Static<typeof CopySettingsFromLibraryDtoSchema>

export const CoverImageSizeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'CoverImageSize',
    description: 'Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge',
  },
)

export type CoverImageSize = Static<typeof CoverImageSizeSchema>

export const EmailDevicePlatformSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'EmailDevicePlatform',
    description: 'Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo',
  },
)

export type EmailDevicePlatform = Static<typeof EmailDevicePlatformSchema>

export const CreateEmailDeviceDtoSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    platform: EmailDevicePlatformSchema,
    emailAddress: Type.String({ minLength: 1 }),
  },
  { ref: 'CreateEmailDeviceDto', additionalProperties: false },
)

export type CreateEmailDeviceDto = Static<typeof CreateEmailDeviceDtoSchema>

export const CreatePersonalToCDtoSchema = Type.Object(
  {
    chapterId: Type.Integer(),
    volumeId: Type.Integer(),
    seriesId: Type.Integer(),
    libraryId: Type.Integer(),
    pageNumber: Type.Integer(),
    title: Type.Union([Type.String(), Type.Null()]),
    bookScrollId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    selectedText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CreatePersonalToCDto', additionalProperties: false },
)

export type CreatePersonalToCDto = Static<typeof CreatePersonalToCDtoSchema>

export const CreateReadingListDtoSchema = Type.Object(
  { title: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'CreateReadingListDto', additionalProperties: false },
)

export type CreateReadingListDto = Static<typeof CreateReadingListDtoSchema>

export const CreateRemapRuleDtoSchema = Type.Object(
  {
    cblSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    cblVolume: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cblNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    volumeId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    chapterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'CreateRemapRuleDto', additionalProperties: false },
)

export type CreateRemapRuleDto = Static<typeof CreateRemapRuleDtoSchema>

export const DashboardStreamTypeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'DashboardStreamType',
    description:
      'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
  },
)

export type DashboardStreamType = Static<typeof DashboardStreamTypeSchema>

export const DashboardStreamDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Union([Type.String(), Type.Null()]),
    isProvided: Type.Optional(Type.Boolean()),
    order: Type.Optional(Type.Integer()),
    smartFilterEncoded: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    smartFilterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    streamType: Type.Optional(DashboardStreamTypeSchema),
    visible: Type.Optional(Type.Boolean()),
    entityType: Type.Optional(FilterEntityTypeSchema),
  },
  { ref: 'DashboardStreamDto', additionalProperties: false },
)

export type DashboardStreamDto = Static<typeof DashboardStreamDtoSchema>

export const DateTimeStatCountWithFormatSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ format: 'date-time' })),
    count: Type.Optional(Type.Integer()),
    format: Type.Optional(MangaFormatSchema),
  },
  { ref: 'DateTimeStatCountWithFormat', additionalProperties: false },
)

export type DateTimeStatCountWithFormat = Static<typeof DateTimeStatCountWithFormatSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
  ],
  {
    ref: 'DayOfWeek',
    description:
      'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
  },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const DayOfWeekStatCountSchema = Type.Object(
  { value: Type.Optional(DayOfWeekSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'DayOfWeekStatCount', additionalProperties: false },
)

export type DayOfWeekStatCount = Static<typeof DayOfWeekStatCountSchema>

export const DecodeFilterDtoSchema = Type.Object(
  { encodedFilter: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'DecodeFilterDto', additionalProperties: false },
)

export type DecodeFilterDto = Static<typeof DecodeFilterDtoSchema>

export const DeleteChaptersDtoSchema = Type.Object(
  { chapterIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'DeleteChaptersDto', additionalProperties: false },
)

export type DeleteChaptersDto = Static<typeof DeleteChaptersDtoSchema>

export const DeleteCollectionsDtoSchema = Type.Object(
  { collectionIds: Type.Array(Type.Integer()) },
  { ref: 'DeleteCollectionsDto', additionalProperties: false },
)

export type DeleteCollectionsDto = Static<typeof DeleteCollectionsDtoSchema>

export const DeleteReadingListsDtoSchema = Type.Object(
  { readingListIds: Type.Array(Type.Integer()) },
  { ref: 'DeleteReadingListsDto', additionalProperties: false },
)

export type DeleteReadingListsDto = Static<typeof DeleteReadingListsDtoSchema>

export const DeleteSeriesDtoSchema = Type.Object(
  { seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'DeleteSeriesDto', additionalProperties: false },
)

export type DeleteSeriesDto = Static<typeof DeleteSeriesDtoSchema>

export const DeviceClientBreakdownDtoSchema = Type.Object(
  {
    records: Type.Optional(Type.Union([Type.Array(ClientDeviceTypeStatCountSchema), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'DeviceClientBreakdownDto', additionalProperties: false },
)

export type DeviceClientBreakdownDto = Static<typeof DeviceClientBreakdownDtoSchema>

export const DirectoryDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fullPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DirectoryDto', additionalProperties: false },
)

export type DirectoryDto = Static<typeof DirectoryDtoSchema>

export const DownloadBookmarkDtoSchema = Type.Object(
  { bookmarks: Type.Array(BookmarkDtoSchema) },
  { ref: 'DownloadBookmarkDto', additionalProperties: false },
)

export type DownloadBookmarkDto = Static<typeof DownloadBookmarkDtoSchema>

export const DownloadableSiteThemeDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cssUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cssFile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    previewUrls: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    alreadyDownloaded: Type.Optional(Type.Boolean()),
    sha: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastCompatibleVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isCompatible: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DownloadableSiteThemeDto', additionalProperties: false },
)

export type DownloadableSiteThemeDto = Static<typeof DownloadableSiteThemeDtoSchema>

export const EditionEntryTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'EditionEntryType',
    description: 'Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other',
  },
)

export type EditionEntryType = Static<typeof EditionEntryTypeSchema>

export const EmailDeviceDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    platform: Type.Optional(EmailDevicePlatformSchema),
  },
  { ref: 'EmailDeviceDto', additionalProperties: false },
)

export type EmailDeviceDto = Static<typeof EmailDeviceDtoSchema>

export const EmailHistoryDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    sent: Type.Optional(Type.Boolean()),
    sendDate: Type.Optional(Type.String({ format: 'date-time' })),
    emailTemplate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    toUserName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EmailHistoryDto', additionalProperties: false },
)

export type EmailHistoryDto = Static<typeof EmailHistoryDtoSchema>

export const EmailTestResultDtoSchema = Type.Object(
  {
    successful: Type.Optional(Type.Boolean()),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EmailTestResultDto', additionalProperties: false },
)

export type EmailTestResultDto = Static<typeof EmailTestResultDtoSchema>

export const EncodeFormatSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'EncodeFormat',
    description: 'Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG',
  },
)

export type EncodeFormat = Static<typeof EncodeFormatSchema>

export const FontProviderSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'FontProvider',
  description: 'Members:\n- `1` — System\n- `2` — User',
})

export type FontProvider = Static<typeof FontProviderSchema>

export const EpubFontDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provider: Type.Optional(FontProviderSchema),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    style: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    weight: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EpubFontDto', additionalProperties: false },
)

export type EpubFontDto = Static<typeof EpubFontDtoSchema>

export const ExternalChapterDtoSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    issueNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    criticRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    userRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    writers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    artists: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    coverImageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    issueUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mangaBakaWorkId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    criticReviews: Type.Optional(Type.Union([Type.Array(UserReviewDtoSchema), Type.Null()])),
    userReviews: Type.Optional(Type.Union([Type.Array(UserReviewDtoSchema), Type.Null()])),
  },
  { ref: 'ExternalChapterDto', additionalProperties: false },
)

export type ExternalChapterDto = Static<typeof ExternalChapterDtoSchema>

export const ExternalCoverImageTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
  ],
  {
    ref: 'ExternalCoverImageType',
    description:
      'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
  },
)

export type ExternalCoverImageType = Static<typeof ExternalCoverImageTypeSchema>

export const ExternalCoverResponseDtoSchema = Type.Object(
  {
    url: Type.Union([Type.String(), Type.Null()]),
    type: Type.Optional(ExternalCoverImageTypeSchema),
    number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ExternalCoverResponseDto', additionalProperties: false },
)

export type ExternalCoverResponseDto = Static<typeof ExternalCoverResponseDtoSchema>

export const ExternalEditionDtoSchema = Type.Object(
  {
    id: Type.Union([Type.String(), Type.Null()]),
    title: Type.Union([Type.String(), Type.Null()]),
    format: Type.Union([Type.String(), Type.Null()]),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(EditionEntryTypeSchema),
    mainCount: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ExternalEditionDto', additionalProperties: false },
)

export type ExternalEditionDto = Static<typeof ExternalEditionDtoSchema>

export const PlusMediaFormatSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4), Type.Literal(5)],
  {
    ref: 'PlusMediaFormat',
    description:
      'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
  },
)

export type PlusMediaFormat = Static<typeof PlusMediaFormatSchema>

export const ExternalMetadataIdsDtoSchema = Type.Object(
  {
    malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mangabakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mangaBakaEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    isStandAlone: Type.Optional(Type.Boolean()),
    cbrId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    plusMediaFormat: Type.Optional(PlusMediaFormatSchema),
  },
  { ref: 'ExternalMetadataIdsDto', additionalProperties: false },
)

export type ExternalMetadataIdsDto = Static<typeof ExternalMetadataIdsDtoSchema>

export const LocalizedTitleDtoSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isPrimary: Type.Optional(Type.Boolean()),
    isOfficial: Type.Optional(Type.Boolean()),
  },
  { ref: 'LocalizedTitleDto', additionalProperties: false },
)

export type LocalizedTitleDto = Static<typeof LocalizedTitleDtoSchema>

export const SeriesStaffDtoSchema = Type.Object(
  {
    name: Type.Union([Type.String(), Type.Null()]),
    firstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Union([Type.String(), Type.Null()]),
    role: Type.Union([Type.String(), Type.Null()]),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeriesStaffDto', additionalProperties: false },
)

export type SeriesStaffDto = Static<typeof SeriesStaffDtoSchema>

export const TagWeightSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4), Type.Literal(5)],
  {
    ref: 'TagWeight',
    description:
      'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
  },
)

export type TagWeight = Static<typeof TagWeightSchema>

export const MetadataTagDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    rank: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    isGeneralSpoiler: Type.Optional(Type.Boolean({ readOnly: true })),
    isMediaSpoiler: Type.Optional(Type.Boolean({ readOnly: true })),
    isAdult: Type.Optional(Type.Boolean({ readOnly: true })),
    tagWeight: Type.Optional(TagWeightSchema),
  },
  { ref: 'MetadataTagDto', additionalProperties: false },
)

export type MetadataTagDto = Static<typeof MetadataTagDtoSchema>

export const RelationKindSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(16),
  ],
  {
    ref: 'RelationKind',
    description:
      'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
  },
)

export type RelationKind = Static<typeof RelationKindSchema>

export const SeriesCharacterSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Union([Type.String(), Type.Null()]),
    url: Type.Union([Type.String(), Type.Null()]),
    imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    role: Type.Optional(CharacterRoleSchema),
  },
  { ref: 'SeriesCharacter', additionalProperties: false },
)

export type SeriesCharacter = Static<typeof SeriesCharacterSchema>

export const ExternalSeriesDetailDtoSchema = Type.Cyclic(
  {
    SeriesRelationshipSchema: Type.Object(
      {
        aniListId: Type.Optional(Type.Integer()),
        malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        mangabakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        seriesName: Type.Optional(ALMediaTitleSchema),
        relation: Type.Optional(RelationKindSchema),
        provider: Type.Optional(ScrobbleProviderSchema),
        format: Type.Optional(PlusMediaFormatSchema),
        series: Type.Optional(Type.Ref('ExternalSeriesDetailDtoSchema')),
        metadataProvider: Type.Optional(MetadataProviderSchema),
      },
      { additionalProperties: false },
    ),
    ExternalSeriesDetailDtoSchema: Type.Object(
      {
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titles: Type.Optional(ALMediaTitleSchema),
        localizedTitles: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Array(LocalizedTitleDtoSchema)),
            Type.Null(),
          ]),
        ),
        aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        cbrId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        isStandAlone: Type.Optional(Type.Boolean()),
        mangabakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        synonyms: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        plusMediaFormat: Type.Optional(PlusMediaFormatSchema),
        siteUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        coverUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        staff: Type.Optional(Type.Union([Type.Array(SeriesStaffDtoSchema), Type.Null()])),
        tags: Type.Optional(Type.Union([Type.Array(MetadataTagDtoSchema), Type.Null()])),
        summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ageRating: Type.Optional(AgeRatingSchema),
        ageRatingRaw: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        provider: Type.Optional(ScrobbleProviderSchema),
        startDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        averageScore: Type.Optional(Type.Integer()),
        chapters: Type.Optional(Type.Integer()),
        volumes: Type.Optional(Type.Integer()),
        relations: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesRelationshipSchema')), Type.Null()]),
        ),
        characters: Type.Optional(Type.Union([Type.Array(SeriesCharacterSchema), Type.Null()])),
        ratings: Type.Optional(Type.Union([Type.Array(RatingDtoSchema), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        chapterDtos: Type.Optional(Type.Union([Type.Array(ExternalChapterDtoSchema), Type.Null()])),
        editions: Type.Optional(Type.Union([Type.Array(ExternalEditionDtoSchema), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'ExternalSeriesDetailDtoSchema',
  { ref: 'ExternalSeriesDetailDto' },
)

export type ExternalSeriesDetailDto = Static<typeof ExternalSeriesDetailDtoSchema>

export const SeriesRelationshipSchema = Type.Cyclic(
  {
    ExternalSeriesDetailDtoSchema: Type.Object(
      {
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titles: Type.Optional(ALMediaTitleSchema),
        localizedTitles: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Array(LocalizedTitleDtoSchema)),
            Type.Null(),
          ]),
        ),
        aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        cbrId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        isStandAlone: Type.Optional(Type.Boolean()),
        mangabakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        synonyms: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        plusMediaFormat: Type.Optional(PlusMediaFormatSchema),
        siteUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        coverUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        staff: Type.Optional(Type.Union([Type.Array(SeriesStaffDtoSchema), Type.Null()])),
        tags: Type.Optional(Type.Union([Type.Array(MetadataTagDtoSchema), Type.Null()])),
        summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ageRating: Type.Optional(AgeRatingSchema),
        ageRatingRaw: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        provider: Type.Optional(ScrobbleProviderSchema),
        startDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        endDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        averageScore: Type.Optional(Type.Integer()),
        chapters: Type.Optional(Type.Integer()),
        volumes: Type.Optional(Type.Integer()),
        relations: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesRelationshipSchema')), Type.Null()]),
        ),
        characters: Type.Optional(Type.Union([Type.Array(SeriesCharacterSchema), Type.Null()])),
        ratings: Type.Optional(Type.Union([Type.Array(RatingDtoSchema), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        chapterDtos: Type.Optional(Type.Union([Type.Array(ExternalChapterDtoSchema), Type.Null()])),
        editions: Type.Optional(Type.Union([Type.Array(ExternalEditionDtoSchema), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesRelationshipSchema: Type.Object(
      {
        aniListId: Type.Optional(Type.Integer()),
        malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        mangabakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        seriesName: Type.Optional(ALMediaTitleSchema),
        relation: Type.Optional(RelationKindSchema),
        provider: Type.Optional(ScrobbleProviderSchema),
        format: Type.Optional(PlusMediaFormatSchema),
        series: Type.Optional(Type.Ref('ExternalSeriesDetailDtoSchema')),
        metadataProvider: Type.Optional(MetadataProviderSchema),
      },
      { additionalProperties: false },
    ),
  },
  'SeriesRelationshipSchema',
  { ref: 'SeriesRelationship' },
)

export type SeriesRelationship = Static<typeof SeriesRelationshipSchema>

export const RecommendationSourceSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'RecommendationSource',
    description: 'Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized',
  },
)

export type RecommendationSource = Static<typeof RecommendationSourceSchema>

export const ExternalSeriesDtoSchema = Type.Object(
  {
    name: Type.Union([Type.String(), Type.Null()]),
    coverUrl: Type.Union([Type.String(), Type.Null()]),
    url: Type.Union([Type.String(), Type.Null()]),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    provider: Type.Optional(ScrobbleProviderSchema),
    metadataProvider: Type.Optional(MetadataProviderSchema),
    recommendationSource: Type.Optional(RecommendationSourceSchema),
    ageRating: Type.Optional(AgeRatingSchema),
  },
  { ref: 'ExternalSeriesDto', additionalProperties: false },
)

export type ExternalSeriesDto = Static<typeof ExternalSeriesDtoSchema>

export const ExternalSeriesMatchDtoSchema = Type.Object(
  {
    series: Type.Optional(ExternalSeriesDetailDtoSchema),
    matchRating: Type.Optional(Type.Number()),
  },
  { ref: 'ExternalSeriesMatchDto', additionalProperties: false },
)

export type ExternalSeriesMatchDto = Static<typeof ExternalSeriesMatchDtoSchema>

export const ExternalSourceDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.Union([Type.String(), Type.Null()]),
    host: Type.Union([Type.String(), Type.Null()]),
    apiKey: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ExternalSourceDto', additionalProperties: false },
)

export type ExternalSourceDto = Static<typeof ExternalSourceDtoSchema>

export const MetadataFieldTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'MetadataFieldType',
  description: 'Members:\n- `0` — Genre\n- `1` — Tag',
})

export type MetadataFieldType = Static<typeof MetadataFieldTypeSchema>

export const MetadataFieldMappingDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    sourceType: Type.Optional(MetadataFieldTypeSchema),
    destinationType: Type.Optional(MetadataFieldTypeSchema),
    sourceValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    destinationValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    excludeFromSource: Type.Optional(Type.Boolean()),
  },
  { ref: 'MetadataFieldMappingDto', additionalProperties: false },
)

export type MetadataFieldMappingDto = Static<typeof MetadataFieldMappingDtoSchema>

export const FieldMappingsDtoSchema = Type.Object(
  {
    blacklist: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    whitelist: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ageRatingMappings: Type.Optional(
      Type.Union([Type.Record(Type.String(), AgeRatingSchema), Type.Null()]),
    ),
    fieldMappings: Type.Optional(
      Type.Union([Type.Array(MetadataFieldMappingDtoSchema), Type.Null()]),
    ),
  },
  { ref: 'FieldMappingsDto', additionalProperties: false },
)

export type FieldMappingsDto = Static<typeof FieldMappingsDtoSchema>

export const SeriesNameLanguageDtoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeriesNameLanguageDto', additionalProperties: false },
)

export type SeriesNameLanguageDto = Static<typeof SeriesNameLanguageDtoSchema>

export const MetadataSettingFieldSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(20),
    Type.Literal(21),
    Type.Literal(22),
    Type.Literal(23),
    Type.Literal(24),
    Type.Literal(25),
    Type.Literal(40),
  ],
  {
    ref: 'MetadataSettingField',
    description:
      'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
  },
)

export type MetadataSettingField = Static<typeof MetadataSettingFieldSchema>

export const MetadataSettingsDtoSchema = Type.Object(
  {
    blacklist: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    whitelist: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ageRatingMappings: Type.Optional(
      Type.Union([Type.Record(Type.String(), AgeRatingSchema), Type.Null()]),
    ),
    fieldMappings: Type.Optional(
      Type.Union([Type.Array(MetadataFieldMappingDtoSchema), Type.Null()]),
    ),
    enabled: Type.Optional(Type.Boolean()),
    enableExtendedMetadataProcessing: Type.Optional(Type.Boolean()),
    enableSummary: Type.Optional(Type.Boolean()),
    enablePublicationStatus: Type.Optional(Type.Boolean()),
    enableAgeRating: Type.Optional(Type.Boolean()),
    enableRelationships: Type.Optional(Type.Boolean()),
    enablePeople: Type.Optional(Type.Boolean()),
    enableStartDate: Type.Optional(Type.Boolean()),
    enableLocalizedName: Type.Optional(Type.Boolean()),
    enableName: Type.Optional(Type.Boolean()),
    enableCoverImage: Type.Optional(Type.Boolean()),
    enableChapterSummary: Type.Optional(Type.Boolean()),
    enableChapterReleaseDate: Type.Optional(Type.Boolean()),
    enableChapterTitle: Type.Optional(Type.Boolean()),
    enableChapterPublisher: Type.Optional(Type.Boolean()),
    enableChapterCoverImage: Type.Optional(Type.Boolean()),
    enableVolumeCoverImage: Type.Optional(Type.Boolean()),
    enableGenres: Type.Optional(Type.Boolean()),
    enableTags: Type.Optional(Type.Boolean()),
    firstLastPeopleNaming: Type.Optional(Type.Boolean()),
    externalAgeRatingMappings: Type.Optional(
      Type.Union([Type.Record(Type.String(), AgeRatingSchema), Type.Null()]),
    ),
    globalLanguageTitleSettings: Type.Optional(SeriesNameLanguageDtoSchema),
    libraryLanguageTitleOverrides: Type.Optional(
      Type.Union([Type.Record(Type.String(), SeriesNameLanguageDtoSchema), Type.Null()]),
    ),
    overrides: Type.Optional(Type.Union([Type.Array(MetadataSettingFieldSchema), Type.Null()])),
    personRoles: Type.Optional(Type.Union([Type.Array(PersonRoleSchema), Type.Null()])),
    filterAboveWeight: Type.Optional(TagWeightSchema),
  },
  { ref: 'MetadataSettingsDto', additionalProperties: false },
)

export type MetadataSettingsDto = Static<typeof MetadataSettingsDtoSchema>

export const FieldMappingsImportResultDtoSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    resultingMetadataSettings: Type.Optional(MetadataSettingsDtoSchema),
    ageRatingConflicts: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'FieldMappingsImportResultDto', additionalProperties: false },
)

export type FieldMappingsImportResultDto = Static<typeof FieldMappingsImportResultDtoSchema>

export const FileExtensionDtoSchema = Type.Object(
  {
    extension: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    format: Type.Optional(MangaFormatSchema),
    totalSize: Type.Optional(Type.Integer()),
    totalFiles: Type.Optional(Type.Integer()),
  },
  { ref: 'FileExtensionDto', additionalProperties: false },
)

export type FileExtensionDto = Static<typeof FileExtensionDtoSchema>

export const FileExtensionBreakdownDtoSchema = Type.Object(
  {
    totalFileSize: Type.Optional(Type.Integer()),
    fileBreakdown: Type.Optional(Type.Union([Type.Array(FileExtensionDtoSchema), Type.Null()])),
  },
  { ref: 'FileExtensionBreakdownDto', additionalProperties: false },
)

export type FileExtensionBreakdownDto = Static<typeof FileExtensionBreakdownDtoSchema>

export const FileTypeGroupSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'FileTypeGroup',
    description: 'Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images',
  },
)

export type FileTypeGroup = Static<typeof FileTypeGroupSchema>

export const FolderWatchFallbackReasonSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'FolderWatchFallbackReason',
  description: 'Members:\n- `0` — Errors\n- `1` — MissedChange',
})

export type FolderWatchFallbackReason = Static<typeof FolderWatchFallbackReasonSchema>

export const FolderWatchMethodSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'FolderWatchMethod',
    description:
      'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
  },
)

export type FolderWatchMethod = Static<typeof FolderWatchMethodSchema>

export const FolderWatchModeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'FolderWatchMode',
    description:
      'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
  },
)

export type FolderWatchMode = Static<typeof FolderWatchModeSchema>

export const FolderWatchStatusDtoSchema = Type.Object(
  {
    mode: Type.Optional(FolderWatchModeSchema),
    method: Type.Optional(FolderWatchMethodSchema),
    reason: Type.Optional(FolderWatchFallbackReasonSchema),
    folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    successes: Type.Optional(Type.Integer()),
    successesNeeded: Type.Optional(Type.Integer()),
    needsLibraryScan: Type.Optional(Type.Boolean()),
    enableFolderWatching: Type.Optional(Type.Boolean()),
  },
  { ref: 'FolderWatchStatusDto', additionalProperties: false },
)

export type FolderWatchStatusDto = Static<typeof FolderWatchStatusDtoSchema>

export const FontDeleteResultDtoSchema = Type.Object(
  { deleted: Type.Optional(Type.Boolean()), inUse: Type.Optional(Type.Boolean()) },
  { ref: 'FontDeleteResultDto', additionalProperties: false },
)

export type FontDeleteResultDto = Static<typeof FontDeleteResultDtoSchema>

export const GenreTagDtoStatCountSchema = Type.Object(
  { value: Type.Optional(GenreTagDtoSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'GenreTagDtoStatCount', additionalProperties: false },
)

export type GenreTagDtoStatCount = Static<typeof GenreTagDtoStatCountSchema>

export const GroupedSeriesDtoSchema = Type.Object(
  {
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    libraryType: Type.Optional(LibraryTypeSchema),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    chapterId: Type.Optional(Type.Integer()),
    volumeId: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    format: Type.Optional(MangaFormatSchema),
    count: Type.Optional(Type.Integer()),
  },
  { ref: 'GroupedSeriesDto', additionalProperties: false },
)

export type GroupedSeriesDto = Static<typeof GroupedSeriesDtoSchema>

export const RgbaColorSchema = Type.Object(
  {
    r: Type.Optional(Type.Integer()),
    g: Type.Optional(Type.Integer()),
    b: Type.Optional(Type.Integer()),
    a: Type.Optional(Type.Number()),
  },
  { ref: 'RgbaColor', additionalProperties: false },
)

export type RgbaColor = Static<typeof RgbaColorSchema>

export const HighlightSlotSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    slotNumber: Type.Optional(Type.Integer()),
    color: Type.Optional(RgbaColorSchema),
  },
  { ref: 'HighlightSlot', additionalProperties: false },
)

export type HighlightSlot = Static<typeof HighlightSlotSchema>

export const HourEstimateRangeDtoSchema = Type.Object(
  {
    minHours: Type.Optional(Type.Integer()),
    maxHours: Type.Optional(Type.Integer()),
    avgHours: Type.Optional(Type.Number()),
    wordCount: Type.Optional(Type.Integer()),
    pageCount: Type.Optional(Type.Integer()),
  },
  { ref: 'HourEstimateRangeDto', additionalProperties: false },
)

export type HourEstimateRangeDto = Static<typeof HourEstimateRangeDtoSchema>

export const IFilterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    combination: Type.Optional(FilterCombinationSchema),
    limitTo: Type.Optional(Type.Integer()),
    entityType: Type.Optional(FilterEntityTypeSchema),
  },
  { ref: 'IFilterDto', additionalProperties: false },
)

export type IFilterDto = Static<typeof IFilterDtoSchema>

export const IdentityProviderSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'IdentityProvider',
  description: 'Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)',
})

export type IdentityProvider = Static<typeof IdentityProviderSchema>

export const ImportModeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'ImportMode',
  description: 'Members:\n- `0` — Replace\n- `1` — Merge',
})

export type ImportMode = Static<typeof ImportModeSchema>

export const ImportSettingsDtoSchema = Type.Object(
  {
    importMode: Type.Optional(ImportModeSchema),
    resolution: Type.Optional(ConflictResolutionSchema),
    whitelist: Type.Optional(Type.Boolean()),
    blacklist: Type.Optional(Type.Boolean()),
    ageRatings: Type.Optional(Type.Boolean()),
    fieldMappings: Type.Optional(Type.Boolean()),
    ageRatingConflictResolutions: Type.Optional(
      Type.Union([Type.Record(Type.String(), ConflictResolutionSchema), Type.Null()]),
    ),
  },
  { ref: 'ImportSettingsDto', additionalProperties: false },
)

export type ImportSettingsDto = Static<typeof ImportSettingsDtoSchema>

export const ImportFieldMappingsDtoSchema = Type.Object(
  { settings: Type.Optional(ImportSettingsDtoSchema), data: Type.Optional(FieldMappingsDtoSchema) },
  { ref: 'ImportFieldMappingsDto', additionalProperties: false },
)

export type ImportFieldMappingsDto = Static<typeof ImportFieldMappingsDtoSchema>

export const Int32StatCountSchema = Type.Object(
  { value: Type.Optional(Type.Integer()), count: Type.Optional(Type.Integer()) },
  { ref: 'Int32StatCount', additionalProperties: false },
)

export type Int32StatCount = Static<typeof Int32StatCountSchema>

export const InviteUserDtoSchema = Type.Object(
  {
    email: Type.String({ minLength: 1 }),
    roles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    libraries: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    ageRestriction: Type.Optional(AgeRestrictionDtoSchema),
  },
  { ref: 'InviteUserDto', additionalProperties: false },
)

export type InviteUserDto = Static<typeof InviteUserDtoSchema>

export const InviteUserResponseSchema = Type.Object(
  {
    emailLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    emailSent: Type.Optional(Type.Boolean()),
    invalidEmail: Type.Optional(Type.Boolean()),
  },
  { ref: 'InviteUserResponse', additionalProperties: false },
)

export type InviteUserResponse = Static<typeof InviteUserResponseSchema>

export const JobDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdAtUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lastExecutionUtc: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    cron: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'JobDto', additionalProperties: false },
)

export type JobDto = Static<typeof JobDtoSchema>

export const JumpKeyDtoSchema = Type.Object(
  {
    size: Type.Optional(Type.Integer()),
    key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'JumpKeyDto', additionalProperties: false },
)

export type JumpKeyDto = Static<typeof JumpKeyDtoSchema>

export const KavitaLocaleSchema = Type.Object(
  {
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    renderName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    translationCompletion: Type.Optional(Type.Number()),
    isRtL: Type.Optional(Type.Boolean()),
    hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'KavitaLocale', additionalProperties: false },
)

export type KavitaLocale = Static<typeof KavitaLocaleSchema>

export const KavitaPlusAuditCategorySchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'KavitaPlusAuditCategory',
    description:
      'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
  },
)

export type KavitaPlusAuditCategory = Static<typeof KavitaPlusAuditCategorySchema>

export const KavitaPlusEventTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(13),
    Type.Literal(20),
    Type.Literal(21),
    Type.Literal(22),
    Type.Literal(30),
    Type.Literal(31),
    Type.Literal(40),
    Type.Literal(41),
    Type.Literal(50),
    Type.Literal(51),
    Type.Literal(52),
    Type.Literal(53),
    Type.Literal(54),
    Type.Literal(55),
    Type.Literal(56),
    Type.Literal(57),
    Type.Literal(60),
    Type.Literal(61),
    Type.Literal(62),
    Type.Literal(80),
    Type.Literal(81),
  ],
  {
    ref: 'KavitaPlusEventType',
    description:
      'Members:\n- `0` — SeriesMatched\n- `1` — SeriesMatchFailed\n- `2` — SeriesBlacklisted\n- `3` — SeriesMatchFixed\n- `4` — SeriesDontMatchSet\n- `5` — SeriesMetadataProviderOverrideSet\n- `10` — MetadataFetched\n- `11` — MetadataUpdated\n- `13` — CoverUpdated\n- `20` — ChapterMetadataUpdated\n- `21` — ChapterCoverUpdated\n- `22` — VolumeCoverUpdated\n- `30` — PersonCoverUpdated\n- `31` — PersonAliasAdded\n- `40` — CollectionSynced\n- `41` — CollectionItemAdded\n- `50` — ScrobbleEventCreated\n- `51` — ScrobbleEventUpdated\n- `52` — ScrobbleEventSent\n- `53` — ScrobbleEventFailed\n- `54` — ScrobbleRateLimitHit\n- `55` — ScrobbleEventSkipped\n- `56` — ScrobbleHoldRemoved\n- `57` — ScrobbleHoldAdded\n- `60` — SyncStarted\n- `61` — SyncCompleted\n- `62` — SyncFailed\n- `80` — SystemTokenRefresh\n- `81` — SystemProviderInfoSync',
  },
)

export type KavitaPlusEventType = Static<typeof KavitaPlusEventTypeSchema>

export const MetadataFieldChangeKindSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(15),
  ],
  {
    ref: 'MetadataFieldChangeKind',
    description:
      'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
  },
)

export type MetadataFieldChangeKind = Static<typeof MetadataFieldChangeKindSchema>

export const MetadataFieldChangeDtoSchema = Type.Object(
  {
    field: Type.Optional(MetadataFieldChangeKindSchema),
    from: Type.Optional(Type.Any()),
    to: Type.Optional(Type.Any()),
    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MetadataFieldChangeDto', additionalProperties: false },
)

export type MetadataFieldChangeDto = Static<typeof MetadataFieldChangeDtoSchema>

export const ScrobbleEventTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
  ],
  {
    ref: 'ScrobbleEventType',
    description:
      'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
  },
)

export type ScrobbleEventType = Static<typeof ScrobbleEventTypeSchema>

export const ScrobbleReadStatusSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
  ],
  {
    ref: 'ScrobbleReadStatus',
    description:
      'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
  },
)

export type ScrobbleReadStatus = Static<typeof ScrobbleReadStatusSchema>

export const KavitaPlusScrobbleDetailsDtoSchema = Type.Object(
  {
    scrobbleEventType: Type.Optional(ScrobbleEventTypeSchema),
    chapterNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    volumeNumber: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    percentRead: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    rating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    reviewBody: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    readStatus: Type.Optional(ScrobbleReadStatusSchema),
    provider: Type.Optional(ScrobbleProviderSchema),
    libraryType: Type.Optional(LibraryTypeSchema),
  },
  { ref: 'KavitaPlusScrobbleDetailsDto', additionalProperties: false },
)

export type KavitaPlusScrobbleDetailsDto = Static<typeof KavitaPlusScrobbleDetailsDtoSchema>

export const KavitaPlusAuditMatchDetailsDtoSchema = Type.Object(
  {
    matchedName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    before: Type.Optional(AuditLogMatchExternalIdsParamsDtoSchema),
    after: Type.Optional(AuditLogMatchExternalIdsParamsDtoSchema),
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dontMatch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    previousProvider: Type.Optional(MetadataProviderSchema),
    newProvider: Type.Optional(MetadataProviderSchema),
    isProviderOverride: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'KavitaPlusAuditMatchDetailsDto', additionalProperties: false },
)

export type KavitaPlusAuditMatchDetailsDto = Static<typeof KavitaPlusAuditMatchDetailsDtoSchema>

export const KavitaPlusAuditSyncDetailsDtoSchema = Type.Object(
  {
    collectionName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stackId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    itemCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    missingCount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    collectionUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasMal: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hasAniList: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    seriesMatched: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'KavitaPlusAuditSyncDetailsDto', additionalProperties: false },
)

export type KavitaPlusAuditSyncDetailsDto = Static<typeof KavitaPlusAuditSyncDetailsDtoSchema>

export const MetadataFetchTriggerSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'MetadataFetchTrigger',
    description:
      'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
  },
)

export type MetadataFetchTrigger = Static<typeof MetadataFetchTriggerSchema>

export const KavitaPlusAuditMetadataExtrasDtoSchema = Type.Object(
  {
    coverUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    issueNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    volumeNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    personName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    aliasAdded: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fetchTrigger: Type.Optional(MetadataFetchTriggerSchema),
  },
  { ref: 'KavitaPlusAuditMetadataExtrasDto', additionalProperties: false },
)

export type KavitaPlusAuditMetadataExtrasDto = Static<typeof KavitaPlusAuditMetadataExtrasDtoSchema>

export const KavitaPlusUserInfoSchema = Type.Object(
  { username: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'KavitaPlusUserInfo', additionalProperties: false },
)

export type KavitaPlusUserInfo = Static<typeof KavitaPlusUserInfoSchema>

export const KavitaPlusAuditSystemDetailsDtoSchema = Type.Object(
  {
    provider: Type.Optional(ScrobbleProviderSchema),
    validUntilUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    userInfo: Type.Optional(KavitaPlusUserInfoSchema),
  },
  { ref: 'KavitaPlusAuditSystemDetailsDto', additionalProperties: false },
)

export type KavitaPlusAuditSystemDetailsDto = Static<typeof KavitaPlusAuditSystemDetailsDtoSchema>

export const KavitaPlusAuditEntryDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    category: Type.Optional(KavitaPlusAuditCategorySchema),
    eventType: Type.Optional(KavitaPlusEventTypeSchema),
    status: Type.Optional(AuditStatusSchema),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    libraryId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subjectType: Type.Optional(AuditSubjectTypeSchema),
    subjectId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    userId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    diff: Type.Optional(Type.Union([Type.Array(MetadataFieldChangeDtoSchema), Type.Null()])),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scrobbleErrorId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    scrobbleDetails: Type.Optional(KavitaPlusScrobbleDetailsDtoSchema),
    matchDetails: Type.Optional(KavitaPlusAuditMatchDetailsDtoSchema),
    syncDetails: Type.Optional(KavitaPlusAuditSyncDetailsDtoSchema),
    metadataExtras: Type.Optional(KavitaPlusAuditMetadataExtrasDtoSchema),
    systemDetails: Type.Optional(KavitaPlusAuditSystemDetailsDtoSchema),
    canRetry: Type.Optional(Type.Boolean()),
  },
  { ref: 'KavitaPlusAuditEntryDto', additionalProperties: false },
)

export type KavitaPlusAuditEntryDto = Static<typeof KavitaPlusAuditEntryDtoSchema>

export const KavitaPlusAuditFilterDtoSchema = Type.Object(
  {
    category: Type.Optional(KavitaPlusAuditCategorySchema),
    status: Type.Optional(AuditStatusSchema),
    subjectType: Type.Optional(AuditSubjectTypeSchema),
    provider: Type.Optional(ScrobbleProviderSchema),
    userId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fromUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    toUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    search: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'KavitaPlusAuditFilterDto', additionalProperties: false },
)

export type KavitaPlusAuditFilterDto = Static<typeof KavitaPlusAuditFilterDtoSchema>

export const KavitaPlusAuditSeriesInfoDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isMatched: Type.Optional(Type.Boolean()),
    aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metronId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cbrId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    isStandAlone: Type.Optional(Type.Boolean()),
    metadataProvider: Type.Optional(MetadataProviderSchema),
    nextRefreshUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lastRefreshedUtc: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    recentEvents: Type.Optional(
      Type.Union([Type.Array(KavitaPlusAuditEntryDtoSchema), Type.Null()]),
    ),
  },
  { ref: 'KavitaPlusAuditSeriesInfoDto', additionalProperties: false },
)

export type KavitaPlusAuditSeriesInfoDto = Static<typeof KavitaPlusAuditSeriesInfoDtoSchema>

export const KavitaPlusAuditStatsDtoSchema = Type.Object(
  {
    events24H: Type.Optional(Type.Integer()),
    failures24H: Type.Optional(Type.Integer()),
    unresolvedMatchFailures: Type.Optional(Type.Integer()),
    matchedSeriesCount: Type.Optional(Type.Integer()),
    totalEligibleSeriesCount: Type.Optional(Type.Integer()),
    staleMatchesCount: Type.Optional(Type.Integer()),
    blacklistedSeriesCount: Type.Optional(Type.Integer()),
    scrobbleQueueCount: Type.Optional(Type.Integer()),
  },
  { ref: 'KavitaPlusAuditStatsDto', additionalProperties: false },
)

export type KavitaPlusAuditStatsDto = Static<typeof KavitaPlusAuditStatsDtoSchema>

export const KavitaPlusBillingIntervalSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'KavitaPlusBillingInterval',
    description: 'Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year',
  },
)

export type KavitaPlusBillingInterval = Static<typeof KavitaPlusBillingIntervalSchema>

export const KavitaPlusLicenseUsageDtoSchema = Type.Object(
  {
    generatedAtUtc: Type.Optional(Type.String({ format: 'date-time' })),
    stats: Type.Optional(Type.Union([Type.Array(ApiUsageDtoSchema), Type.Null()])),
  },
  { ref: 'KavitaPlusLicenseUsageDto', additionalProperties: false },
)

export type KavitaPlusLicenseUsageDto = Static<typeof KavitaPlusLicenseUsageDtoSchema>

export const KavitaPlusMyAuditStatsDtoSchema = Type.Object(
  {
    events24H: Type.Optional(Type.Integer()),
    failures24H: Type.Optional(Type.Integer()),
    scrobbleQueueCount: Type.Optional(Type.Integer()),
  },
  { ref: 'KavitaPlusMyAuditStatsDto', additionalProperties: false },
)

export type KavitaPlusMyAuditStatsDto = Static<typeof KavitaPlusMyAuditStatsDtoSchema>

export const KavitaPlusProductInfoDtoSchema = Type.Object(
  {
    productName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    priceAmount: Type.Optional(Type.Integer()),
    priceCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    billingInterval: Type.Optional(KavitaPlusBillingIntervalSchema),
  },
  { ref: 'KavitaPlusProductInfoDto', additionalProperties: false },
)

export type KavitaPlusProductInfoDto = Static<typeof KavitaPlusProductInfoDtoSchema>

export const KavitaPlusProviderHealthIncidentTypeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2)],
  {
    ref: 'KavitaPlusProviderHealthIncidentType',
    description: 'Members:\n- `1` — Degraded\n- `2` — Down',
  },
)

export type KavitaPlusProviderHealthIncidentType = Static<
  typeof KavitaPlusProviderHealthIncidentTypeSchema
>

export const KavitaPlusProviderHealthStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'KavitaPlusProviderHealthStatus',
    description: 'Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down',
  },
)

export type KavitaPlusProviderHealthStatus = Static<typeof KavitaPlusProviderHealthStatusSchema>

export const KavitaPlusProviderIncidentDtoSchema = Type.Object(
  {
    startedAtUtc: Type.Optional(Type.String({ format: 'date-time' })),
    endedAtUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    type: Type.Optional(KavitaPlusProviderHealthIncidentTypeSchema),
  },
  { ref: 'KavitaPlusProviderIncidentDto', additionalProperties: false },
)

export type KavitaPlusProviderIncidentDto = Static<typeof KavitaPlusProviderIncidentDtoSchema>

export const KavitaPlusProviderHealthSnapshotDtoSchema = Type.Object(
  {
    provider: Type.Optional(ScrobbleProviderSchema),
    avgLatencyMs: Type.Optional(Type.Number()),
    status: Type.Optional(KavitaPlusProviderHealthStatusSchema),
    lastIncident: Type.Optional(KavitaPlusProviderIncidentDtoSchema),
  },
  { ref: 'KavitaPlusProviderHealthSnapshotDto', additionalProperties: false },
)

export type KavitaPlusProviderHealthSnapshotDto = Static<
  typeof KavitaPlusProviderHealthSnapshotDtoSchema
>

export const KavitaPlusRegistrationErrorCodeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'KavitaPlusRegistrationErrorCode',
    description:
      'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
  },
)

export type KavitaPlusRegistrationErrorCode = Static<typeof KavitaPlusRegistrationErrorCodeSchema>

export const KavitaPlusRegisterResultDtoSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    isSubscriptionActive: Type.Optional(Type.Boolean()),
    errorCode: Type.Optional(KavitaPlusRegistrationErrorCodeSchema),
  },
  { ref: 'KavitaPlusRegisterResultDto', additionalProperties: false },
)

export type KavitaPlusRegisterResultDto = Static<typeof KavitaPlusRegisterResultDtoSchema>

export const KavitaPlusSubscriptionStateSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'KavitaPlusSubscriptionState',
    description:
      'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
  },
)

export type KavitaPlusSubscriptionState = Static<typeof KavitaPlusSubscriptionStateSchema>

export const KepubifyCheckStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'KepubifyCheckStatus',
    description: 'Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported',
  },
)

export type KepubifyCheckStatus = Static<typeof KepubifyCheckStatusSchema>

export const KepubifyOffReasonSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'KepubifyOffReason',
    description:
      'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
  },
)

export type KepubifyOffReason = Static<typeof KepubifyOffReasonSchema>

export const KepubifySourceSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'KepubifySource',
  description: 'Members:\n- `0` — Shipped\n- `1` — Custom',
})

export type KepubifySource = Static<typeof KepubifySourceSchema>

export const KepubifyStatusDtoSchema = Type.Object(
  {
    status: Type.Optional(KepubifyCheckStatusSchema),
    source: Type.Optional(KepubifySourceSchema),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reason: Type.Optional(KepubifyOffReasonSchema),
  },
  { ref: 'KepubifyStatusDto', additionalProperties: false },
)

export type KepubifyStatusDto = Static<typeof KepubifyStatusDtoSchema>

export const KeyBindSchema = Type.Object(
  {
    key: Type.Union([Type.String(), Type.Null()]),
    control: Type.Optional(Type.Boolean()),
    shift: Type.Optional(Type.Boolean()),
    meta: Type.Optional(Type.Boolean()),
    alt: Type.Optional(Type.Boolean()),
    controllerSequence: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'KeyBind', additionalProperties: false },
)

export type KeyBind = Static<typeof KeyBindSchema>

export const KoboSyncPointDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    deviceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    removedChapterCount: Type.Optional(Type.Integer()),
    lastSync: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'KoboSyncPointDto', additionalProperties: false },
)

export type KoboSyncPointDto = Static<typeof KoboSyncPointDtoSchema>

export const KoreaderBookDtoSchema = Type.Object(
  {
    document: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    device_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    device: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    percentage: Type.Optional(Type.Number()),
    progress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.Optional(Type.Integer()),
  },
  { ref: 'KoreaderBookDto', additionalProperties: false },
)

export type KoreaderBookDto = Static<typeof KoreaderBookDtoSchema>

export const KoreaderProgressUpdateDtoSchema = Type.Object(
  {
    document: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'KoreaderProgressUpdateDto', additionalProperties: false },
)

export type KoreaderProgressUpdateDto = Static<typeof KoreaderProgressUpdateDtoSchema>

export const LanguageDtoSchema = Type.Object(
  {
    isoCode: Type.Union([Type.String(), Type.Null()]),
    title: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'LanguageDto', additionalProperties: false },
)

export type LanguageDto = Static<typeof LanguageDtoSchema>

export const LayoutModeSchema = Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
  ref: 'LayoutMode',
  description: 'Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)',
})

export type LayoutMode = Static<typeof LayoutModeSchema>

export const LibraryDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(LibraryTypeSchema),
    lastScanned: Type.Optional(Type.String({ format: 'date-time' })),
    folderWatchMode: Type.Optional(FolderWatchModeSchema),
    includeInDashboard: Type.Optional(Type.Boolean()),
    includeInRecommended: Type.Optional(Type.Boolean()),
    manageCollections: Type.Optional(Type.Boolean()),
    manageReadingLists: Type.Optional(Type.Boolean()),
    includeInSearch: Type.Optional(Type.Boolean()),
    allowScrobbling: Type.Optional(Type.Boolean()),
    folders: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    collapseSeriesRelationships: Type.Optional(Type.Boolean()),
    libraryFileTypes: Type.Optional(Type.Union([Type.Array(FileTypeGroupSchema), Type.Null()])),
    excludePatterns: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    allowMetadataMatching: Type.Optional(Type.Boolean()),
    enableMetadata: Type.Optional(Type.Boolean()),
    removePrefixForSortName: Type.Optional(Type.Boolean()),
    inheritWebLinksFromFirstChapter: Type.Optional(Type.Boolean()),
    defaultLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadataProvider: Type.Optional(MetadataProviderSchema),
    hasCoverImage: Type.Optional(Type.Boolean()),
  },
  { ref: 'LibraryDto', additionalProperties: false },
)

export type LibraryDto = Static<typeof LibraryDtoSchema>

export const LibraryDtoStatCountSchema = Type.Object(
  { value: Type.Optional(LibraryDtoSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'LibraryDtoStatCount', additionalProperties: false },
)

export type LibraryDtoStatCount = Static<typeof LibraryDtoStatCountSchema>

export const LicenseInfoDtoSchema = Type.Object(
  {
    state: Type.Optional(KavitaPlusSubscriptionStateSchema),
    isActive: Type.Optional(Type.Boolean()),
    isCancelled: Type.Optional(Type.Boolean()),
    expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
    nextChargeDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    subscribedSince: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    productName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    priceAmount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    priceCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    billingInterval: Type.Optional(KavitaPlusBillingIntervalSchema),
    hasActiveDiscount: Type.Optional(Type.Boolean()),
    isValidVersion: Type.Optional(Type.Boolean()),
    registeredEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalMonthsSubbed: Type.Optional(Type.Integer()),
    hasLicense: Type.Optional(Type.Boolean()),
    installId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pastDue: Type.Optional(Type.Boolean()),
    discordId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discordUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasDiscordSet: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'LicenseInfoDto', additionalProperties: false },
)

export type LicenseInfoDto = Static<typeof LicenseInfoDtoSchema>

export const LoginDtoSchema = Type.Object(
  {
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    apiKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LoginDto', additionalProperties: false },
)

export type LoginDto = Static<typeof LoginDtoSchema>

export const MalStackDtoSchema = Type.Object(
  {
    title: Type.Union([Type.String(), Type.Null()]),
    stackId: Type.Integer(),
    url: Type.Union([Type.String(), Type.Null()]),
    author: Type.Union([Type.String(), Type.Null()]),
    seriesCount: Type.Integer(),
    restackCount: Type.Integer(),
    existingId: Type.Optional(Type.Integer()),
  },
  { ref: 'MalStackDto', additionalProperties: false },
)

export type MalStackDto = Static<typeof MalStackDtoSchema>

export const MatchStateOptionSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'MatchStateOption',
    description:
      'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
  },
)

export type MatchStateOption = Static<typeof MatchStateOptionSchema>

export const ManageMatchFilterDtoSchema = Type.Object(
  {
    matchStateOption: Type.Optional(MatchStateOptionSchema),
    libraryType: Type.Optional(Type.Integer()),
    searchTerm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ManageMatchFilterDto', additionalProperties: false },
)

export type ManageMatchFilterDto = Static<typeof ManageMatchFilterDtoSchema>

export const ManageMatchSeriesDtoSchema = Type.Object(
  {
    series: Type.Optional(SeriesDtoSchema),
    isMatched: Type.Optional(Type.Boolean()),
    validUntilUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ManageMatchSeriesDto', additionalProperties: false },
)

export type ManageMatchSeriesDto = Static<typeof ManageMatchSeriesDtoSchema>

export const MangaFormatStatCountSchema = Type.Object(
  { value: Type.Optional(MangaFormatSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'MangaFormatStatCount', additionalProperties: false },
)

export type MangaFormatStatCount = Static<typeof MangaFormatStatCountSchema>

export const MarkChapterReadDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Integer()),
    generateReadingSession: Type.Optional(Type.Boolean()),
  },
  { ref: 'MarkChapterReadDto', additionalProperties: false },
)

export type MarkChapterReadDto = Static<typeof MarkChapterReadDtoSchema>

export const MarkMultipleSeriesAsReadDtoSchema = Type.Object(
  {
    seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    generateReadingSession: Type.Optional(Type.Boolean()),
  },
  { ref: 'MarkMultipleSeriesAsReadDto', additionalProperties: false },
)

export type MarkMultipleSeriesAsReadDto = Static<typeof MarkMultipleSeriesAsReadDtoSchema>

export const MarkReadDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    generateReadingSession: Type.Optional(Type.Boolean()),
  },
  { ref: 'MarkReadDto', additionalProperties: false },
)

export type MarkReadDto = Static<typeof MarkReadDtoSchema>

export const MarkVolumeReadDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    volumeId: Type.Optional(Type.Integer()),
    generateReadingSession: Type.Optional(Type.Boolean()),
  },
  { ref: 'MarkVolumeReadDto', additionalProperties: false },
)

export type MarkVolumeReadDto = Static<typeof MarkVolumeReadDtoSchema>

export const MarkVolumesReadDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    volumeIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    chapterIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    generateReadingSession: Type.Optional(Type.Boolean()),
  },
  { ref: 'MarkVolumesReadDto', additionalProperties: false },
)

export type MarkVolumesReadDto = Static<typeof MarkVolumesReadDtoSchema>

export const MatchSeriesDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    query: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isStandAlone: Type.Optional(Type.Boolean()),
    provider: Type.Optional(MetadataProviderSchema),
  },
  { ref: 'MatchSeriesDto', additionalProperties: false },
)

export type MatchSeriesDto = Static<typeof MatchSeriesDtoSchema>

export const MatchSeriesInfoDtoSchema = Type.Object(
  {
    hasMatch: Type.Optional(Type.Boolean()),
    isLegacy: Type.Optional(Type.Boolean()),
    plusMediaFormat: Type.Optional(PlusMediaFormatSchema),
    libraryType: Type.Optional(LibraryTypeSchema),
    metadataProvider: Type.Optional(MetadataProviderSchema),
    seriesFormat: Type.Optional(MangaFormatSchema),
    mangaBakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cbrId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mangaBakaEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isStandalone: Type.Optional(Type.Boolean()),
  },
  { ref: 'MatchSeriesInfoDto', additionalProperties: false },
)

export type MatchSeriesInfoDto = Static<typeof MatchSeriesInfoDtoSchema>

export const MatchSeriesResultDtoSchema = Type.Object(
  {
    provider: Type.Optional(MetadataProviderSchema),
    matches: Type.Optional(Type.Union([Type.Array(ExternalSeriesMatchDtoSchema), Type.Null()])),
  },
  { ref: 'MatchSeriesResultDto', additionalProperties: false },
)

export type MatchSeriesResultDto = Static<typeof MatchSeriesResultDtoSchema>

export const MatchedExternalSeriesCountDtoSchema = Type.Object(
  {
    totalCount: Type.Optional(Type.Integer()),
    dontMatchCount: Type.Optional(Type.Integer()),
    notMatchedCount: Type.Optional(Type.Integer()),
    erroredCount: Type.Optional(Type.Integer()),
  },
  { ref: 'MatchedExternalSeriesCountDto', additionalProperties: false },
)

export type MatchedExternalSeriesCountDto = Static<typeof MatchedExternalSeriesCountDtoSchema>

export const MediaErrorProducerSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'MediaErrorProducer',
    description:
      'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
  },
)

export type MediaErrorProducer = Static<typeof MediaErrorProducerSchema>

export const MediaErrorDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    extension: Type.Union([Type.String(), Type.Null()]),
    filePath: Type.Union([Type.String(), Type.Null()]),
    details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    producer: Type.Optional(MediaErrorProducerSchema),
    reason: Type.Optional(MediaErrorReasonSchema),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    libraryId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    libraryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isDismissed: Type.Optional(Type.Boolean()),
    lastSeenUtc: Type.Optional(Type.String({ format: 'date-time' })),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'MediaErrorDto', additionalProperties: false },
)

export type MediaErrorDto = Static<typeof MediaErrorDtoSchema>

export const MemberDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isPending: Type.Optional(Type.Boolean()),
    ageRestriction: Type.Optional(AgeRestrictionDtoSchema),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastActive: Type.Optional(Type.String({ format: 'date-time' })),
    lastActiveUtc: Type.Optional(Type.String({ format: 'date-time' })),
    libraries: Type.Optional(Type.Union([Type.Array(LibraryDtoSchema), Type.Null()])),
    roles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    identityProvider: Type.Optional(IdentityProviderSchema),
  },
  { ref: 'MemberDto', additionalProperties: false },
)

export type MemberDto = Static<typeof MemberDtoSchema>

export const MemberInfoDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'MemberInfoDto', additionalProperties: false },
)

export type MemberInfoDto = Static<typeof MemberInfoDtoSchema>

export const MostReadAuthorsDtoSchema = Type.Object(
  {
    authorId: Type.Optional(Type.Integer()),
    authorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totalChaptersRead: Type.Optional(Type.Integer()),
    chapters: Type.Optional(Type.Union([Type.Array(AuthorChapterDtoSchema), Type.Null()])),
  },
  { ref: 'MostReadAuthorsDto', additionalProperties: false },
)

export type MostReadAuthorsDto = Static<typeof MostReadAuthorsDtoSchema>

export const NextExpectedChapterDtoSchema = Type.Object(
  {
    chapterNumber: Type.Optional(Type.Number()),
    volumeNumber: Type.Optional(Type.Number()),
    expectedDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NextExpectedChapterDto', additionalProperties: false },
)

export type NextExpectedChapterDto = Static<typeof NextExpectedChapterDtoSchema>

export const OAuthUpstreamSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'OAuthUpstream',
    description:
      'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
  },
)

export type OAuthUpstream = Static<typeof OAuthUpstreamSchema>

export const OidcConfigDtoSchema = Type.Object(
  {
    autoLogin: Type.Optional(Type.Boolean()),
    disablePasswordAuthentication: Type.Optional(Type.Boolean()),
    providerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authority: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    clientId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provisionAccounts: Type.Optional(Type.Boolean()),
    requireVerifiedEmail: Type.Optional(Type.Boolean()),
    syncUserSettings: Type.Optional(Type.Boolean()),
    rolesPrefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rolesClaim: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    customScopes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    defaultRoles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    defaultLibraries: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    defaultAgeRestriction: Type.Optional(AgeRatingSchema),
    defaultIncludeUnknowns: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'OidcConfigDto', additionalProperties: false },
)

export type OidcConfigDto = Static<typeof OidcConfigDtoSchema>

export const OidcPublicConfigDtoSchema = Type.Object(
  {
    autoLogin: Type.Optional(Type.Boolean()),
    disablePasswordAuthentication: Type.Optional(Type.Boolean()),
    providerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'OidcPublicConfigDto', additionalProperties: false },
)

export type OidcPublicConfigDto = Static<typeof OidcPublicConfigDtoSchema>

export const PageLayoutModeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'PageLayoutMode',
  description: 'Members:\n- `0` — Cards\n- `1` — List',
})

export type PageLayoutMode = Static<typeof PageLayoutModeSchema>

export const PageSplitOptionSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'PageSplitOption',
    description:
      'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
  },
)

export type PageSplitOption = Static<typeof PageSplitOptionSchema>

export const ParseBulkRequestDtoSchema = Type.Object(
  {
    names: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    libraryType: Type.Optional(LibraryTypeSchema),
  },
  { ref: 'ParseBulkRequestDto', additionalProperties: false },
)

export type ParseBulkRequestDto = Static<typeof ParseBulkRequestDtoSchema>

export const ParseResultDtoSchema = Type.Object(
  {
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesYear: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minChapterNumber: Type.Optional(Type.Number()),
    maxChapterNumber: Type.Optional(Type.Number()),
    minVolumeNumber: Type.Optional(Type.Number()),
    maxVolumeNumber: Type.Optional(Type.Number()),
  },
  { ref: 'ParseResultDto', additionalProperties: false },
)

export type ParseResultDto = Static<typeof ParseResultDtoSchema>

export const ParseBulkResponseDtoSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Union([Type.Record(Type.String(), ParseResultDtoSchema), Type.Null()]),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    errorCounts: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'ParseBulkResponseDto', additionalProperties: false },
)

export type ParseBulkResponseDto = Static<typeof ParseBulkResponseDtoSchema>

export const PdfRenderResolutionSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'PdfRenderResolution',
    description: 'Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra',
  },
)

export type PdfRenderResolution = Static<typeof PdfRenderResolutionSchema>

export const PdfScrollModeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(3)], {
  ref: 'PdfScrollMode',
  description: 'Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page',
})

export type PdfScrollMode = Static<typeof PdfScrollModeSchema>

export const PdfSpreadModeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'PdfSpreadMode',
  description: 'Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even',
})

export type PdfSpreadMode = Static<typeof PdfSpreadModeSchema>

export const PdfThemeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'PdfTheme',
  description: 'Members:\n- `0` — Dark\n- `1` — Light',
})

export type PdfTheme = Static<typeof PdfThemeSchema>

export const PersonAliasCheckDtoSchema = Type.Object(
  {
    personId: Type.Integer(),
    name: Type.String({ minLength: 1 }),
    alias: Type.String({ minLength: 1 }),
  },
  { ref: 'PersonAliasCheckDto', additionalProperties: false },
)

export type PersonAliasCheckDto = Static<typeof PersonAliasCheckDtoSchema>

export const PersonDtoStatCountSchema = Type.Object(
  { value: Type.Optional(PersonDtoSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'PersonDtoStatCount', additionalProperties: false },
)

export type PersonDtoStatCount = Static<typeof PersonDtoStatCountSchema>

export const PersonFilterFieldSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4), Type.Literal(5)],
  {
    ref: 'PersonFilterField',
    description:
      'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
  },
)

export type PersonFilterField = Static<typeof PersonFilterFieldSchema>

export const PersonFilterStatementDtoSchema = Type.Object(
  {
    comparison: Type.Optional(FilterComparisonSchema),
    field: Type.Optional(PersonFilterFieldSchema),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PersonFilterStatementDto', additionalProperties: false },
)

export type PersonFilterStatementDto = Static<typeof PersonFilterStatementDtoSchema>

export const PersonSortFieldSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'PersonSortField',
    description: 'Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount',
  },
)

export type PersonSortField = Static<typeof PersonSortFieldSchema>

export const PersonSortOptionDtoSchema = Type.Object(
  { sortField: Type.Optional(PersonSortFieldSchema), isAscending: Type.Optional(Type.Boolean()) },
  { ref: 'PersonSortOptionDto', additionalProperties: false },
)

export type PersonSortOptionDto = Static<typeof PersonSortOptionDtoSchema>

export const PersonFilterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statements: Type.Optional(
      Type.Union([Type.Array(PersonFilterStatementDtoSchema), Type.Null()]),
    ),
    combination: Type.Optional(FilterCombinationSchema),
    sortOptions: Type.Optional(PersonSortOptionDtoSchema),
    entityType: Type.Optional(FilterEntityTypeSchema),
    limitTo: Type.Optional(Type.Integer()),
  },
  { ref: 'PersonFilterDto', additionalProperties: false },
)

export type PersonFilterDto = Static<typeof PersonFilterDtoSchema>

export const PersonMergeDtoSchema = Type.Object(
  { destId: Type.Integer(), srcId: Type.Integer() },
  { ref: 'PersonMergeDto', additionalProperties: false },
)

export type PersonMergeDto = Static<typeof PersonMergeDtoSchema>

export const PersonalToCDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    chapterId: Type.Integer(),
    pageNumber: Type.Integer(),
    title: Type.Union([Type.String(), Type.Null()]),
    bookScrollId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    selectedText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PersonalToCDto', additionalProperties: false },
)

export type PersonalToCDto = Static<typeof PersonalToCDtoSchema>

export const ProfileStatBarDtoSchema = Type.Object(
  {
    booksRead: Type.Optional(Type.Integer()),
    comicsRead: Type.Optional(Type.Integer()),
    pagesRead: Type.Optional(Type.Integer()),
    wordsRead: Type.Optional(Type.Integer()),
    authorsRead: Type.Optional(Type.Integer()),
    reviews: Type.Optional(Type.Integer()),
    ratings: Type.Optional(Type.Integer()),
  },
  { ref: 'ProfileStatBarDto', additionalProperties: false },
)

export type ProfileStatBarDto = Static<typeof ProfileStatBarDtoSchema>

export const ProgressDtoSchema = Type.Object(
  {
    volumeId: Type.Integer(),
    chapterId: Type.Integer(),
    pageNum: Type.Integer(),
    seriesId: Type.Integer(),
    libraryId: Type.Integer(),
    bookScrollId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    koboSpan: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastModifiedUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ProgressDto', additionalProperties: false },
)

export type ProgressDto = Static<typeof ProgressDtoSchema>

export const PromoteCollectionsDtoSchema = Type.Object(
  {
    collectionIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    promoted: Type.Optional(Type.Boolean()),
  },
  { ref: 'PromoteCollectionsDto', additionalProperties: false },
)

export type PromoteCollectionsDto = Static<typeof PromoteCollectionsDtoSchema>

export const PromoteReadingListsDtoSchema = Type.Object(
  {
    readingListIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    promoted: Type.Optional(Type.Boolean()),
  },
  { ref: 'PromoteReadingListsDto', additionalProperties: false },
)

export type PromoteReadingListsDto = Static<typeof PromoteReadingListsDtoSchema>

export const PublicationStatusStatCountSchema = Type.Object(
  { value: Type.Optional(PublicationStatusSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'PublicationStatusStatCount', additionalProperties: false },
)

export type PublicationStatusStatCount = Static<typeof PublicationStatusStatCountSchema>

export const QueryContextSchema = Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(4)], {
  ref: 'QueryContext',
  description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard',
})

export type QueryContext = Static<typeof QueryContextSchema>

export const ReadStatusTransitionRuleSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    days: Type.Optional(Type.Integer()),
    transitionStatus: Type.Optional(ScrobbleReadStatusSchema),
    excludedPublicationStatus: Type.Optional(
      Type.Union([Type.Array(PublicationStatusSchema), Type.Null()]),
    ),
  },
  { ref: 'ReadStatusTransitionRule', additionalProperties: false },
)

export type ReadStatusTransitionRule = Static<typeof ReadStatusTransitionRuleSchema>

export const ReadTimeByHourDtoSchema = Type.Object(
  {
    dataSince: Type.Optional(Type.String({ format: 'date-time' })),
    stats: Type.Optional(Type.Union([Type.Array(Int32StatCountSchema), Type.Null()])),
  },
  { ref: 'ReadTimeByHourDto', additionalProperties: false },
)

export type ReadTimeByHourDto = Static<typeof ReadTimeByHourDtoSchema>

export const ReaderModeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'ReaderMode',
  description:
    'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
})

export type ReaderMode = Static<typeof ReaderModeSchema>

export const ReadingActivityDataDtoSchema = Type.Object(
  {
    chapterId: Type.Optional(Type.Integer()),
    volumeId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    startPage: Type.Optional(Type.Integer()),
    endPage: Type.Optional(Type.Integer()),
    startTimeUtc: Type.Optional(Type.String({ format: 'date-time' })),
    endTimeUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    pagesRead: Type.Optional(Type.Integer()),
    wordsRead: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
    totalWords: Type.Optional(Type.Integer()),
    libraryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chapterTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    clientInfo: Type.Optional(ClientInfoDtoSchema),
  },
  { ref: 'ReadingActivityDataDto', additionalProperties: false },
)

export type ReadingActivityDataDto = Static<typeof ReadingActivityDataDtoSchema>

export const ReadingActivityGraphEntryDtoSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date-time' })),
    totalTimeReadingSeconds: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
    totalWords: Type.Optional(Type.Integer()),
    totalChaptersFullyRead: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadingActivityGraphEntryDto', additionalProperties: false },
)

export type ReadingActivityGraphEntryDto = Static<typeof ReadingActivityGraphEntryDtoSchema>

export const ReadingDirectionSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'ReadingDirection',
  description: 'Members:\n- `0` — LeftToRight\n- `1` — RightToLeft',
})

export type ReadingDirection = Static<typeof ReadingDirectionSchema>

export const ReadingHistoryChapterItemDtoSchema = Type.Object(
  {
    chapterId: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTimeUtc: Type.Optional(Type.String({ format: 'date-time' })),
    endTimeUtc: Type.Optional(Type.String({ format: 'date-time' })),
    pagesRead: Type.Optional(Type.Integer()),
    wordsRead: Type.Optional(Type.Integer()),
    durationSeconds: Type.Optional(Type.Integer()),
    startPage: Type.Optional(Type.Integer()),
    endPage: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
    completed: Type.Optional(Type.Boolean()),
  },
  { ref: 'ReadingHistoryChapterItemDto', additionalProperties: false },
)

export type ReadingHistoryChapterItemDto = Static<typeof ReadingHistoryChapterItemDtoSchema>

export const ReadingHistoryItemDtoSchema = Type.Object(
  {
    sessionDataIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    sessionId: Type.Optional(Type.Integer()),
    isGeneratedSession: Type.Optional(Type.Boolean()),
    startTimeUtc: Type.Optional(Type.String({ format: 'date-time' })),
    endTimeUtc: Type.Optional(Type.String({ format: 'date-time' })),
    localDate: Type.Optional(Type.String({ format: 'date-time' })),
    seriesId: Type.Optional(Type.Integer()),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesFormat: Type.Optional(MangaFormatSchema),
    chapters: Type.Optional(
      Type.Union([Type.Array(ReadingHistoryChapterItemDtoSchema), Type.Null()]),
    ),
    libraryId: Type.Optional(Type.Integer()),
    libraryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pagesRead: Type.Optional(Type.Integer()),
    wordsRead: Type.Optional(Type.Integer()),
    durationSeconds: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadingHistoryItemDto', additionalProperties: false },
)

export type ReadingHistoryItemDto = Static<typeof ReadingHistoryItemDtoSchema>

export const ReadingListTagDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Union([Type.String(), Type.Null()]),
    normalizedTitle: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ReadingListTagDto', additionalProperties: false },
)

export type ReadingListTagDto = Static<typeof ReadingListTagDtoSchema>

export const ReadingListDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    promoted: Type.Optional(Type.Boolean()),
    coverImageLocked: Type.Optional(Type.Boolean()),
    itemCount: Type.Optional(Type.Integer()),
    startingYear: Type.Optional(Type.Integer()),
    startingMonth: Type.Optional(Type.Integer()),
    endingYear: Type.Optional(Type.Integer()),
    endingMonth: Type.Optional(Type.Integer()),
    ageRating: AgeRatingSchema,
    ownerUserName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sourcePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shaHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provider: Type.Optional(ReadingListProviderSchema),
    lastSyncCheckUtc: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    lastSyncedUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    totalItemsAtImport: Type.Optional(Type.Integer()),
    tags: Type.Optional(Type.Union([Type.Array(ReadingListTagDtoSchema), Type.Null()])),
    canSync: Type.Optional(Type.Boolean()),
    hasCoverImage: Type.Optional(Type.Boolean()),
  },
  { ref: 'ReadingListDto', additionalProperties: false },
)

export type ReadingListDto = Static<typeof ReadingListDtoSchema>

export const ReadingListFilterFieldSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
  ],
  {
    ref: 'ReadingListFilterField',
    description:
      'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
  },
)

export type ReadingListFilterField = Static<typeof ReadingListFilterFieldSchema>

export const ReadingListFilterStatementDtoSchema = Type.Object(
  {
    comparison: Type.Optional(FilterComparisonSchema),
    field: Type.Optional(ReadingListFilterFieldSchema),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReadingListFilterStatementDto', additionalProperties: false },
)

export type ReadingListFilterStatementDto = Static<typeof ReadingListFilterStatementDtoSchema>

export const ReadingListSortFieldSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'ReadingListSortField',
    description:
      'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
  },
)

export type ReadingListSortField = Static<typeof ReadingListSortFieldSchema>

export const ReadingListSortOptionDtoSchema = Type.Object(
  {
    sortField: Type.Optional(ReadingListSortFieldSchema),
    isAscending: Type.Optional(Type.Boolean()),
  },
  { ref: 'ReadingListSortOptionDto', additionalProperties: false },
)

export type ReadingListSortOptionDto = Static<typeof ReadingListSortOptionDtoSchema>

export const ReadingListFilterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statements: Type.Optional(
      Type.Union([Type.Array(ReadingListFilterStatementDtoSchema), Type.Null()]),
    ),
    combination: Type.Optional(FilterCombinationSchema),
    sortOptions: Type.Optional(ReadingListSortOptionDtoSchema),
    entityType: Type.Optional(FilterEntityTypeSchema),
    limitTo: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadingListFilterDto', additionalProperties: false },
)

export type ReadingListFilterDto = Static<typeof ReadingListFilterDtoSchema>

export const ReadingListInfoDtoSchema = Type.Object(
  {
    pages: Type.Optional(Type.Integer()),
    wordCount: Type.Optional(Type.Integer()),
    isAllEpub: Type.Optional(Type.Boolean()),
    minHoursToRead: Type.Optional(Type.Integer()),
    maxHoursToRead: Type.Optional(Type.Integer()),
    avgHoursToRead: Type.Optional(Type.Number()),
  },
  { ref: 'ReadingListInfoDto', additionalProperties: false },
)

export type ReadingListInfoDto = Static<typeof ReadingListInfoDtoSchema>

export const ReadingListItemChapterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    range: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minNumber: Type.Optional(Type.Number()),
    maxNumber: Type.Optional(Type.Number()),
    sortOrder: Type.Optional(Type.Number()),
    pages: Type.Optional(Type.Integer()),
    isSpecial: Type.Optional(Type.Boolean()),
    releaseDate: Type.Optional(Type.String({ format: 'date-time' })),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    writerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    writerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pencillerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pencillerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ReadingListItemChapterDto', additionalProperties: false },
)

export type ReadingListItemChapterDto = Static<typeof ReadingListItemChapterDtoSchema>

export const ReadingListItemVolumeDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minNumber: Type.Optional(Type.Number()),
    maxNumber: Type.Optional(Type.Number()),
    seriesId: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadingListItemVolumeDto', additionalProperties: false },
)

export type ReadingListItemVolumeDto = Static<typeof ReadingListItemVolumeDtoSchema>

export const ReadingListItemDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    order: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesSortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesFormat: Type.Optional(MangaFormatSchema),
    pagesRead: Type.Optional(Type.Integer()),
    pagesTotal: Type.Optional(Type.Integer({ deprecated: true })),
    chapterNumber: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    volumeNumber: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    chapterTitleName: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    volumeId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    libraryType: Type.Optional(LibraryTypeSchema),
    libraryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', deprecated: true }), Type.Null()]),
    ),
    readingListId: Type.Optional(Type.Integer()),
    lastReadingProgressUtc: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    fileSize: Type.Optional(Type.Integer({ deprecated: true })),
    summary: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    isSpecial: Type.Optional(Type.Boolean({ deprecated: true })),
    chapter: Type.Optional(ReadingListItemChapterDtoSchema),
    volume: Type.Optional(ReadingListItemVolumeDtoSchema),
  },
  { ref: 'ReadingListItemDto', additionalProperties: false },
)

export type ReadingListItemDto = Static<typeof ReadingListItemDtoSchema>

export const ReadingPaceDtoSchema = Type.Object(
  {
    hoursRead: Type.Optional(Type.Integer()),
    pagesRead: Type.Optional(Type.Integer()),
    wordsRead: Type.Optional(Type.Integer()),
    booksRead: Type.Optional(Type.Integer()),
    comicsRead: Type.Optional(Type.Integer()),
    daysInRange: Type.Optional(Type.Integer()),
  },
  { ref: 'ReadingPaceDto', additionalProperties: false },
)

export type ReadingPaceDto = Static<typeof ReadingPaceDtoSchema>

export const ReadingProfileKindSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'ReadingProfileKind',
    description: 'Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit',
  },
)

export type ReadingProfileKind = Static<typeof ReadingProfileKindSchema>

export const ReadingSessionDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    startTimeUtc: Type.Optional(Type.String({ format: 'date-time' })),
    endTimeUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    isActive: Type.Optional(Type.Boolean()),
    activityData: Type.Optional(
      Type.Union([Type.Array(ReadingActivityDataDtoSchema), Type.Null()]),
    ),
    userId: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReadingSessionDto', additionalProperties: false },
)

export type ReadingSessionDto = Static<typeof ReadingSessionDtoSchema>

export const RecommendedSeriesDtoSchema = Type.Object(
  { series: SeriesDtoSchema, source: Type.Optional(RecommendationSourceSchema) },
  { ref: 'RecommendedSeriesDto', additionalProperties: false },
)

export type RecommendedSeriesDto = Static<typeof RecommendedSeriesDtoSchema>

export const RecommendationDtoSchema = Type.Object(
  {
    ownedSeries: Type.Optional(Type.Union([Type.Array(RecommendedSeriesDtoSchema), Type.Null()])),
    externalSeries: Type.Optional(Type.Union([Type.Array(ExternalSeriesDtoSchema), Type.Null()])),
  },
  { ref: 'RecommendationDto', additionalProperties: false },
)

export type RecommendationDto = Static<typeof RecommendationDtoSchema>

export const RefreshSeriesDtoSchema = Type.Object(
  {
    libraryId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    forceUpdate: Type.Optional(Type.Boolean()),
    forceColorscape: Type.Optional(Type.Boolean()),
  },
  { ref: 'RefreshSeriesDto', additionalProperties: false },
)

export type RefreshSeriesDto = Static<typeof RefreshSeriesDtoSchema>

export const RegisterDtoSchema = Type.Object(
  {
    username: Type.String({ minLength: 1 }),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.String({ minLength: 6, maxLength: 256 }),
  },
  { ref: 'RegisterDto', additionalProperties: false },
)

export type RegisterDto = Static<typeof RegisterDtoSchema>

export const RelatedSeriesDtoSchema = Type.Object(
  {
    sourceSeriesId: Type.Optional(Type.Integer()),
    sequels: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    prequels: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    spinOffs: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    adaptations: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    sideStories: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    characters: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    contains: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    others: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    alternativeSettings: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    alternativeVersions: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    doujinshis: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    parent: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    editions: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    annuals: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
    cameos: Type.Optional(Type.Union([Type.Array(SeriesDtoSchema), Type.Null()])),
  },
  { ref: 'RelatedSeriesDto', additionalProperties: false },
)

export type RelatedSeriesDto = Static<typeof RelatedSeriesDtoSchema>

export const RemapRuleDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    normalizedCblSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cblSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cblVolume: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cblNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    volumeId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    volumeNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chapterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    kind: Type.Optional(CblRemapRuleKindSchema),
    chapterRange: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chapterTitleName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chapterIsSpecial: Type.Optional(Type.Boolean()),
    libraryType: Type.Optional(LibraryTypeSchema),
    seriesNameAtMapping: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    appUserId: Type.Optional(Type.Integer()),
    isGlobal: Type.Optional(Type.Boolean()),
    createdByUserName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'RemapRuleDto', additionalProperties: false },
)

export type RemapRuleDto = Static<typeof RemapRuleDtoSchema>

export const RemoveBookmarkForSeriesDtoSchema = Type.Object(
  { seriesId: Type.Optional(Type.Integer()) },
  { ref: 'RemoveBookmarkForSeriesDto', additionalProperties: false },
)

export type RemoveBookmarkForSeriesDto = Static<typeof RemoveBookmarkForSeriesDtoSchema>

export const RenewKavitaPlusLicenseDtoSchema = Type.Object(
  {
    email: Type.String({ format: 'email', minLength: 1 }),
    billingInterval: KavitaPlusBillingIntervalSchema,
  },
  { ref: 'RenewKavitaPlusLicenseDto', additionalProperties: false },
)

export type RenewKavitaPlusLicenseDto = Static<typeof RenewKavitaPlusLicenseDtoSchema>

export const RereadChapterDtoSchema = Type.Object(
  {
    libraryId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    volumeId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    format: Type.Optional(MangaFormatSchema),
  },
  { ref: 'RereadChapterDto', additionalProperties: false },
)

export type RereadChapterDto = Static<typeof RereadChapterDtoSchema>

export const RereadDtoSchema = Type.Object(
  {
    shouldPrompt: Type.Boolean(),
    timePrompt: Type.Optional(Type.Boolean()),
    fullReread: Type.Optional(Type.Boolean()),
    daysSinceLastRead: Type.Optional(Type.Integer()),
    chapterOnContinue: Type.Optional(RereadChapterDtoSchema),
    chapterOnReread: Type.Optional(RereadChapterDtoSchema),
  },
  { ref: 'RereadDto', additionalProperties: false },
)

export type RereadDto = Static<typeof RereadDtoSchema>

export const ResetPasswordDtoSchema = Type.Object(
  {
    userName: Type.String({ minLength: 1 }),
    password: Type.String({ minLength: 6, maxLength: 256 }),
    oldPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResetPasswordDto', additionalProperties: false },
)

export type ResetPasswordDto = Static<typeof ResetPasswordDtoSchema>

export const ReviewScrobbleTargetSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  {
    ref: 'ReviewScrobbleTarget',
    description: 'Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public',
  },
)

export type ReviewScrobbleTarget = Static<typeof ReviewScrobbleTargetSchema>

export const RotateAuthKeyRequestDtoSchema = Type.Object(
  {
    keyLength: Type.Integer({ minimum: 8, maximum: 32 }),
    name: Type.String({ minLength: 1 }),
    expiresUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RotateAuthKeyRequestDto', additionalProperties: false },
)

export type RotateAuthKeyRequestDto = Static<typeof RotateAuthKeyRequestDtoSchema>

export const RunMetadataMappingsRequestDtoSchema = Type.Object(
  {
    allLibraries: Type.Optional(Type.Boolean()),
    includedLibraries: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    excludedLibraries: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'RunMetadataMappingsRequestDto', additionalProperties: false },
)

export type RunMetadataMappingsRequestDto = Static<typeof RunMetadataMappingsRequestDtoSchema>

export const ScalingOptionSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  {
    ref: 'ScalingOption',
    description:
      'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
  },
)

export type ScalingOption = Static<typeof ScalingOptionSchema>

export const ScanFolderDtoSchema = Type.Object(
  {
    apiKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    folderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    abortOnNoSeriesMatch: Type.Optional(Type.Boolean()),
  },
  { ref: 'ScanFolderDto', additionalProperties: false },
)

export type ScanFolderDto = Static<typeof ScanFolderDtoSchema>

export const ScrobbleErrorDtoSchema = Type.Object(
  {
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    details: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    libraryId: Type.Optional(Type.Integer()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ScrobbleErrorDto', additionalProperties: false },
)

export type ScrobbleErrorDto = Static<typeof ScrobbleErrorDtoSchema>

export const ScrobbleEventDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    isProcessed: Type.Optional(Type.Boolean()),
    volumeNumber: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    chapterNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    lastModifiedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    rating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    readStatus: Type.Optional(ScrobbleReadStatusSchema),
    scrobbleEventType: Type.Optional(ScrobbleEventTypeSchema),
    scrobbleProvider: Type.Optional(ScrobbleProviderSchema),
    isErrored: Type.Optional(Type.Boolean()),
    errorDetails: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ScrobbleEventDto', additionalProperties: false },
)

export type ScrobbleEventDto = Static<typeof ScrobbleEventDtoSchema>

export const ScrobbleEventSortFieldSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
  ],
  {
    ref: 'ScrobbleEventSortField',
    description:
      'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
  },
)

export type ScrobbleEventSortField = Static<typeof ScrobbleEventSortFieldSchema>

export const ScrobbleEventFilterSchema = Type.Object(
  {
    field: Type.Optional(ScrobbleEventSortFieldSchema),
    isDescending: Type.Optional(Type.Boolean()),
    query: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    includeReviews: Type.Optional(Type.Boolean()),
  },
  { ref: 'ScrobbleEventFilter', additionalProperties: false },
)

export type ScrobbleEventFilter = Static<typeof ScrobbleEventFilterSchema>

export const ScrobbleHoldDtoSchema = Type.Object(
  {
    seriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ScrobbleHoldDto', additionalProperties: false },
)

export type ScrobbleHoldDto = Static<typeof ScrobbleHoldDtoSchema>

export const ScrobbleProviderSettingsDtoSchema = Type.Object(
  {
    progressScrobbling: Type.Optional(Type.Boolean()),
    wantToReadSync: Type.Optional(Type.Boolean()),
    ratingScrobbling: Type.Optional(Type.Boolean()),
    reviewsScrobbling: Type.Optional(Type.Boolean()),
    reviewScrobbleTarget: Type.Optional(ReviewScrobbleTargetSchema),
    allLibraries: Type.Optional(Type.Boolean()),
    libraries: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    highestAgeRating: Type.Optional(AgeRatingSchema),
    inactiveSeriesRule: Type.Optional(ReadStatusTransitionRuleSchema),
    droppedSeriesRule: Type.Optional(ReadStatusTransitionRuleSchema),
  },
  { ref: 'ScrobbleProviderSettingsDto', additionalProperties: false },
)

export type ScrobbleProviderSettingsDto = Static<typeof ScrobbleProviderSettingsDtoSchema>

export const ScrobbleProviderDtoSchema = Type.Object(
  {
    provider: Type.Optional(ScrobbleProviderSchema),
    userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authenticationToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    refreshToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    validUntilUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastSyncedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    hasRunScrobbleEventGeneration: Type.Optional(Type.Boolean()),
    scrobbleEventGenerationRan: Type.Optional(Type.String({ format: 'date-time' })),
    settings: Type.Optional(ScrobbleProviderSettingsDtoSchema),
  },
  { ref: 'ScrobbleProviderDto', additionalProperties: false },
)

export type ScrobbleProviderDto = Static<typeof ScrobbleProviderDtoSchema>

export const SearchResultDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originalName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    format: Type.Optional(MangaFormatSchema),
    libraryName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    libraryId: Type.Optional(Type.Integer()),
    releaseYear: Type.Optional(Type.Integer()),
    volumeCount: Type.Optional(Type.Integer()),
    chapterCount: Type.Optional(Type.Integer()),
  },
  { ref: 'SearchResultDto', additionalProperties: false },
)

export type SearchResultDto = Static<typeof SearchResultDtoSchema>

export const SearchResultGroupDtoSchema = Type.Object(
  {
    libraries: Type.Optional(Type.Union([Type.Array(LibraryDtoSchema), Type.Null()])),
    series: Type.Optional(Type.Union([Type.Array(SearchResultDtoSchema), Type.Null()])),
    collections: Type.Optional(Type.Union([Type.Array(AppUserCollectionDtoSchema), Type.Null()])),
    readingLists: Type.Optional(Type.Union([Type.Array(ReadingListDtoSchema), Type.Null()])),
    persons: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(GenreTagDtoSchema), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(TagDtoSchema), Type.Null()])),
    files: Type.Optional(Type.Union([Type.Array(MangaFileDtoSchema), Type.Null()])),
    chapters: Type.Optional(Type.Union([Type.Array(ChapterDtoSchema), Type.Null()])),
    bookmarks: Type.Optional(Type.Union([Type.Array(BookmarkSearchResultDtoSchema), Type.Null()])),
    annotations: Type.Optional(Type.Union([Type.Array(AnnotationDtoSchema), Type.Null()])),
  },
  { ref: 'SearchResultGroupDto', additionalProperties: false },
)

export type SearchResultGroupDto = Static<typeof SearchResultGroupDtoSchema>

export const SendSeriesToEmailDeviceDtoSchema = Type.Object(
  { deviceId: Type.Optional(Type.Integer()), seriesId: Type.Optional(Type.Integer()) },
  { ref: 'SendSeriesToEmailDeviceDto', additionalProperties: false },
)

export type SendSeriesToEmailDeviceDto = Static<typeof SendSeriesToEmailDeviceDtoSchema>

export const SendToEmailDeviceDtoSchema = Type.Object(
  {
    deviceId: Type.Optional(Type.Integer()),
    chapterIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'SendToEmailDeviceDto', additionalProperties: false },
)

export type SendToEmailDeviceDto = Static<typeof SendToEmailDeviceDtoSchema>

export const SeriesByIdsDtoSchema = Type.Object(
  { seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'SeriesByIdsDto', additionalProperties: false },
)

export type SeriesByIdsDto = Static<typeof SeriesByIdsDtoSchema>

export const VolumeDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    minNumber: Type.Optional(Type.Number()),
    maxNumber: Type.Optional(Type.Number()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Integer({ deprecated: true })),
    pages: Type.Optional(Type.Integer()),
    pagesRead: Type.Optional(Type.Integer()),
    lastModifiedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    lastModified: Type.Optional(Type.String({ format: 'date-time' })),
    seriesId: Type.Optional(Type.Integer()),
    chapters: Type.Optional(Type.Union([Type.Array(ChapterDtoSchema), Type.Null()])),
    minHoursToRead: Type.Optional(Type.Integer()),
    maxHoursToRead: Type.Optional(Type.Integer()),
    avgHoursToRead: Type.Optional(Type.Number()),
    wordCount: Type.Optional(Type.Integer()),
    coverImageLocked: Type.Optional(Type.Boolean()),
    hasCoverImage: Type.Optional(Type.Boolean()),
    aniListId: Type.Optional(Type.Integer()),
    malId: Type.Optional(Type.Integer()),
    hardcoverId: Type.Optional(Type.Integer()),
    metronId: Type.Optional(Type.Integer()),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Integer()),
    cbrId: Type.Optional(Type.Integer()),
  },
  { ref: 'VolumeDto', additionalProperties: false },
)

export type VolumeDto = Static<typeof VolumeDtoSchema>

export const SeriesDetailDtoSchema = Type.Object(
  {
    specials: Type.Optional(Type.Union([Type.Array(ChapterDtoSchema), Type.Null()])),
    chapters: Type.Optional(Type.Union([Type.Array(ChapterDtoSchema), Type.Null()])),
    volumes: Type.Optional(Type.Union([Type.Array(VolumeDtoSchema), Type.Null()])),
    storylineChapters: Type.Optional(Type.Union([Type.Array(ChapterDtoSchema), Type.Null()])),
    libraryType: Type.Optional(LibraryTypeSchema),
    unreadCount: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'SeriesDetailDto', additionalProperties: false },
)

export type SeriesDetailDto = Static<typeof SeriesDetailDtoSchema>

export const SeriesDetailPlusDtoSchema = Type.Object(
  {
    recommendations: Type.Optional(RecommendationDtoSchema),
    reviews: Type.Optional(Type.Union([Type.Array(UserReviewDtoSchema), Type.Null()])),
    ratings: Type.Optional(Type.Union([Type.Array(RatingDtoSchema), Type.Null()])),
    series: Type.Optional(ExternalSeriesDetailDtoSchema),
  },
  { ref: 'SeriesDetailPlusDto', additionalProperties: false },
)

export type SeriesDetailPlusDto = Static<typeof SeriesDetailPlusDtoSchema>

export const SeriesDtoStatCountSchema = Type.Object(
  { value: Type.Optional(SeriesDtoSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'SeriesDtoStatCount', additionalProperties: false },
)

export type SeriesDtoStatCount = Static<typeof SeriesDtoStatCountSchema>

export const SeriesFilterFieldSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(15),
    Type.Literal(16),
    Type.Literal(17),
    Type.Literal(18),
    Type.Literal(19),
    Type.Literal(20),
    Type.Literal(21),
    Type.Literal(22),
    Type.Literal(23),
    Type.Literal(24),
    Type.Literal(25),
    Type.Literal(26),
    Type.Literal(27),
    Type.Literal(28),
    Type.Literal(29),
    Type.Literal(30),
    Type.Literal(31),
    Type.Literal(32),
    Type.Literal(33),
    Type.Literal(34),
  ],
  {
    ref: 'SeriesFilterField',
    description:
      'Members:\n- `0` — Summary\n- `1` — SeriesName\n- `2` — PublicationStatus\n- `3` — Languages\n- `4` — AgeRating\n- `5` — UserRating\n- `6` — Tags\n- `7` — CollectionTags\n- `8` — Translators\n- `9` — Characters\n- `10` — Publisher\n- `11` — Editor\n- `12` — CoverArtist\n- `13` — Letterer\n- `14` — Colorist\n- `15` — Inker\n- `16` — Penciller\n- `17` — Writers\n- `18` — Genres\n- `19` — Libraries\n- `20` — ReadProgress\n- `21` — Formats\n- `22` — ReleaseYear\n- `23` — ReadTime\n- `24` — Path\n- `25` — FilePath\n- `26` — WantToRead\n- `27` — ReadingDate\n- `28` — AverageRating\n- `29` — Imprint\n- `30` — Team\n- `31` — Location\n- `32` — ReadLast\n- `33` — FileSize\n- `34` — CollapseSeriesRelationships',
  },
)

export type SeriesFilterField = Static<typeof SeriesFilterFieldSchema>

export const SeriesFilterStatementDtoSchema = Type.Object(
  {
    comparison: Type.Optional(FilterComparisonSchema),
    field: Type.Optional(SeriesFilterFieldSchema),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeriesFilterStatementDto', additionalProperties: false },
)

export type SeriesFilterStatementDto = Static<typeof SeriesFilterStatementDtoSchema>

export const SeriesSortFieldSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
  ],
  {
    ref: 'SeriesSortField',
    description:
      'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
  },
)

export type SeriesSortField = Static<typeof SeriesSortFieldSchema>

export const SeriesSortOptionDtoSchema = Type.Object(
  { sortField: Type.Optional(SeriesSortFieldSchema), isAscending: Type.Optional(Type.Boolean()) },
  { ref: 'SeriesSortOptionDto', additionalProperties: false },
)

export type SeriesSortOptionDto = Static<typeof SeriesSortOptionDtoSchema>

export const SeriesFilterV2DtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statements: Type.Optional(
      Type.Union([Type.Array(SeriesFilterStatementDtoSchema), Type.Null()]),
    ),
    combination: Type.Optional(FilterCombinationSchema),
    sortOptions: Type.Optional(SeriesSortOptionDtoSchema),
    entityType: Type.Optional(FilterEntityTypeSchema),
    limitTo: Type.Optional(Type.Integer()),
  },
  { ref: 'SeriesFilterV2Dto', additionalProperties: false },
)

export type SeriesFilterV2Dto = Static<typeof SeriesFilterV2DtoSchema>

export const SeriesMetadataDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(GenreTagDtoSchema), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(TagDtoSchema), Type.Null()])),
    writers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    coverArtists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    publishers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    characters: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    pencillers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    inkers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    imprints: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    colorists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    letterers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    editors: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    translators: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    teams: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    locations: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    ageRating: Type.Optional(AgeRatingSchema),
    releaseYear: Type.Optional(Type.Integer()),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxCount: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
    publicationStatus: Type.Optional(PublicationStatusSchema),
    webLinks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    languageLocked: Type.Optional(Type.Boolean()),
    summaryLocked: Type.Optional(Type.Boolean()),
    ageRatingLocked: Type.Optional(Type.Boolean()),
    publicationStatusLocked: Type.Optional(Type.Boolean()),
    genresLocked: Type.Optional(Type.Boolean()),
    tagsLocked: Type.Optional(Type.Boolean()),
    writerLocked: Type.Optional(Type.Boolean()),
    characterLocked: Type.Optional(Type.Boolean()),
    coloristLocked: Type.Optional(Type.Boolean()),
    editorLocked: Type.Optional(Type.Boolean()),
    inkerLocked: Type.Optional(Type.Boolean()),
    imprintLocked: Type.Optional(Type.Boolean()),
    lettererLocked: Type.Optional(Type.Boolean()),
    pencillerLocked: Type.Optional(Type.Boolean()),
    publisherLocked: Type.Optional(Type.Boolean()),
    translatorLocked: Type.Optional(Type.Boolean()),
    teamLocked: Type.Optional(Type.Boolean()),
    locationLocked: Type.Optional(Type.Boolean()),
    coverArtistLocked: Type.Optional(Type.Boolean()),
    releaseYearLocked: Type.Optional(Type.Boolean()),
    seriesId: Type.Optional(Type.Integer()),
  },
  { ref: 'SeriesMetadataDto', additionalProperties: false },
)

export type SeriesMetadataDto = Static<typeof SeriesMetadataDtoSchema>

export const ServerInfoSlimDtoSchema = Type.Object(
  {
    installId: Type.Union([Type.String(), Type.Null()]),
    isDocker: Type.Optional(Type.Boolean()),
    kavitaVersion: Type.Union([Type.String(), Type.Null()]),
    firstInstallDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    firstInstallVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ServerInfoSlimDto', additionalProperties: false },
)

export type ServerInfoSlimDto = Static<typeof ServerInfoSlimDtoSchema>

export const SmtpConfigDtoSchema = Type.Object(
  {
    senderAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    senderDisplayName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    port: Type.Optional(Type.Integer()),
    enableSsl: Type.Optional(Type.Boolean()),
    sizeLimit: Type.Optional(Type.Integer()),
    customizedTemplates: Type.Optional(Type.Boolean()),
  },
  { ref: 'SmtpConfigDto', additionalProperties: false },
)

export type SmtpConfigDto = Static<typeof SmtpConfigDtoSchema>

export const ServerSettingDtoSchema = Type.Object(
  {
    cacheDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    taskScan: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    taskBackup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    taskCleanup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    taskCblSync: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    taskCompositeCovers: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    loggingLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    port: Type.Optional(Type.Integer()),
    ipAddresses: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    allowStatCollection: Type.Optional(Type.Boolean()),
    enableOpds: Type.Optional(Type.Boolean()),
    baseUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookmarksDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    installVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    installId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    encodeMediaAs: Type.Optional(EncodeFormatSchema),
    totalBackups: Type.Optional(Type.Integer()),
    enableFolderWatching: Type.Optional(Type.Boolean()),
    totalLogs: Type.Optional(Type.Integer()),
    hostName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cacheSize: Type.Optional(Type.Integer()),
    onDeckProgressDays: Type.Optional(Type.Integer()),
    onDeckUpdateDays: Type.Optional(Type.Integer()),
    coverImageSize: Type.Optional(CoverImageSizeSchema),
    pdfRenderResolution: Type.Optional(PdfRenderResolutionSchema),
    smtpConfig: Type.Optional(SmtpConfigDtoSchema),
    oidcConfig: Type.Optional(OidcConfigDtoSchema),
    enableKobo: Type.Optional(Type.Boolean()),
    enableKepubify: Type.Optional(Type.Boolean()),
    firstInstallDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    firstInstallVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statsApiHits: Type.Optional(Type.Integer()),
  },
  { ref: 'ServerSettingDto', additionalProperties: false },
)

export type ServerSettingDto = Static<typeof ServerSettingDtoSchema>

export const ServerStatisticsDtoSchema = Type.Object(
  {
    chapterCount: Type.Optional(Type.Integer()),
    volumeCount: Type.Optional(Type.Integer()),
    seriesCount: Type.Optional(Type.Integer()),
    totalFiles: Type.Optional(Type.Integer()),
    totalSize: Type.Optional(Type.Integer()),
    totalGenres: Type.Optional(Type.Integer()),
    totalTags: Type.Optional(Type.Integer()),
    totalPeople: Type.Optional(Type.Integer()),
    totalReadingTime: Type.Optional(Type.Integer()),
  },
  { ref: 'ServerStatisticsDto', additionalProperties: false },
)

export type ServerStatisticsDto = Static<typeof ServerStatisticsDtoSchema>

export const SideNavStreamTypeSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
  ],
  {
    ref: 'SideNavStreamType',
    description:
      'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
  },
)

export type SideNavStreamType = Static<typeof SideNavStreamTypeSchema>

export const SideNavStreamDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Union([Type.String(), Type.Null()]),
    isProvided: Type.Optional(Type.Boolean()),
    order: Type.Optional(Type.Integer()),
    smartFilterEncoded: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    smartFilterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    externalSourceId: Type.Optional(Type.Integer()),
    externalSource: Type.Optional(ExternalSourceDtoSchema),
    streamType: Type.Optional(SideNavStreamTypeSchema),
    visible: Type.Optional(Type.Boolean()),
    libraryId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    library: Type.Optional(LibraryDtoSchema),
    entityType: Type.Optional(FilterEntityTypeSchema),
  },
  { ref: 'SideNavStreamDto', additionalProperties: false },
)

export type SideNavStreamDto = Static<typeof SideNavStreamDtoSchema>

export const ThemeProviderSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'ThemeProvider',
  description: 'Members:\n- `1` — System\n- `2` — Custom',
})

export type ThemeProvider = Static<typeof ThemeProviderSchema>

export const SiteThemeDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Union([Type.String(), Type.Null()]),
    normalizedName: Type.Union([Type.String(), Type.Null()]),
    fileName: Type.Union([Type.String(), Type.Null()]),
    isDefault: Type.Optional(Type.Boolean()),
    provider: Type.Optional(ThemeProviderSchema),
    previewUrls: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    author: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    compatibleVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    selector: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'SiteThemeDto', additionalProperties: false },
)

export type SiteThemeDto = Static<typeof SiteThemeDtoSchema>

export const SmartFilterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Union([Type.String(), Type.Null()]),
    filter: Type.Union([Type.String(), Type.Null()]),
    entityType: FilterEntityTypeSchema,
  },
  { ref: 'SmartFilterDto', additionalProperties: false },
)

export type SmartFilterDto = Static<typeof SmartFilterDtoSchema>

export const StatBucketDtoSchema = Type.Object(
  {
    rangeStart: Type.Optional(Type.Integer()),
    rangeEnd: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    count: Type.Optional(Type.Integer()),
    percentage: Type.Optional(Type.Number()),
  },
  { ref: 'StatBucketDto', additionalProperties: false },
)

export type StatBucketDto = Static<typeof StatBucketDtoSchema>

export const SpreadStatsDtoSchema = Type.Object(
  {
    buckets: Type.Optional(Type.Union([Type.Array(StatBucketDtoSchema), Type.Null()])),
    totalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'SpreadStatsDto', additionalProperties: false },
)

export type SpreadStatsDto = Static<typeof SpreadStatsDtoSchema>

export const StandaloneChapterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    range: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    number: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    minNumber: Type.Optional(Type.Number()),
    maxNumber: Type.Optional(Type.Number()),
    sortOrder: Type.Optional(Type.Number()),
    pages: Type.Optional(Type.Integer()),
    isSpecial: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    files: Type.Optional(Type.Union([Type.Array(MangaFileDtoSchema), Type.Null()])),
    pagesRead: Type.Optional(Type.Integer()),
    totalReads: Type.Optional(Type.Integer()),
    lastReadingProgressUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastReadingProgress: Type.Optional(Type.String({ format: 'date-time' })),
    coverImageLocked: Type.Optional(Type.Boolean()),
    volumeId: Type.Optional(Type.Integer()),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastModifiedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    releaseDate: Type.Optional(Type.String({ format: 'date-time' })),
    titleName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ageRating: Type.Optional(AgeRatingSchema),
    wordCount: Type.Optional(Type.Integer()),
    minHoursToRead: Type.Optional(Type.Integer()),
    maxHoursToRead: Type.Optional(Type.Integer()),
    avgHoursToRead: Type.Optional(Type.Number()),
    webLinks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isbn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    writers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    coverArtists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    publishers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    characters: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    pencillers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    inkers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    imprints: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    colorists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    letterers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    editors: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    translators: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    teams: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    locations: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(GenreTagDtoSchema), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(TagDtoSchema), Type.Null()])),
    publicationStatus: Type.Optional(PublicationStatusSchema),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    count: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
    languageLocked: Type.Optional(Type.Boolean()),
    summaryLocked: Type.Optional(Type.Boolean()),
    ageRatingLocked: Type.Optional(Type.Boolean()),
    publicationStatusLocked: Type.Optional(Type.Boolean()),
    genresLocked: Type.Optional(Type.Boolean()),
    tagsLocked: Type.Optional(Type.Boolean()),
    writerLocked: Type.Optional(Type.Boolean()),
    characterLocked: Type.Optional(Type.Boolean()),
    coloristLocked: Type.Optional(Type.Boolean()),
    editorLocked: Type.Optional(Type.Boolean()),
    inkerLocked: Type.Optional(Type.Boolean()),
    imprintLocked: Type.Optional(Type.Boolean()),
    lettererLocked: Type.Optional(Type.Boolean()),
    pencillerLocked: Type.Optional(Type.Boolean()),
    publisherLocked: Type.Optional(Type.Boolean()),
    translatorLocked: Type.Optional(Type.Boolean()),
    teamLocked: Type.Optional(Type.Boolean()),
    locationLocked: Type.Optional(Type.Boolean()),
    coverArtistLocked: Type.Optional(Type.Boolean()),
    releaseDateLocked: Type.Optional(Type.Boolean()),
    titleNameLocked: Type.Optional(Type.Boolean()),
    sortOrderLocked: Type.Optional(Type.Boolean()),
    hasCoverImage: Type.Optional(Type.Boolean()),
    format: Type.Optional(MangaFormatSchema),
    aniListId: Type.Optional(Type.Integer()),
    malId: Type.Optional(Type.Integer()),
    hardcoverId: Type.Optional(Type.Integer()),
    metronId: Type.Optional(Type.Integer()),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Integer()),
    cbrId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    libraryId: Type.Optional(Type.Integer()),
    libraryType: Type.Optional(LibraryTypeSchema),
    volumeTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StandaloneChapterDto', additionalProperties: false },
)

export type StandaloneChapterDto = Static<typeof StandaloneChapterDtoSchema>

export const StringStatCountSchema = Type.Object(
  {
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    count: Type.Optional(Type.Integer()),
  },
  { ref: 'StringStatCount', additionalProperties: false },
)

export type StringStatCount = Static<typeof StringStatCountSchema>

export const StringBreakDownDtoSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Array(StringStatCountSchema), Type.Null()])),
    total: Type.Optional(Type.Integer()),
    totalOptions: Type.Optional(Type.Integer()),
    missing: Type.Optional(Type.Integer()),
  },
  { ref: 'StringBreakDownDto', additionalProperties: false },
)

export type StringBreakDownDto = Static<typeof StringBreakDownDtoSchema>

export const TachiyomiChapterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    range: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minNumber: Type.Optional(Type.Number()),
    maxNumber: Type.Optional(Type.Number()),
    sortOrder: Type.Optional(Type.Number()),
    pages: Type.Optional(Type.Integer()),
    isSpecial: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    files: Type.Optional(Type.Union([Type.Array(MangaFileDtoSchema), Type.Null()])),
    pagesRead: Type.Optional(Type.Integer()),
    totalReads: Type.Optional(Type.Integer()),
    lastReadingProgressUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastReadingProgress: Type.Optional(Type.String({ format: 'date-time' })),
    coverImageLocked: Type.Optional(Type.Boolean()),
    volumeId: Type.Optional(Type.Integer()),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    lastModifiedUtc: Type.Optional(Type.String({ format: 'date-time' })),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    releaseDate: Type.Optional(Type.String({ format: 'date-time' })),
    titleName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ageRating: Type.Optional(AgeRatingSchema),
    wordCount: Type.Optional(Type.Integer()),
    volumeTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minHoursToRead: Type.Optional(Type.Integer()),
    maxHoursToRead: Type.Optional(Type.Integer()),
    avgHoursToRead: Type.Optional(Type.Number()),
    webLinks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isbn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    writers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    coverArtists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    publishers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    characters: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    pencillers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    inkers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    imprints: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    colorists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    letterers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    editors: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    translators: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    teams: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    locations: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(GenreTagDtoSchema), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(TagDtoSchema), Type.Null()])),
    publicationStatus: Type.Optional(PublicationStatusSchema),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    count: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
    languageLocked: Type.Optional(Type.Boolean()),
    summaryLocked: Type.Optional(Type.Boolean()),
    ageRatingLocked: Type.Optional(Type.Boolean()),
    publicationStatusLocked: Type.Optional(Type.Boolean()),
    genresLocked: Type.Optional(Type.Boolean()),
    tagsLocked: Type.Optional(Type.Boolean()),
    writerLocked: Type.Optional(Type.Boolean()),
    characterLocked: Type.Optional(Type.Boolean()),
    coloristLocked: Type.Optional(Type.Boolean()),
    editorLocked: Type.Optional(Type.Boolean()),
    inkerLocked: Type.Optional(Type.Boolean()),
    imprintLocked: Type.Optional(Type.Boolean()),
    lettererLocked: Type.Optional(Type.Boolean()),
    pencillerLocked: Type.Optional(Type.Boolean()),
    publisherLocked: Type.Optional(Type.Boolean()),
    translatorLocked: Type.Optional(Type.Boolean()),
    teamLocked: Type.Optional(Type.Boolean()),
    locationLocked: Type.Optional(Type.Boolean()),
    coverArtistLocked: Type.Optional(Type.Boolean()),
    releaseDateLocked: Type.Optional(Type.Boolean()),
    titleNameLocked: Type.Optional(Type.Boolean()),
    sortOrderLocked: Type.Optional(Type.Boolean()),
    hasCoverImage: Type.Optional(Type.Boolean()),
    format: Type.Optional(MangaFormatSchema),
    aniListId: Type.Optional(Type.Integer()),
    malId: Type.Optional(Type.Integer()),
    hardcoverId: Type.Optional(Type.Integer()),
    metronId: Type.Optional(Type.Integer()),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Integer()),
    cbrId: Type.Optional(Type.Integer()),
    number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TachiyomiChapterDto', additionalProperties: false },
)

export type TachiyomiChapterDto = Static<typeof TachiyomiChapterDtoSchema>

export const TagDtoStatCountSchema = Type.Object(
  { value: Type.Optional(TagDtoSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'TagDtoStatCount', additionalProperties: false },
)

export type TagDtoStatCount = Static<typeof TagDtoStatCountSchema>

export const TokenRequestDtoSchema = Type.Object(
  {
    token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    refreshToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TokenRequestDto', additionalProperties: false },
)

export type TokenRequestDto = Static<typeof TokenRequestDtoSchema>

export const TokenValidityInfoDtoSchema = Type.Object(
  {
    provider: Type.Optional(ScrobbleProviderSchema),
    validUntilUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'TokenValidityInfoDto', additionalProperties: false },
)

export type TokenValidityInfoDto = Static<typeof TokenValidityInfoDtoSchema>

export const TopReadDtoSchema = Type.Object(
  {
    userId: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    comicsTime: Type.Optional(Type.Number()),
    booksTime: Type.Optional(Type.Number()),
    mangaTime: Type.Optional(Type.Number()),
  },
  { ref: 'TopReadDto', additionalProperties: false },
)

export type TopReadDto = Static<typeof TopReadDtoSchema>

export const UndoKoboRemoveBookDtoSchema = Type.Object(
  {
    syncPointId: Type.Optional(Type.Integer()),
    undoBookIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'UndoKoboRemoveBookDto', additionalProperties: false },
)

export type UndoKoboRemoveBookDto = Static<typeof UndoKoboRemoveBookDtoSchema>

export const UpdateAgeRestrictionDtoSchema = Type.Object(
  { ageRating: AgeRatingSchema, includeUnknowns: Type.Boolean() },
  { ref: 'UpdateAgeRestrictionDto', additionalProperties: false },
)

export type UpdateAgeRestrictionDto = Static<typeof UpdateAgeRestrictionDtoSchema>

export const UpdateChapterDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(GenreTagDtoSchema), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(TagDtoSchema), Type.Null()])),
    writers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    coverArtists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    publishers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    characters: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    pencillers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    inkers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    imprints: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    colorists: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    letterers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    editors: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    translators: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    teams: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    locations: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
    ageRating: Type.Optional(AgeRatingSchema),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ageRatingLocked: Type.Optional(Type.Boolean()),
    titleNameLocked: Type.Optional(Type.Boolean()),
    genresLocked: Type.Optional(Type.Boolean()),
    tagsLocked: Type.Optional(Type.Boolean()),
    writerLocked: Type.Optional(Type.Boolean()),
    characterLocked: Type.Optional(Type.Boolean()),
    coloristLocked: Type.Optional(Type.Boolean()),
    editorLocked: Type.Optional(Type.Boolean()),
    inkerLocked: Type.Optional(Type.Boolean()),
    imprintLocked: Type.Optional(Type.Boolean()),
    lettererLocked: Type.Optional(Type.Boolean()),
    pencillerLocked: Type.Optional(Type.Boolean()),
    publisherLocked: Type.Optional(Type.Boolean()),
    translatorLocked: Type.Optional(Type.Boolean()),
    teamLocked: Type.Optional(Type.Boolean()),
    locationLocked: Type.Optional(Type.Boolean()),
    coverArtistLocked: Type.Optional(Type.Boolean()),
    languageLocked: Type.Optional(Type.Boolean()),
    summaryLocked: Type.Optional(Type.Boolean()),
    isbnLocked: Type.Optional(Type.Boolean()),
    releaseDateLocked: Type.Optional(Type.Boolean()),
    sortOrder: Type.Optional(Type.Number()),
    sortOrderLocked: Type.Optional(Type.Boolean()),
    webLinks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isbn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseDate: Type.Optional(Type.String({ format: 'date-time' })),
    titleName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metronId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cbrId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'UpdateChapterDto', additionalProperties: false },
)

export type UpdateChapterDto = Static<typeof UpdateChapterDtoSchema>

export const UpdateClientDeviceNameDtoSchema = Type.Object(
  {
    deviceId: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateClientDeviceNameDto', additionalProperties: false },
)

export type UpdateClientDeviceNameDto = Static<typeof UpdateClientDeviceNameDtoSchema>

export const UpdateDefaultThemeDtoSchema = Type.Object(
  { themeId: Type.Optional(Type.Integer()) },
  { ref: 'UpdateDefaultThemeDto', additionalProperties: false },
)

export type UpdateDefaultThemeDto = Static<typeof UpdateDefaultThemeDtoSchema>

export const UpdateEmailDeviceDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String({ minLength: 1 }),
    platform: EmailDevicePlatformSchema,
    emailAddress: Type.String({ minLength: 1 }),
  },
  { ref: 'UpdateEmailDeviceDto', additionalProperties: false },
)

export type UpdateEmailDeviceDto = Static<typeof UpdateEmailDeviceDtoSchema>

export const UpdateEmailDtoSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateEmailDto', additionalProperties: false },
)

export type UpdateEmailDto = Static<typeof UpdateEmailDtoSchema>

export const UpdateKepubifyDtoSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'UpdateKepubifyDto', additionalProperties: false },
)

export type UpdateKepubifyDto = Static<typeof UpdateKepubifyDtoSchema>

export const UpdateLibraryDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String({ minLength: 1 }),
    type: LibraryTypeSchema,
    folders: Type.Array(Type.String()),
    folderWatchMode: Type.Optional(FolderWatchModeSchema),
    includeInDashboard: Type.Boolean(),
    includeInSearch: Type.Boolean(),
    manageCollections: Type.Boolean(),
    manageReadingLists: Type.Boolean(),
    allowScrobbling: Type.Boolean(),
    allowMetadataMatching: Type.Boolean(),
    enableMetadata: Type.Boolean(),
    removePrefixForSortName: Type.Boolean(),
    inheritWebLinksFromFirstChapter: Type.Boolean(),
    defaultLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadataProvider: Type.Optional(MetadataProviderSchema),
    fileGroupTypes: Type.Array(FileTypeGroupSchema),
    excludePatterns: Type.Array(Type.String()),
  },
  { ref: 'UpdateLibraryDto', additionalProperties: false },
)

export type UpdateLibraryDto = Static<typeof UpdateLibraryDtoSchema>

export const UpdateLibraryForUserDtoSchema = Type.Object(
  {
    username: Type.Union([Type.String(), Type.Null()]),
    selectedLibraries: Type.Union([Type.Array(LibraryDtoSchema), Type.Null()]),
  },
  { ref: 'UpdateLibraryForUserDto', additionalProperties: false },
)

export type UpdateLibraryForUserDto = Static<typeof UpdateLibraryForUserDtoSchema>

export const UpdateLicenseDtoSchema = Type.Object(
  {
    license: Type.Union([Type.String(), Type.Null()]),
    email: Type.Union([Type.String(), Type.Null()]),
    discordId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateLicenseDto', additionalProperties: false },
)

export type UpdateLicenseDto = Static<typeof UpdateLicenseDtoSchema>

export const UpdateNotificationDtoSchema = Type.Object(
  {
    currentVersion: Type.Union([Type.String(), Type.Null()]),
    updateVersion: Type.Union([Type.String(), Type.Null()]),
    updateBody: Type.Union([Type.String(), Type.Null()]),
    updateTitle: Type.Union([Type.String(), Type.Null()]),
    updateUrl: Type.Union([Type.String(), Type.Null()]),
    isDocker: Type.Optional(Type.Boolean()),
    isPrerelease: Type.Optional(Type.Boolean()),
    publishDate: Type.Union([Type.String(), Type.Null()]),
    isOnNightlyInRelease: Type.Optional(Type.Boolean()),
    isReleaseNewer: Type.Optional(Type.Boolean()),
    isReleaseEqual: Type.Optional(Type.Boolean()),
    added: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    removed: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    changed: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    fixed: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    theme: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    developer: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    api: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    featureRequests: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    knownIssues: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    blogPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateNotificationDto', additionalProperties: false },
)

export type UpdateNotificationDto = Static<typeof UpdateNotificationDtoSchema>

export const UpdatePersonDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    coverImageLocked: Type.Boolean(),
    name: Type.String({ minLength: 1 }),
    aliases: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdatePersonDto', additionalProperties: false },
)

export type UpdatePersonDto = Static<typeof UpdatePersonDtoSchema>

export const UpdateRatingDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    userRating: Type.Optional(Type.Number()),
  },
  { ref: 'UpdateRatingDto', additionalProperties: false },
)

export type UpdateRatingDto = Static<typeof UpdateRatingDtoSchema>

export const UpdateReadingListByChapterDtoSchema = Type.Object(
  {
    chapterId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    readingListId: Type.Optional(Type.Integer()),
  },
  { ref: 'UpdateReadingListByChapterDto', additionalProperties: false },
)

export type UpdateReadingListByChapterDto = Static<typeof UpdateReadingListByChapterDtoSchema>

export const UpdateReadingListByMultipleDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    readingListId: Type.Optional(Type.Integer()),
    volumeIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    chapterIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'UpdateReadingListByMultipleDto', additionalProperties: false },
)

export type UpdateReadingListByMultipleDto = Static<typeof UpdateReadingListByMultipleDtoSchema>

export const UpdateReadingListByMultipleSeriesDtoSchema = Type.Object(
  {
    readingListId: Type.Optional(Type.Integer()),
    seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'UpdateReadingListByMultipleSeriesDto', additionalProperties: false },
)

export type UpdateReadingListByMultipleSeriesDto = Static<
  typeof UpdateReadingListByMultipleSeriesDtoSchema
>

export const UpdateReadingListBySeriesDtoSchema = Type.Object(
  { seriesId: Type.Optional(Type.Integer()), readingListId: Type.Optional(Type.Integer()) },
  { ref: 'UpdateReadingListBySeriesDto', additionalProperties: false },
)

export type UpdateReadingListBySeriesDto = Static<typeof UpdateReadingListBySeriesDtoSchema>

export const UpdateReadingListByVolumeDtoSchema = Type.Object(
  {
    volumeId: Type.Optional(Type.Integer()),
    seriesId: Type.Optional(Type.Integer()),
    readingListId: Type.Optional(Type.Integer()),
  },
  { ref: 'UpdateReadingListByVolumeDto', additionalProperties: false },
)

export type UpdateReadingListByVolumeDto = Static<typeof UpdateReadingListByVolumeDtoSchema>

export const UpdateReadingListDtoSchema = Type.Object(
  {
    readingListId: Type.Integer(),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    promoted: Type.Optional(Type.Boolean()),
    coverImageLocked: Type.Optional(Type.Boolean()),
    startingMonth: Type.Optional(Type.Integer()),
    startingYear: Type.Optional(Type.Integer()),
    endingMonth: Type.Optional(Type.Integer()),
    endingYear: Type.Optional(Type.Integer()),
    tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'UpdateReadingListDto', additionalProperties: false },
)

export type UpdateReadingListDto = Static<typeof UpdateReadingListDtoSchema>

export const UpdateReadingListPositionSchema = Type.Object(
  {
    readingListId: Type.Integer(),
    readingListItemId: Type.Integer(),
    fromPosition: Type.Optional(Type.Integer()),
    toPosition: Type.Integer(),
  },
  { ref: 'UpdateReadingListPosition', additionalProperties: false },
)

export type UpdateReadingListPosition = Static<typeof UpdateReadingListPositionSchema>

export const UpdateRelatedSeriesDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    adaptations: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    characters: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    contains: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    others: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    prequels: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    sequels: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    sideStories: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    spinOffs: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    alternativeSettings: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    alternativeVersions: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    doujinshis: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    editions: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    annuals: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    cameos: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'UpdateRelatedSeriesDto', additionalProperties: false },
)

export type UpdateRelatedSeriesDto = Static<typeof UpdateRelatedSeriesDtoSchema>

export const UpdateRemapRuleDtoSchema = Type.Object(
  {
    cblSeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    volumeId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    chapterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cblVolume: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cblNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateRemapRuleDto', additionalProperties: false },
)

export type UpdateRemapRuleDto = Static<typeof UpdateRemapRuleDtoSchema>

export const UpdateScrobbleProviderDtoSchema = Type.Object(
  {
    provider: ScrobbleProviderSchema,
    userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authenticationToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    refreshToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateScrobbleProviderDto', additionalProperties: false },
)

export type UpdateScrobbleProviderDto = Static<typeof UpdateScrobbleProviderDtoSchema>

export const UpdateSeriesDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localizedName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    coverImageLocked: Type.Optional(Type.Boolean()),
    nameLocked: Type.Optional(Type.Boolean()),
    sortNameLocked: Type.Optional(Type.Boolean()),
    localizedNameLocked: Type.Optional(Type.Boolean()),
    metadataProviderOverride: Type.Optional(MetadataProviderSchema),
    aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metronId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cbrId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'UpdateSeriesDto', additionalProperties: false },
)

export type UpdateSeriesDto = Static<typeof UpdateSeriesDtoSchema>

export const UpdateSeriesForTagDtoSchema = Type.Object(
  {
    tag: Type.Optional(AppUserCollectionDtoSchema),
    seriesIdsToRemove: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'UpdateSeriesForTagDto', additionalProperties: false },
)

export type UpdateSeriesForTagDto = Static<typeof UpdateSeriesForTagDtoSchema>

export const UpdateSeriesMetadataDtoSchema = Type.Object(
  { seriesMetadata: Type.Optional(SeriesMetadataDtoSchema) },
  { ref: 'UpdateSeriesMetadataDto', additionalProperties: false },
)

export type UpdateSeriesMetadataDto = Static<typeof UpdateSeriesMetadataDtoSchema>

export const UpdateStreamPositionDtoSchema = Type.Object(
  {
    streamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    fromPosition: Type.Optional(Type.Integer()),
    toPosition: Type.Optional(Type.Integer()),
    positionIncludesInvisible: Type.Optional(Type.Boolean()),
  },
  { ref: 'UpdateStreamPositionDto', additionalProperties: false },
)

export type UpdateStreamPositionDto = Static<typeof UpdateStreamPositionDtoSchema>

export const UpdateUserDtoSchema = Type.Object(
  {
    userId: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    roles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    libraries: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    ageRestriction: Type.Optional(AgeRestrictionDtoSchema),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    identityProvider: Type.Optional(IdentityProviderSchema),
  },
  { ref: 'UpdateUserDto', additionalProperties: false },
)

export type UpdateUserDto = Static<typeof UpdateUserDtoSchema>

export const UpdateUserReviewDtoSchema = Type.Object(
  {
    seriesId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    body: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateUserReviewDto', additionalProperties: false },
)

export type UpdateUserReviewDto = Static<typeof UpdateUserReviewDtoSchema>

export const UpdateUsernameRequestDtoSchema = Type.Object(
  { username: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'UpdateUsernameRequestDto', additionalProperties: false },
)

export type UpdateUsernameRequestDto = Static<typeof UpdateUsernameRequestDtoSchema>

export const UpdateVolumeDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    aniListId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    malId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hardcoverId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metronId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comicVineId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mangaBakaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cbrId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'UpdateVolumeDto', additionalProperties: false },
)

export type UpdateVolumeDto = Static<typeof UpdateVolumeDtoSchema>

export const UpdateWantToReadDtoSchema = Type.Object(
  { seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'UpdateWantToReadDto', additionalProperties: false },
)

export type UpdateWantToReadDto = Static<typeof UpdateWantToReadDtoSchema>

export const UploadCoverFileDtoSchema = Type.Object(
  {
    id: Type.Integer(),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lockCover: Type.Optional(Type.Boolean()),
  },
  { ref: 'UploadCoverFileDto', additionalProperties: false },
)

export type UploadCoverFileDto = Static<typeof UploadCoverFileDtoSchema>

export const UploadUrlDtoSchema = Type.Object(
  { url: Type.String({ minLength: 1 }) },
  { ref: 'UploadUrlDto', additionalProperties: false },
)

export type UploadUrlDto = Static<typeof UploadUrlDtoSchema>

export const UserPreferencesDtoSchema = Type.Object(
  {
    theme: SiteThemeDtoSchema,
    globalPageLayoutMode: Type.Optional(PageLayoutModeSchema),
    blurUnreadSummaries: Type.Boolean(),
    promptForDownloadSize: Type.Boolean(),
    noTransitions: Type.Boolean(),
    collapseSeriesRelationships: Type.Boolean(),
    locale: Type.String({ minLength: 1 }),
    colorScapeEnabled: Type.Boolean(),
    dataSaver: Type.Boolean(),
    promptForRereadsAfter: Type.Integer(),
    onDeckProgressDays: Type.Integer(),
    onDeckUpdateDays: Type.Integer(),
    customKeyBinds: Type.Object(
      {
        NavigateToSettings: Type.Optional(Type.Array(KeyBindSchema)),
        OpenSearch: Type.Optional(Type.Array(KeyBindSchema)),
        NavigateToScrobbling: Type.Optional(Type.Array(KeyBindSchema)),
        ToggleFullScreen: Type.Optional(Type.Array(KeyBindSchema)),
        BookmarkPage: Type.Optional(Type.Array(KeyBindSchema)),
        OpenHelp: Type.Optional(Type.Array(KeyBindSchema)),
        GoTo: Type.Optional(Type.Array(KeyBindSchema)),
        ToggleMenu: Type.Optional(Type.Array(KeyBindSchema)),
        PageLeft: Type.Optional(Type.Array(KeyBindSchema)),
        PageRight: Type.Optional(Type.Array(KeyBindSchema)),
        Escape: Type.Optional(Type.Array(KeyBindSchema)),
        PageUp: Type.Optional(Type.Array(KeyBindSchema)),
        PageDown: Type.Optional(Type.Array(KeyBindSchema)),
        OffsetDoublePage: Type.Optional(Type.Array(KeyBindSchema)),
        NextChapter: Type.Optional(Type.Array(KeyBindSchema)),
        PreviousChapter: Type.Optional(Type.Array(KeyBindSchema)),
        FirstPage: Type.Optional(Type.Array(KeyBindSchema)),
        LastPage: Type.Optional(Type.Array(KeyBindSchema)),
        NavigateHome: Type.Optional(Type.Array(KeyBindSchema)),
        OpenEventWidget: Type.Optional(Type.Array(KeyBindSchema)),
      },
      { additionalProperties: false },
    ),
    aniListScrobblingEnabled: Type.Optional(Type.Boolean()),
    wantToReadSync: Type.Optional(Type.Boolean()),
    bookReaderHighlightSlots: Type.Array(HighlightSlotSchema),
    socialPreferences: AppUserSocialPreferencesSchema,
    opdsPreferences: AppUserOpdsPreferencesSchema,
    koboSyncPreferences: AppUserKoboSyncPreferencesSchema,
  },
  { ref: 'UserPreferencesDto', additionalProperties: false },
)

export type UserPreferencesDto = Static<typeof UserPreferencesDtoSchema>

export const UserDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    oidcId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    roles: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    refreshToken: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    apiKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    preferences: Type.Optional(UserPreferencesDtoSchema),
    ageRestriction: Type.Optional(AgeRestrictionDtoSchema),
    kavitaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    identityProvider: Type.Optional(IdentityProviderSchema),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    authKeys: Type.Optional(Type.Union([Type.Array(AuthKeyDtoSchema), Type.Null()])),
    hasCoverImage: Type.Optional(Type.Boolean()),
  },
  { ref: 'UserDto', additionalProperties: false },
)

export type UserDto = Static<typeof UserDtoSchema>

export const UserParamsSchema = Type.Object(
  { pageNumber: Type.Optional(Type.Integer()), pageSize: Type.Optional(Type.Integer()) },
  { ref: 'UserParams', additionalProperties: false },
)

export type UserParams = Static<typeof UserParamsSchema>

export const UserRatingAndReviewDtoSchema = Type.Object(
  {
    rating: Type.Optional(Type.Number()),
    review: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hasBeenRated: Type.Optional(Type.Boolean()),
  },
  { ref: 'UserRatingAndReviewDto', additionalProperties: false },
)

export type UserRatingAndReviewDto = Static<typeof UserRatingAndReviewDtoSchema>

export const UserReadStatisticsSchema = Type.Object(
  {
    totalPagesRead: Type.Optional(Type.Integer()),
    totalWordsRead: Type.Optional(Type.Integer()),
    timeSpentReading: Type.Optional(Type.Integer()),
    lastActiveUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    avgHoursPerWeekSpentReading: Type.Optional(Type.Number()),
  },
  { ref: 'UserReadStatistics', additionalProperties: false },
)

export type UserReadStatistics = Static<typeof UserReadStatisticsSchema>

export const WritingStyleSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'WritingStyle',
  description: 'Members:\n- `0` — Horizontal\n- `1` — Vertical',
})

export type WritingStyle = Static<typeof WritingStyleSchema>

export const UserReadingProfileDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    userId: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    kind: Type.Optional(ReadingProfileKindSchema),
    deviceIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    seriesIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    libraryIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    readingDirection: ReadingDirectionSchema,
    scalingOption: ScalingOptionSchema,
    pageSplitOption: PageSplitOptionSchema,
    readerMode: ReaderModeSchema,
    autoCloseMenu: Type.Boolean(),
    showScreenHints: Type.Boolean(),
    emulateBook: Type.Boolean(),
    layoutMode: LayoutModeSchema,
    backgroundColor: Type.String({ minLength: 1 }),
    swipeToPaginate: Type.Boolean(),
    allowAutomaticWebtoonReaderDetection: Type.Boolean(),
    widthOverride: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    disableWidthOverride: Type.Optional(BreakPointSchema),
    bookReaderMargin: Type.Integer(),
    bookReaderLineSpacing: Type.Integer(),
    bookReaderFontSize: Type.Integer(),
    bookReaderFontFamily: Type.String({ minLength: 1 }),
    bookReaderTapToPaginate: Type.Boolean(),
    bookReaderReadingDirection: ReadingDirectionSchema,
    bookReaderWritingStyle: WritingStyleSchema,
    bookReaderThemeName: Type.String({ minLength: 1 }),
    bookReaderLayoutMode: BookPageLayoutModeSchema,
    bookReaderImmersiveMode: Type.Boolean(),
    bookReaderDisableBookmarkIcon: Type.Boolean(),
    pdfTheme: PdfThemeSchema,
    pdfScrollMode: PdfScrollModeSchema,
    pdfSpreadMode: PdfSpreadModeSchema,
  },
  { ref: 'UserReadingProfileDto', additionalProperties: false },
)

export type UserReadingProfileDto = Static<typeof UserReadingProfileDtoSchema>

export const UserReviewExtendedDtoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    body: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesId: Type.Optional(Type.Integer()),
    chapterId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    libraryId: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rating: Type.Optional(Type.Number()),
    series: Type.Optional(SeriesDtoSchema),
    chapter: Type.Optional(ChapterDtoSchema),
    createdUtc: Type.Optional(Type.String({ format: 'date-time' })),
    writers: Type.Optional(Type.Union([Type.Array(PersonDtoSchema), Type.Null()])),
  },
  { ref: 'UserReviewExtendedDto', additionalProperties: false },
)

export type UserReviewExtendedDto = Static<typeof UserReviewExtendedDtoSchema>

export const UserTokenInfoDtoSchema = Type.Object(
  {
    userId: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tokens: Type.Optional(Type.Union([Type.Array(TokenValidityInfoDtoSchema), Type.Null()])),
  },
  { ref: 'UserTokenInfoDto', additionalProperties: false },
)

export type UserTokenInfoDto = Static<typeof UserTokenInfoDtoSchema>

export const YearMonthGroupingDtoSchema = Type.Object(
  { year: Type.Optional(Type.Integer()), month: Type.Optional(Type.Integer()) },
  { ref: 'YearMonthGroupingDto', additionalProperties: false },
)

export type YearMonthGroupingDto = Static<typeof YearMonthGroupingDtoSchema>

export const YearMonthGroupingDtoStatCountSchema = Type.Object(
  { value: Type.Optional(YearMonthGroupingDtoSchema), count: Type.Optional(Type.Integer()) },
  { ref: 'YearMonthGroupingDtoStatCount', additionalProperties: false },
)

export type YearMonthGroupingDtoStatCount = Static<typeof YearMonthGroupingDtoStatCountSchema>

export const AuthKeySecurityScheme = {
  type: 'apiKey',
  description: 'Auth Key authentication. Enter your Auth key from your user settings',
  name: 'x-api-key',
  in: 'header',
}
