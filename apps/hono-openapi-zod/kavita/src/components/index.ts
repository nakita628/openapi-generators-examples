import * as z from 'zod'

export const ALMediaTitleSchema = z
  .strictObject({
    englishTitle: z.string().nullable().exactOptional(),
    romajiTitle: z.string().nullable().exactOptional(),
    nativeTitle: z.string().nullable().exactOptional(),
    preferredTitle: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ALMediaTitle' })

export type ALMediaTitle = z.infer<typeof ALMediaTitleSchema>

export const MessageEventPrioritySchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
  })
  .meta({ ref: 'MessageEventPriority' })

export type MessageEventPriority = z.infer<typeof MessageEventPrioritySchema>

export const SignalRMessageDtoSchema = z
  .strictObject({
    body: z.any().exactOptional(),
    name: z.string().nullable(),
    title: z.string().nullable().exactOptional(),
    subTitle: z.string().nullable().exactOptional(),
    eventType: z.string().nullable().exactOptional(),
    progress: z.string().nullable().exactOptional(),
    eventTimeUtc: z.iso.datetime({ offset: true }).exactOptional(),
    priority: MessageEventPrioritySchema.exactOptional(),
    code: z.string().nullable().exactOptional(),
    correlationId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SignalRMessageDto' })

export type SignalRMessageDto = z.infer<typeof SignalRMessageDtoSchema>

export const ScheduledScanDtoSchema = z
  .strictObject({
    jobId: z.string().nullable(),
    libraryId: z.int32().nullable().exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    runAtUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ScheduledScanDto' })

export type ScheduledScanDto = z.infer<typeof ScheduledScanDtoSchema>

export const ScheduledFolderScanDtoSchema = z
  .strictObject({
    libraryId: z.int32().nullable().exactOptional(),
    fromFolderWatcher: z.boolean().exactOptional(),
    runAtUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    folders: z.array(z.string()).nullable(),
    folderCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'ScheduledFolderScanDto' })

export type ScheduledFolderScanDto = z.infer<typeof ScheduledFolderScanDtoSchema>

export const UpcomingTaskDtoSchema = z
  .strictObject({
    taskId: z.string().nullable(),
    cron: z.string().nullable(),
    nextRunUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'UpcomingTaskDto' })

export type UpcomingTaskDto = z.infer<typeof UpcomingTaskDtoSchema>

export const MediaErrorReasonSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
  ])
  .meta({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
  })
  .meta({ ref: 'MediaErrorReason' })

export type MediaErrorReason = z.infer<typeof MediaErrorReasonSchema>

export const ScanIssueSummaryItemDtoSchema = z
  .strictObject({
    filePath: z.string().nullable().exactOptional(),
    reason: MediaErrorReasonSchema.exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ScanIssueSummaryItemDto' })

export type ScanIssueSummaryItemDto = z.infer<typeof ScanIssueSummaryItemDtoSchema>

export const LibraryScanEndedEventBodyDtoSchema = z
  .strictObject({
    libraryId: z.int32().exactOptional(),
    libraryName: z.string().nullable().exactOptional(),
    seriesAdded: z.int32().exactOptional(),
    seriesRemoved: z.int32().exactOptional(),
    seriesFailed: z.int32().exactOptional(),
    chaptersAdded: z.int32().exactOptional(),
    chaptersUpdated: z.int32().exactOptional(),
    chaptersRemoved: z.int32().exactOptional(),
    problemFiles: z.int32().exactOptional(),
    newProblemFiles: z.int32().exactOptional(),
    recentProblemFiles: z.array(ScanIssueSummaryItemDtoSchema).nullable().exactOptional(),
    endsJob: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LibraryScanEndedEventBodyDto' })

export type LibraryScanEndedEventBodyDto = z.infer<typeof LibraryScanEndedEventBodyDtoSchema>

export const RecentJobDtoSchema = z
  .strictObject({
    correlationId: z.string().nullable(),
    startedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    endedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    steps: z.array(SignalRMessageDtoSchema).nullable().exactOptional(),
    completed: z.boolean().exactOptional(),
    scanSummaries: z.array(LibraryScanEndedEventBodyDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'RecentJobDto' })

export type RecentJobDto = z.infer<typeof RecentJobDtoSchema>

export const ActivitySnapshotDtoSchema = z
  .strictObject({
    bootId: z.uuid().exactOptional(),
    startedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    running: z.array(SignalRMessageDtoSchema).nullable().exactOptional(),
    scheduled: z.array(ScheduledScanDtoSchema).nullable().exactOptional(),
    scheduledTotal: z.int32().exactOptional(),
    scheduledFolderScans: z.array(ScheduledFolderScanDtoSchema).nullable().exactOptional(),
    upcoming: z.array(UpcomingTaskDtoSchema).nullable().exactOptional(),
    recentJobs: z.array(RecentJobDtoSchema).nullable().exactOptional(),
    recentEntries: z.array(SignalRMessageDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ActivitySnapshotDto' })

export type ActivitySnapshotDto = z.infer<typeof ActivitySnapshotDtoSchema>

export const AgeRatingSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(-1),
  ])
  .meta({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
  })
  .meta({ ref: 'AgeRating' })

export type AgeRating = z.infer<typeof AgeRatingSchema>

export const AgeRatingDtoSchema = z
  .strictObject({ value: AgeRatingSchema.exactOptional(), title: z.string().nullable() })
  .meta({ ref: 'AgeRatingDto' })

export type AgeRatingDto = z.infer<typeof AgeRatingDtoSchema>

export const AgeRestrictionDtoSchema = z
  .strictObject({ ageRating: AgeRatingSchema, includeUnknowns: z.boolean() })
  .meta({ ref: 'AgeRestrictionDto' })

export type AgeRestrictionDto = z.infer<typeof AgeRestrictionDtoSchema>

export const AnnotationDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    xPath: z.string().nullable(),
    endingXPath: z.string().nullable().exactOptional(),
    selectedText: z.string().nullable().exactOptional(),
    comment: z.string().nullable().exactOptional(),
    commentHtml: z.string().nullable().exactOptional(),
    commentPlainText: z.string().nullable().exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
    context: z.string().nullable().exactOptional(),
    highlightCount: z.int32().exactOptional(),
    containsSpoiler: z.boolean().exactOptional(),
    pageNumber: z.int32().exactOptional(),
    selectedSlotIndex: z.int32().exactOptional(),
    likes: z.array(z.int32()).nullable().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    libraryName: z.string().nullable().exactOptional(),
    chapterId: z.int32(),
    volumeId: z.int32(),
    seriesId: z.int32(),
    libraryId: z.int32(),
    ownerUserId: z.int32(),
    ownerUsername: z.string().nullable().exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastModifiedUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'AnnotationDto' })

export type AnnotationDto = z.infer<typeof AnnotationDtoSchema>

export const FilterComparisonSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(15),
    z.literal(16),
    z.literal(17),
  ])
  .meta({
    description:
      'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
  })
  .meta({ ref: 'FilterComparison' })

export type FilterComparison = z.infer<typeof FilterComparisonSchema>

export const AnnotationFilterFieldSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
  ])
  .meta({
    description:
      'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
  })
  .meta({ ref: 'AnnotationFilterField' })

export type AnnotationFilterField = z.infer<typeof AnnotationFilterFieldSchema>

export const AnnotationFilterStatementDtoSchema = z
  .strictObject({
    comparison: FilterComparisonSchema.exactOptional(),
    field: AnnotationFilterFieldSchema.exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AnnotationFilterStatementDto' })

export type AnnotationFilterStatementDto = z.infer<typeof AnnotationFilterStatementDtoSchema>

export const FilterCombinationSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Or\n- `1` — And' })
  .meta({ ref: 'FilterCombination' })

export type FilterCombination = z.infer<typeof FilterCombinationSchema>

export const AnnotationSortFieldSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description: 'Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color',
  })
  .meta({ ref: 'AnnotationSortField' })

export type AnnotationSortField = z.infer<typeof AnnotationSortFieldSchema>

export const AnnotationSortOptionDtoSchema = z
  .strictObject({
    sortField: AnnotationSortFieldSchema.exactOptional(),
    isAscending: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AnnotationSortOptionDto' })

export type AnnotationSortOptionDto = z.infer<typeof AnnotationSortOptionDtoSchema>

export const FilterEntityTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
  })
  .meta({ ref: 'FilterEntityType' })

export type FilterEntityType = z.infer<typeof FilterEntityTypeSchema>

export const AnnotationFilterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    statements: z.array(AnnotationFilterStatementDtoSchema).nullable().exactOptional(),
    combination: FilterCombinationSchema.exactOptional(),
    sortOptions: AnnotationSortOptionDtoSchema.exactOptional(),
    entityType: FilterEntityTypeSchema.exactOptional(),
    limitTo: z.int32().exactOptional(),
  })
  .meta({ ref: 'AnnotationFilterDto' })

export type AnnotationFilterDto = z.infer<typeof AnnotationFilterDtoSchema>

export const KavitaPlusApiNameSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
  ])
  .meta({
    description:
      'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
  })
  .meta({ ref: 'KavitaPlusApiName' })

export type KavitaPlusApiName = z.infer<typeof KavitaPlusApiNameSchema>

export const DailyBucketDtoSchema = z
  .strictObject({
    date: z.iso.date().exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'DailyBucketDto' })

export type DailyBucketDto = z.infer<typeof DailyBucketDtoSchema>

export const ApiUsageDtoSchema = z
  .strictObject({
    apiName: KavitaPlusApiNameSchema.exactOptional(),
    lifetimeCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    last30DaysCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    dailyBuckets: z.array(DailyBucketDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ApiUsageDto' })

export type ApiUsageDto = z.infer<typeof ApiUsageDtoSchema>

export const ScrobbleProviderSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(5), z.literal(6)])
  .meta({
    description:
      'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
  })
  .meta({ ref: 'ScrobbleProvider' })

export type ScrobbleProvider = z.infer<typeof ScrobbleProviderSchema>

export const AppUserCollectionDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    promoted: z.boolean().exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
    itemCount: z.int32().exactOptional(),
    owner: z.string().nullable().exactOptional(),
    lastSyncUtc: z.iso.datetime({ offset: true }).exactOptional(),
    source: ScrobbleProviderSchema.exactOptional(),
    sourceUrl: z.string().nullable().exactOptional(),
    totalSourceCount: z.int32().exactOptional(),
    missingSeriesFromSource: z.string().nullable().exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AppUserCollectionDto' })

export type AppUserCollectionDto = z.infer<typeof AppUserCollectionDtoSchema>

export const AppUserKoboSyncPreferencesSchema = z
  .strictObject({
    syncItemLimit: z.int32().min(25).max(100).exactOptional(),
    forwardToKoboStore: z.boolean().exactOptional(),
    librarySyncEnabled: z.boolean().exactOptional(),
    syncLibraries: z.array(z.int32()).nullable().exactOptional(),
    readingListSyncEnabled: z.boolean().exactOptional(),
    syncReadingLists: z.array(z.int32()).nullable().exactOptional(),
    collectionSyncEnabled: z.boolean().exactOptional(),
    syncCollections: z.array(z.int32()).nullable().exactOptional(),
    managedCollection: z.int32().exactOptional(),
    hasManagedCollection: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AppUserKoboSyncPreferences' })

export type AppUserKoboSyncPreferences = z.infer<typeof AppUserKoboSyncPreferencesSchema>

export const AppUserOpdsPreferencesSchema = z
  .strictObject({
    embedProgressIndicator: z.boolean().exactOptional(),
    includeContinueFrom: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AppUserOpdsPreferences' })

export type AppUserOpdsPreferences = z.infer<typeof AppUserOpdsPreferencesSchema>

export const AppUserSocialPreferencesSchema = z
  .strictObject({
    shareReviews: z.boolean().exactOptional(),
    shareAnnotations: z.boolean().exactOptional(),
    viewOtherAnnotations: z.boolean().exactOptional(),
    socialLibraries: z.array(z.int32()).nullable().exactOptional(),
    socialMaxAgeRating: AgeRatingSchema.exactOptional(),
    socialIncludeUnknowns: z.boolean().exactOptional(),
    shareProfile: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AppUserSocialPreferences' })

export type AppUserSocialPreferences = z.infer<typeof AppUserSocialPreferencesSchema>

export const AuditLogMatchExternalIdsParamsDtoSchema = z
  .strictObject({
    aniListId: z.int32().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    mangaBakaId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    mangaBakaEditionId: z.string().nullable().exactOptional(),
    cbrId: z.int32().exactOptional(),
    hardcoverId: z.int32().exactOptional(),
  })
  .meta({ ref: 'AuditLogMatchExternalIdsParamsDto' })

export type AuditLogMatchExternalIdsParamsDto = z.infer<
  typeof AuditLogMatchExternalIdsParamsDtoSchema
>

export const AuditStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info' })
  .meta({ ref: 'AuditStatus' })

export type AuditStatus = z.infer<typeof AuditStatusSchema>

export const AuditSubjectTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
  })
  .meta({ ref: 'AuditSubjectType' })

export type AuditSubjectType = z.infer<typeof AuditSubjectTypeSchema>

export const AuthKeyProviderSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — User\n- `1` — System' })
  .meta({ ref: 'AuthKeyProvider' })

export type AuthKeyProvider = z.infer<typeof AuthKeyProviderSchema>

export const AuthKeyDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    key: z.string().nullable(),
    name: z.string().nullable(),
    createdAtUtc: z.iso.datetime({ offset: true }).exactOptional(),
    expiresAtUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastAccessedAtUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    provider: AuthKeyProviderSchema.exactOptional(),
  })
  .meta({ ref: 'AuthKeyDto' })

export type AuthKeyDto = z.infer<typeof AuthKeyDtoSchema>

export const AuthKeyExpiresAtDtoSchema = z
  .strictObject({ expiresAt: z.iso.datetime({ offset: true }).nullable() })
  .meta({ ref: 'AuthKeyExpiresAtDto' })

export type AuthKeyExpiresAtDto = z.infer<typeof AuthKeyExpiresAtDtoSchema>

export const AuthenticationTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
  })
  .meta({ ref: 'AuthenticationType' })

export type AuthenticationType = z.infer<typeof AuthenticationTypeSchema>

export const AuthorChapterDtoSchema = z
  .strictObject({
    libraryId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    chapterId: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AuthorChapterDto' })

export type AuthorChapterDto = z.infer<typeof AuthorChapterDtoSchema>

export const AuthorityValidationDtoSchema = z
  .strictObject({ authority: z.string().nullable().exactOptional() })
  .meta({ ref: 'AuthorityValidationDto' })

export type AuthorityValidationDto = z.infer<typeof AuthorityValidationDtoSchema>

export const AuthorityValidationResultSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
  })
  .meta({ ref: 'AuthorityValidationResult' })

export type AuthorityValidationResult = z.infer<typeof AuthorityValidationResultSchema>

type BookChapterItemType = {
  title?: string | null
  part?: string | null
  page?: number
  children?: BookChapterItemType[] | null
}

export const BookChapterItemSchema: z.ZodType<BookChapterItemType> = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    part: z.string().nullable().exactOptional(),
    page: z.int32().exactOptional(),
    children: z
      .array(z.lazy(() => BookChapterItemSchema))
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'BookChapterItem' })

export type BookChapterItem = z.infer<typeof BookChapterItemSchema>

export const MangaFormatSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
  })
  .meta({ ref: 'MangaFormat' })

export type MangaFormat = z.infer<typeof MangaFormatSchema>

export const PublicationStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
  })
  .meta({ ref: 'PublicationStatus' })

export type PublicationStatus = z.infer<typeof PublicationStatusSchema>

export const BookInfoDtoSchema = z
  .strictObject({
    bookTitle: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    volumeId: z.int32().exactOptional(),
    seriesFormat: MangaFormatSchema.exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    chapterNumber: z.string().nullable().exactOptional(),
    volumeNumber: z.string().nullable().exactOptional(),
    libraryId: z.int32().exactOptional(),
    pages: z.int32().exactOptional(),
    isSpecial: z.boolean().exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
    seriesPublicationStatus: PublicationStatusSchema.exactOptional(),
  })
  .meta({ ref: 'BookInfoDto' })

export type BookInfoDto = z.infer<typeof BookInfoDtoSchema>

export const BookPageLayoutModeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({
    description:
      'Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)',
  })
  .meta({ ref: 'BookPageLayoutMode' })

export type BookPageLayoutMode = z.infer<typeof BookPageLayoutModeSchema>

export const MetadataProviderSchema = z
  .union([z.literal(2), z.literal(3), z.literal(4)])
  .meta({ description: 'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup' })
  .meta({ ref: 'MetadataProvider' })

export type MetadataProvider = z.infer<typeof MetadataProviderSchema>

export const SeriesDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    originalName: z.string().nullable().exactOptional(),
    localizedName: z.string().nullable().exactOptional(),
    sortName: z.string().nullable().exactOptional(),
    pages: z.int32().exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    lastChapterAdded: z.iso.datetime({ offset: true }).exactOptional(),
    lastChapterAddedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    userRating: z.float32().exactOptional(),
    hasUserRated: z.boolean().exactOptional(),
    totalReads: z.int32().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    latestReadDate: z.iso.datetime({ offset: true }).exactOptional(),
    format: MangaFormatSchema.exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    sortNameLocked: z.boolean().exactOptional(),
    localizedNameLocked: z.boolean().exactOptional(),
    nameLocked: z.boolean().exactOptional(),
    wordCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    libraryId: z.int32().exactOptional(),
    libraryName: z.string().nullable().exactOptional(),
    minHoursToRead: z.int32().exactOptional(),
    maxHoursToRead: z.int32().exactOptional(),
    avgHoursToRead: z.float32().exactOptional(),
    folderPath: z.string().nullable().exactOptional(),
    lowestFolderPath: z.string().nullable().exactOptional(),
    lastFolderScanned: z.iso.datetime({ offset: true }).exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
    dontMatch: z.boolean().exactOptional(),
    isBlacklisted: z.boolean().exactOptional(),
    isStandAlone: z.boolean().exactOptional(),
    metadataProviderOverride: MetadataProviderSchema.exactOptional(),
    aniListId: z.int32().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hardcoverId: z.int32().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().exactOptional(),
    mangaBakaEditionId: z.string().nullable().exactOptional(),
    cbrId: z.int32().exactOptional(),
  })
  .meta({ ref: 'SeriesDto' })

export type SeriesDto = z.infer<typeof SeriesDtoSchema>

export const BookmarkDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    page: z.int32(),
    volumeId: z.int32(),
    seriesId: z.int32(),
    chapterId: z.int32(),
    imageOffset: z.int32().exactOptional(),
    xPath: z.string().nullable().exactOptional(),
    series: SeriesDtoSchema.exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'BookmarkDto' })

export type BookmarkDto = z.infer<typeof BookmarkDtoSchema>

export const LibraryTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
  })
  .meta({ ref: 'LibraryType' })

export type LibraryType = z.infer<typeof LibraryTypeSchema>

export const FileDimensionDtoSchema = z
  .strictObject({
    width: z.int32().exactOptional(),
    height: z.int32().exactOptional(),
    pageNumber: z.int32().exactOptional(),
    fileName: z.string().nullable().exactOptional(),
    isWide: z.boolean().exactOptional(),
  })
  .meta({ ref: 'FileDimensionDto' })

export type FileDimensionDto = z.infer<typeof FileDimensionDtoSchema>

export const BookmarkInfoDtoSchema = z
  .strictObject({
    seriesName: z.string().nullable().exactOptional(),
    seriesFormat: MangaFormatSchema.exactOptional(),
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    pages: z.int32().exactOptional(),
    pageDimensions: z.array(FileDimensionDtoSchema).nullable().exactOptional(),
    doublePairs: z.record(z.string(), z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'BookmarkInfoDto' })

export type BookmarkInfoDto = z.infer<typeof BookmarkInfoDtoSchema>

export const BookmarkSearchResultDtoSchema = z
  .strictObject({
    libraryId: z.int32().exactOptional(),
    volumeId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    chapterId: z.int32().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    localizedSeriesName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'BookmarkSearchResultDto' })

export type BookmarkSearchResultDto = z.infer<typeof BookmarkSearchResultDtoSchema>

export const BreakPointSchema = z
  .union([z.literal(0), z.literal(768), z.literal(1280), z.literal(1440)])
  .meta({
    description: 'Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop',
  })
  .meta({ ref: 'BreakPoint' })

export type BreakPoint = z.infer<typeof BreakPointSchema>

export const BrowseGenreDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable(),
    seriesCount: z.int32().exactOptional(),
    chapterCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'BrowseGenreDto' })

export type BrowseGenreDto = z.infer<typeof BrowseGenreDtoSchema>

export const PersonRoleSchema = z
  .union([
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(15),
  ])
  .meta({
    description:
      'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
  })
  .meta({ ref: 'PersonRole' })

export type PersonRole = z.infer<typeof PersonRoleSchema>

export const BrowsePersonDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable(),
    hasCoverImage: z.boolean().exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    aliases: z.array(z.string()).nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    asin: z.string().nullable().exactOptional(),
    aniListId: z.int32().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hardcoverId: z.string().nullable().exactOptional(),
    webLinks: z.array(z.string()).nullable().exactOptional(),
    roles: z.array(PersonRoleSchema).nullable().exactOptional(),
    seriesCount: z.int32().exactOptional(),
    chapterCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'BrowsePersonDto' })

export type BrowsePersonDto = z.infer<typeof BrowsePersonDtoSchema>

export const BrowseTagDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable(),
    seriesCount: z.int32().exactOptional(),
    chapterCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'BrowseTagDto' })

export type BrowseTagDto = z.infer<typeof BrowseTagDtoSchema>

export const BulkActionDtoSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    force: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'BulkActionDto' })

export type BulkActionDto = z.infer<typeof BulkActionDtoSchema>

export const BulkChapterSizeRequestSchema = z
  .strictObject({ chapterIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'BulkChapterSizeRequest' })

export type BulkChapterSizeRequest = z.infer<typeof BulkChapterSizeRequestSchema>

export const BulkReadingListSizeRequestSchema = z
  .strictObject({ readingListIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'BulkReadingListSizeRequest' })

export type BulkReadingListSizeRequest = z.infer<typeof BulkReadingListSizeRequestSchema>

export const BulkRemoveBookmarkForSeriesDtoSchema = z
  .strictObject({ seriesIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'BulkRemoveBookmarkForSeriesDto' })

export type BulkRemoveBookmarkForSeriesDto = z.infer<typeof BulkRemoveBookmarkForSeriesDtoSchema>

export const BulkSeriesSizeRequestSchema = z
  .strictObject({ seriesIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'BulkSeriesSizeRequest' })

export type BulkSeriesSizeRequest = z.infer<typeof BulkSeriesSizeRequestSchema>

export const BulkSetSeriesProfilesSchema = z
  .strictObject({
    profileIds: z.array(z.int32()).nullable().exactOptional(),
    seriesIds: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'BulkSetSeriesProfiles' })

export type BulkSetSeriesProfiles = z.infer<typeof BulkSetSeriesProfilesSchema>

export const BulkUpdateSideNavStreamVisibilityDtoSchema = z
  .strictObject({ ids: z.array(z.int32()).nullable(), visibility: z.boolean() })
  .meta({ ref: 'BulkUpdateSideNavStreamVisibilityDto' })

export type BulkUpdateSideNavStreamVisibilityDto = z.infer<
  typeof BulkUpdateSideNavStreamVisibilityDtoSchema
>

export const BulkVolumeSizeRequestSchema = z
  .strictObject({ volumeIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'BulkVolumeSizeRequest' })

export type BulkVolumeSizeRequest = z.infer<typeof BulkVolumeSizeRequestSchema>

export const CancelKavitaPlusLicenseDtoSchema = z
  .strictObject({ email: z.string().nullable(), comment: z.string().nullable().exactOptional() })
  .meta({ ref: 'CancelKavitaPlusLicenseDto' })

export type CancelKavitaPlusLicenseDto = z.infer<typeof CancelKavitaPlusLicenseDtoSchema>

export const CblImportReasonSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
  ])
  .meta({
    description:
      'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
  })
  .meta({ ref: 'CblImportReason' })

export type CblImportReason = z.infer<typeof CblImportReasonSchema>

export const CblMatchTierSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(-1),
  ])
  .meta({
    description:
      'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
  })
  .meta({ ref: 'CblMatchTier' })

export type CblMatchTier = z.infer<typeof CblMatchTierSchema>

export const CblSeriesCandidateSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CblSeriesCandidate' })

export type CblSeriesCandidate = z.infer<typeof CblSeriesCandidateSchema>

export const CblBookResultSchema = z
  .strictObject({
    order: z.int32().exactOptional(),
    series: z.string().nullable().exactOptional(),
    volume: z.string().nullable().exactOptional(),
    number: z.string().nullable().exactOptional(),
    libraryId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    readingListName: z.string().nullable().exactOptional(),
    reason: CblImportReasonSchema.exactOptional(),
    matchTier: CblMatchTierSchema.exactOptional(),
    chapterId: z.int32().exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
    matchedSeriesName: z.string().nullable().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    chapterNumber: z.string().nullable().exactOptional(),
    candidates: z.array(CblSeriesCandidateSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'CblBookResult' })

export type CblBookResult = z.infer<typeof CblBookResultSchema>

export const CblItemDecisionSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    volumeId: z.int32().exactOptional(),
    chapterId: z.int32().exactOptional(),
  })
  .meta({ ref: 'CblItemDecision' })

export type CblItemDecision = z.infer<typeof CblItemDecisionSchema>

export const CblImportDecisionsSchema = z
  .strictObject({
    itemResolutions: z.record(z.string(), CblItemDecisionSchema).nullable().exactOptional(),
    saveAsRemapRules: z.boolean().exactOptional(),
  })
  .meta({ ref: 'CblImportDecisions' })

export type CblImportDecisions = z.infer<typeof CblImportDecisionsSchema>

export const ReadingListProviderSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url' })
  .meta({ ref: 'ReadingListProvider' })

export type ReadingListProvider = z.infer<typeof ReadingListProviderSchema>

export const CblFinalizeRequestDtoSchema = z
  .strictObject({
    fileName: z.string().nullable().exactOptional(),
    decisions: CblImportDecisionsSchema.exactOptional(),
    provider: ReadingListProviderSchema.exactOptional(),
    repoPath: z.string().nullable().exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
    sha: z.string().nullable().exactOptional(),
    promote: z.boolean().exactOptional(),
  })
  .meta({ ref: 'CblFinalizeRequestDto' })

export type CblFinalizeRequestDto = z.infer<typeof CblFinalizeRequestDtoSchema>

export const CblImportResultSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success' })
  .meta({ ref: 'CblImportResult' })

export type CblImportResult = z.infer<typeof CblImportResultSchema>

export const CblImportSummaryDtoSchema = z
  .strictObject({
    cblName: z.string().nullable().exactOptional(),
    fileName: z.string().nullable().exactOptional(),
    results: z.array(CblBookResultSchema).nullable().exactOptional(),
    success: CblImportResultSchema.exactOptional(),
    successfulInserts: z.array(CblBookResultSchema).nullable().exactOptional(),
    isUpdate: z.boolean().exactOptional(),
    readingListId: z.int32().exactOptional(),
  })
  .meta({ ref: 'CblImportSummaryDto' })

export type CblImportSummaryDto = z.infer<typeof CblImportSummaryDtoSchema>

export const CblReValidateRequestDtoSchema = z
  .strictObject({ fileName: z.string().nullable().exactOptional() })
  .meta({ ref: 'CblReValidateRequestDto' })

export type CblReValidateRequestDto = z.infer<typeof CblReValidateRequestDtoSchema>

export const CblRemapRuleKindSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter' })
  .meta({ ref: 'CblRemapRuleKind' })

export type CblRemapRuleKind = z.infer<typeof CblRemapRuleKindSchema>

export const CblRepoItemDtoSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    isDirectory: z.boolean().exactOptional(),
    sha: z.string().nullable().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
    existingReadingListId: z.int32().nullable().exactOptional(),
    alreadySynced: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'CblRepoItemDto' })

export type CblRepoItemDto = z.infer<typeof CblRepoItemDtoSchema>

export const GithubRateLimitDtoSchema = z
  .strictObject({
    remaining: z.int32().nullable().exactOptional(),
    limit: z.int32().nullable().exactOptional(),
    resetsAtUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    isLow: z.boolean().meta({ readOnly: true }).exactOptional(),
    isExhausted: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'GithubRateLimitDto' })

export type GithubRateLimitDto = z.infer<typeof GithubRateLimitDtoSchema>

export const CblRepoBrowseResultDtoSchema = z
  .strictObject({
    items: z.array(CblRepoItemDtoSchema).nullable().exactOptional(),
    rateLimit: GithubRateLimitDtoSchema.exactOptional(),
    fromCache: z.boolean().exactOptional(),
  })
  .meta({ ref: 'CblRepoBrowseResultDto' })

export type CblRepoBrowseResultDto = z.infer<typeof CblRepoBrowseResultDtoSchema>

export const CblRepoImportRequestDtoSchema = z
  .strictObject({ items: z.array(CblRepoItemDtoSchema).nullable().exactOptional() })
  .meta({ ref: 'CblRepoImportRequestDto' })

export type CblRepoImportRequestDto = z.infer<typeof CblRepoImportRequestDtoSchema>

export const CblSavedFileDtoSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    fileName: z.string().nullable().exactOptional(),
    provider: ReadingListProviderSchema.exactOptional(),
    repoPath: z.string().nullable().exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
    sha: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CblSavedFileDto' })

export type CblSavedFileDto = z.infer<typeof CblSavedFileDtoSchema>

export const ChangeEmailOnLicenseDtoSchema = z
  .strictObject({ oldEmail: z.string().nullable(), newEmail: z.string().nullable() })
  .meta({ ref: 'ChangeEmailOnLicenseDto' })

export type ChangeEmailOnLicenseDto = z.infer<typeof ChangeEmailOnLicenseDtoSchema>

export const RatingAuthoritySchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — User\n- `1` — Critic' })
  .meta({ ref: 'RatingAuthority' })

export type RatingAuthority = z.infer<typeof RatingAuthoritySchema>

export const UserReviewDtoSchema = z
  .strictObject({
    tagline: z.string().nullable().exactOptional(),
    body: z.string().nullable().exactOptional(),
    bodyJustText: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    chapterId: z.int32().nullable().exactOptional(),
    libraryId: z.int32().exactOptional(),
    username: z.string().nullable().exactOptional(),
    userId: z.int32().exactOptional(),
    totalVotes: z.int32().exactOptional(),
    rating: z.float32().exactOptional(),
    rawBody: z.string().nullable().exactOptional(),
    score: z.int32().exactOptional(),
    siteUrl: z.string().nullable().exactOptional(),
    isExternal: z.boolean().exactOptional(),
    provider: ScrobbleProviderSchema.exactOptional(),
    authority: RatingAuthoritySchema.exactOptional(),
  })
  .meta({ ref: 'UserReviewDto' })

export type UserReviewDto = z.infer<typeof UserReviewDtoSchema>

export const RatingDtoSchema = z
  .strictObject({
    averageScore: z.int32().exactOptional(),
    provider: ScrobbleProviderSchema.exactOptional(),
    authority: RatingAuthoritySchema.exactOptional(),
    providerUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'RatingDto' })

export type RatingDto = z.infer<typeof RatingDtoSchema>

export const ChapterDetailPlusDtoSchema = z
  .strictObject({
    rating: z.float32().exactOptional(),
    hasBeenRated: z.boolean().exactOptional(),
    reviews: z.array(UserReviewDtoSchema).nullable().exactOptional(),
    ratings: z.array(RatingDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ChapterDetailPlusDto' })

export type ChapterDetailPlusDto = z.infer<typeof ChapterDetailPlusDtoSchema>

export const MangaFileDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    filePath: z.string().nullable().exactOptional(),
    pages: z.int32().exactOptional(),
    bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    format: MangaFormatSchema.exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    extension: z.string().nullable().exactOptional(),
    koreaderHash: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MangaFileDto' })

export type MangaFileDto = z.infer<typeof MangaFileDtoSchema>

export const PersonDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable(),
    hasCoverImage: z.boolean().exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    aliases: z.array(z.string()).nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    asin: z.string().nullable().exactOptional(),
    aniListId: z.int32().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hardcoverId: z.string().nullable().exactOptional(),
    webLinks: z.array(z.string()).nullable().exactOptional(),
    roles: z.array(PersonRoleSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'PersonDto' })

export type PersonDto = z.infer<typeof PersonDtoSchema>

export const GenreTagDtoSchema = z
  .strictObject({ id: z.int32().exactOptional(), title: z.string().nullable() })
  .meta({ ref: 'GenreTagDto' })

export type GenreTagDto = z.infer<typeof GenreTagDtoSchema>

export const TagDtoSchema = z
  .strictObject({ id: z.int32().exactOptional(), title: z.string().nullable() })
  .meta({ ref: 'TagDto' })

export type TagDto = z.infer<typeof TagDtoSchema>

export const ChapterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    range: z.string().nullable().exactOptional(),
    number: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    minNumber: z.float32().exactOptional(),
    maxNumber: z.float32().exactOptional(),
    sortOrder: z.float32().exactOptional(),
    pages: z.int32().exactOptional(),
    isSpecial: z.boolean().exactOptional(),
    title: z.string().nullable().exactOptional(),
    files: z.array(MangaFileDtoSchema).nullable().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    totalReads: z.int32().exactOptional(),
    lastReadingProgressUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastReadingProgress: z.iso.datetime({ offset: true }).exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    volumeId: z.int32().exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastModifiedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).exactOptional(),
    titleName: z.string().nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
    wordCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    volumeTitle: z.string().nullable().exactOptional(),
    minHoursToRead: z.int32().exactOptional(),
    maxHoursToRead: z.int32().exactOptional(),
    avgHoursToRead: z.float32().exactOptional(),
    webLinks: z.string().nullable().exactOptional(),
    isbn: z.string().nullable().exactOptional(),
    writers: z.array(PersonDtoSchema).nullable().exactOptional(),
    coverArtists: z.array(PersonDtoSchema).nullable().exactOptional(),
    publishers: z.array(PersonDtoSchema).nullable().exactOptional(),
    characters: z.array(PersonDtoSchema).nullable().exactOptional(),
    pencillers: z.array(PersonDtoSchema).nullable().exactOptional(),
    inkers: z.array(PersonDtoSchema).nullable().exactOptional(),
    imprints: z.array(PersonDtoSchema).nullable().exactOptional(),
    colorists: z.array(PersonDtoSchema).nullable().exactOptional(),
    letterers: z.array(PersonDtoSchema).nullable().exactOptional(),
    editors: z.array(PersonDtoSchema).nullable().exactOptional(),
    translators: z.array(PersonDtoSchema).nullable().exactOptional(),
    teams: z.array(PersonDtoSchema).nullable().exactOptional(),
    locations: z.array(PersonDtoSchema).nullable().exactOptional(),
    genres: z.array(GenreTagDtoSchema).nullable().exactOptional(),
    tags: z.array(TagDtoSchema).nullable().exactOptional(),
    publicationStatus: PublicationStatusSchema.exactOptional(),
    language: z.string().nullable().exactOptional(),
    count: z.int32().exactOptional(),
    totalCount: z.int32().exactOptional(),
    languageLocked: z.boolean().exactOptional(),
    summaryLocked: z.boolean().exactOptional(),
    ageRatingLocked: z.boolean().exactOptional(),
    publicationStatusLocked: z.boolean().exactOptional(),
    genresLocked: z.boolean().exactOptional(),
    tagsLocked: z.boolean().exactOptional(),
    writerLocked: z.boolean().exactOptional(),
    characterLocked: z.boolean().exactOptional(),
    coloristLocked: z.boolean().exactOptional(),
    editorLocked: z.boolean().exactOptional(),
    inkerLocked: z.boolean().exactOptional(),
    imprintLocked: z.boolean().exactOptional(),
    lettererLocked: z.boolean().exactOptional(),
    pencillerLocked: z.boolean().exactOptional(),
    publisherLocked: z.boolean().exactOptional(),
    translatorLocked: z.boolean().exactOptional(),
    teamLocked: z.boolean().exactOptional(),
    locationLocked: z.boolean().exactOptional(),
    coverArtistLocked: z.boolean().exactOptional(),
    releaseDateLocked: z.boolean().exactOptional(),
    titleNameLocked: z.boolean().exactOptional(),
    sortOrderLocked: z.boolean().exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
    format: MangaFormatSchema.exactOptional(),
    aniListId: z.int32().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hardcoverId: z.int32().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().exactOptional(),
    cbrId: z.int32().exactOptional(),
  })
  .meta({ ref: 'ChapterDto' })

export type ChapterDto = z.infer<typeof ChapterDtoSchema>

export const ChapterInfoDtoSchema = z
  .strictObject({
    chapterNumber: z.string().nullable().exactOptional(),
    volumeNumber: z.string().nullable().exactOptional(),
    volumeId: z.int32().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    seriesFormat: MangaFormatSchema.exactOptional(),
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
    pages: z.int32().exactOptional(),
    fileName: z.string().nullable().exactOptional(),
    isSpecial: z.boolean().exactOptional(),
    subtitle: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    seriesTotalPages: z.int32().exactOptional(),
    seriesTotalPagesRead: z.int32().exactOptional(),
    seriesPublicationStatus: PublicationStatusSchema.exactOptional(),
    pageDimensions: z.array(FileDimensionDtoSchema).nullable().exactOptional(),
    doublePairs: z.record(z.string(), z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'ChapterInfoDto' })

export type ChapterInfoDto = z.infer<typeof ChapterInfoDtoSchema>

export const ChapterRestoreInfoDtoSchema = z
  .strictObject({
    chapterId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    seriesTitle: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    removedAtUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ChapterRestoreInfoDto' })

export type ChapterRestoreInfoDto = z.infer<typeof ChapterRestoreInfoDtoSchema>

export const CharacterRoleSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background' })
  .meta({ ref: 'CharacterRole' })

export type CharacterRole = z.infer<typeof CharacterRoleSchema>

export const CheckForFilesInFolderRootsDtoSchema = z
  .strictObject({ roots: z.array(z.string()).nullable().exactOptional() })
  .meta({ ref: 'CheckForFilesInFolderRootsDto' })

export type CheckForFilesInFolderRootsDto = z.infer<typeof CheckForFilesInFolderRootsDtoSchema>

export const ClientDeviceTypeSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
  ])
  .meta({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
  })
  .meta({ ref: 'ClientDeviceType' })

export type ClientDeviceType = z.infer<typeof ClientDeviceTypeSchema>

export const ClientDevicePlatformSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
  })
  .meta({ ref: 'ClientDevicePlatform' })

export type ClientDevicePlatform = z.infer<typeof ClientDevicePlatformSchema>

export const ClientInfoDtoSchema = z
  .strictObject({
    userAgent: z.string().nullable().exactOptional(),
    ipAddress: z.string().nullable().exactOptional(),
    authType: AuthenticationTypeSchema.exactOptional(),
    clientType: ClientDeviceTypeSchema.exactOptional(),
    appVersion: z.string().nullable().exactOptional(),
    browser: z.string().nullable().exactOptional(),
    browserVersion: z.string().nullable().exactOptional(),
    platform: ClientDevicePlatformSchema.exactOptional(),
    deviceType: z.string().nullable().exactOptional(),
    screenWidth: z.int32().nullable().exactOptional(),
    screenHeight: z.int32().nullable().exactOptional(),
    orientation: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ClientInfoDto' })

export type ClientInfoDto = z.infer<typeof ClientInfoDtoSchema>

export const ClientDeviceDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    friendlyName: z.string().nullable().exactOptional(),
    uiFingerprint: z.string().nullable().exactOptional(),
    currentClientInfo: ClientInfoDtoSchema.exactOptional(),
    firstSeenUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastSeenUtc: z.iso.datetime({ offset: true }).exactOptional(),
    ownerUsername: z.string().nullable().exactOptional(),
    ownerUserId: z.int32().exactOptional(),
  })
  .meta({ ref: 'ClientDeviceDto' })

export type ClientDeviceDto = z.infer<typeof ClientDeviceDtoSchema>

export const ClientDeviceTypeStatCountSchema = z
  .strictObject({
    value: ClientDeviceTypeSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'ClientDeviceTypeStatCount' })

export type ClientDeviceTypeStatCount = z.infer<typeof ClientDeviceTypeStatCountSchema>

export const CollectionTagBulkAddDtoSchema = z
  .strictObject({
    collectionTagId: z.int32().exactOptional(),
    collectionTagTitle: z.string().nullable().exactOptional(),
    seriesIds: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'CollectionTagBulkAddDto' })

export type CollectionTagBulkAddDto = z.infer<typeof CollectionTagBulkAddDtoSchema>

export const ColorScapeDtoSchema = z
  .strictObject({
    primary: z.string().nullable().exactOptional(),
    secondary: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ColorScapeDto' })

export type ColorScapeDto = z.infer<typeof ColorScapeDtoSchema>

export const ConfirmEmailDtoSchema = z
  .strictObject({
    email: z.string().min(1),
    token: z.string().min(1),
    password: z.string().min(6).max(256),
    username: z.string().min(1),
  })
  .meta({ ref: 'ConfirmEmailDto' })

export type ConfirmEmailDto = z.infer<typeof ConfirmEmailDtoSchema>

export const ConfirmEmailUpdateDtoSchema = z
  .strictObject({ email: z.string().min(1), token: z.string().min(1) })
  .meta({ ref: 'ConfirmEmailUpdateDto' })

export type ConfirmEmailUpdateDto = z.infer<typeof ConfirmEmailUpdateDtoSchema>

export const ConfirmMigrationEmailDtoSchema = z
  .strictObject({
    email: z.string().nullable().exactOptional(),
    token: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ConfirmMigrationEmailDto' })

export type ConfirmMigrationEmailDto = z.infer<typeof ConfirmMigrationEmailDtoSchema>

export const ConfirmPasswordResetDtoSchema = z
  .strictObject({
    email: z.string().min(1),
    token: z.string().min(1),
    password: z.string().min(6).max(256),
  })
  .meta({ ref: 'ConfirmPasswordResetDto' })

export type ConfirmPasswordResetDto = z.infer<typeof ConfirmPasswordResetDtoSchema>

export const ConflictResolutionSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace' })
  .meta({ ref: 'ConflictResolution' })

export type ConflictResolution = z.infer<typeof ConflictResolutionSchema>

export const CopySettingsFromLibraryDtoSchema = z
  .strictObject({
    sourceLibraryId: z.int32().exactOptional(),
    targetLibraryIds: z.array(z.int32()).nullable().exactOptional(),
    includeType: z.boolean().exactOptional(),
  })
  .meta({ ref: 'CopySettingsFromLibraryDto' })

export type CopySettingsFromLibraryDto = z.infer<typeof CopySettingsFromLibraryDtoSchema>

export const CoverImageSizeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({ description: 'Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge' })
  .meta({ ref: 'CoverImageSize' })

export type CoverImageSize = z.infer<typeof CoverImageSizeSchema>

export const EmailDevicePlatformSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description: 'Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo',
  })
  .meta({ ref: 'EmailDevicePlatform' })

export type EmailDevicePlatform = z.infer<typeof EmailDevicePlatformSchema>

export const CreateEmailDeviceDtoSchema = z
  .strictObject({
    name: z.string().min(1),
    platform: EmailDevicePlatformSchema,
    emailAddress: z.string().min(1),
  })
  .meta({ ref: 'CreateEmailDeviceDto' })

export type CreateEmailDeviceDto = z.infer<typeof CreateEmailDeviceDtoSchema>

export const CreatePersonalToCDtoSchema = z
  .strictObject({
    chapterId: z.int32(),
    volumeId: z.int32(),
    seriesId: z.int32(),
    libraryId: z.int32(),
    pageNumber: z.int32(),
    title: z.string().nullable(),
    bookScrollId: z.string().nullable().exactOptional(),
    selectedText: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CreatePersonalToCDto' })

export type CreatePersonalToCDto = z.infer<typeof CreatePersonalToCDtoSchema>

export const CreateReadingListDtoSchema = z
  .strictObject({ title: z.string().nullable().exactOptional() })
  .meta({ ref: 'CreateReadingListDto' })

export type CreateReadingListDto = z.infer<typeof CreateReadingListDtoSchema>

export const CreateRemapRuleDtoSchema = z
  .strictObject({
    cblSeriesName: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    cblVolume: z.string().nullable().exactOptional(),
    cblNumber: z.string().nullable().exactOptional(),
    volumeId: z.int32().nullable().exactOptional(),
    chapterId: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'CreateRemapRuleDto' })

export type CreateRemapRuleDto = z.infer<typeof CreateRemapRuleDtoSchema>

export const DashboardStreamTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
  })
  .meta({ ref: 'DashboardStreamType' })

export type DashboardStreamType = z.infer<typeof DashboardStreamTypeSchema>

export const DashboardStreamDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable(),
    isProvided: z.boolean().exactOptional(),
    order: z.int32().exactOptional(),
    smartFilterEncoded: z.string().nullable().exactOptional(),
    smartFilterId: z.int32().nullable().exactOptional(),
    streamType: DashboardStreamTypeSchema.exactOptional(),
    visible: z.boolean().exactOptional(),
    entityType: FilterEntityTypeSchema.exactOptional(),
  })
  .meta({ ref: 'DashboardStreamDto' })

export type DashboardStreamDto = z.infer<typeof DashboardStreamDtoSchema>

export const DateTimeStatCountWithFormatSchema = z
  .strictObject({
    value: z.iso.datetime({ offset: true }).exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    format: MangaFormatSchema.exactOptional(),
  })
  .meta({ ref: 'DateTimeStatCountWithFormat' })

export type DateTimeStatCountWithFormat = z.infer<typeof DateTimeStatCountWithFormatSchema>

export const DayOfWeekSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
  ])
  .meta({
    description:
      'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
  })
  .meta({ ref: 'DayOfWeek' })

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const DayOfWeekStatCountSchema = z
  .strictObject({
    value: DayOfWeekSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'DayOfWeekStatCount' })

export type DayOfWeekStatCount = z.infer<typeof DayOfWeekStatCountSchema>

export const DecodeFilterDtoSchema = z
  .strictObject({ encodedFilter: z.string().nullable().exactOptional() })
  .meta({ ref: 'DecodeFilterDto' })

export type DecodeFilterDto = z.infer<typeof DecodeFilterDtoSchema>

export const DeleteChaptersDtoSchema = z
  .strictObject({ chapterIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'DeleteChaptersDto' })

export type DeleteChaptersDto = z.infer<typeof DeleteChaptersDtoSchema>

export const DeleteCollectionsDtoSchema = z
  .strictObject({ collectionIds: z.array(z.int32()) })
  .meta({ ref: 'DeleteCollectionsDto' })

export type DeleteCollectionsDto = z.infer<typeof DeleteCollectionsDtoSchema>

export const DeleteReadingListsDtoSchema = z
  .strictObject({ readingListIds: z.array(z.int32()) })
  .meta({ ref: 'DeleteReadingListsDto' })

export type DeleteReadingListsDto = z.infer<typeof DeleteReadingListsDtoSchema>

export const DeleteSeriesDtoSchema = z
  .strictObject({ seriesIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'DeleteSeriesDto' })

export type DeleteSeriesDto = z.infer<typeof DeleteSeriesDtoSchema>

export const DeviceClientBreakdownDtoSchema = z
  .strictObject({
    records: z.array(ClientDeviceTypeStatCountSchema).nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'DeviceClientBreakdownDto' })

export type DeviceClientBreakdownDto = z.infer<typeof DeviceClientBreakdownDtoSchema>

export const DirectoryDtoSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    fullPath: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DirectoryDto' })

export type DirectoryDto = z.infer<typeof DirectoryDtoSchema>

export const DownloadBookmarkDtoSchema = z
  .strictObject({ bookmarks: z.array(BookmarkDtoSchema) })
  .meta({ ref: 'DownloadBookmarkDto' })

export type DownloadBookmarkDto = z.infer<typeof DownloadBookmarkDtoSchema>

export const DownloadableSiteThemeDtoSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    cssUrl: z.string().nullable().exactOptional(),
    cssFile: z.string().nullable().exactOptional(),
    previewUrls: z.array(z.string()).nullable().exactOptional(),
    alreadyDownloaded: z.boolean().exactOptional(),
    sha: z.string().nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    author: z.string().nullable().exactOptional(),
    lastCompatibleVersion: z.string().nullable().exactOptional(),
    isCompatible: z.boolean().exactOptional(),
    description: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DownloadableSiteThemeDto' })

export type DownloadableSiteThemeDto = z.infer<typeof DownloadableSiteThemeDtoSchema>

export const EditionEntryTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other' })
  .meta({ ref: 'EditionEntryType' })

export type EditionEntryType = z.infer<typeof EditionEntryTypeSchema>

export const EmailDeviceDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    emailAddress: z.string().nullable().exactOptional(),
    platform: EmailDevicePlatformSchema.exactOptional(),
  })
  .meta({ ref: 'EmailDeviceDto' })

export type EmailDeviceDto = z.infer<typeof EmailDeviceDtoSchema>

export const EmailHistoryDtoSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    sent: z.boolean().exactOptional(),
    sendDate: z.iso.datetime({ offset: true }).exactOptional(),
    emailTemplate: z.string().nullable().exactOptional(),
    errorMessage: z.string().nullable().exactOptional(),
    toUserName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EmailHistoryDto' })

export type EmailHistoryDto = z.infer<typeof EmailHistoryDtoSchema>

export const EmailTestResultDtoSchema = z
  .strictObject({
    successful: z.boolean().exactOptional(),
    errorMessage: z.string().nullable().exactOptional(),
    emailAddress: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EmailTestResultDto' })

export type EmailTestResultDto = z.infer<typeof EmailTestResultDtoSchema>

export const EncodeFormatSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG' })
  .meta({ ref: 'EncodeFormat' })

export type EncodeFormat = z.infer<typeof EncodeFormatSchema>

export const FontProviderSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `1` — System\n- `2` — User' })
  .meta({ ref: 'FontProvider' })

export type FontProvider = z.infer<typeof FontProviderSchema>

export const EpubFontDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    family: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    provider: FontProviderSchema.exactOptional(),
    fileName: z.string().nullable().exactOptional(),
    style: z.string().nullable().exactOptional(),
    weight: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EpubFontDto' })

export type EpubFontDto = z.infer<typeof EpubFontDtoSchema>

export const ExternalChapterDtoSchema = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    issueNumber: z.string().nullable().exactOptional(),
    criticRating: z.number().nullable().exactOptional(),
    userRating: z.number().nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    writers: z.array(z.string()).nullable().exactOptional(),
    artists: z.array(z.string()).nullable().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    publisher: z.string().nullable().exactOptional(),
    coverImageUrl: z.string().nullable().exactOptional(),
    issueUrl: z.string().nullable().exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    mangaBakaWorkId: z.string().nullable().exactOptional(),
    criticReviews: z.array(UserReviewDtoSchema).nullable().exactOptional(),
    userReviews: z.array(UserReviewDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ExternalChapterDto' })

export type ExternalChapterDto = z.infer<typeof ExternalChapterDtoSchema>

export const ExternalCoverImageTypeSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
  ])
  .meta({
    description:
      'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
  })
  .meta({ ref: 'ExternalCoverImageType' })

export type ExternalCoverImageType = z.infer<typeof ExternalCoverImageTypeSchema>

export const ExternalCoverResponseDtoSchema = z
  .strictObject({
    url: z.string().nullable(),
    type: ExternalCoverImageTypeSchema.exactOptional(),
    number: z.float32().nullable().exactOptional(),
    language: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ExternalCoverResponseDto' })

export type ExternalCoverResponseDto = z.infer<typeof ExternalCoverResponseDtoSchema>

export const ExternalEditionDtoSchema = z
  .strictObject({
    id: z.string().nullable(),
    title: z.string().nullable(),
    format: z.string().nullable(),
    language: z.string().nullable().exactOptional(),
    publisher: z.string().nullable().exactOptional(),
    type: EditionEntryTypeSchema.exactOptional(),
    mainCount: z.int32().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'ExternalEditionDto' })

export type ExternalEditionDto = z.infer<typeof ExternalEditionDtoSchema>

export const PlusMediaFormatSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
  })
  .meta({ ref: 'PlusMediaFormat' })

export type PlusMediaFormat = z.infer<typeof PlusMediaFormatSchema>

export const ExternalMetadataIdsDtoSchema = z
  .strictObject({
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    mangabakaId: z.int32().nullable().exactOptional(),
    mangaBakaEditionId: z.string().nullable().exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    isStandAlone: z.boolean().exactOptional(),
    cbrId: z.int32().nullable().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    localizedSeriesName: z.string().nullable().exactOptional(),
    plusMediaFormat: PlusMediaFormatSchema.exactOptional(),
  })
  .meta({ ref: 'ExternalMetadataIdsDto' })

export type ExternalMetadataIdsDto = z.infer<typeof ExternalMetadataIdsDtoSchema>

export const LocalizedTitleDtoSchema = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    isPrimary: z.boolean().exactOptional(),
    isOfficial: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LocalizedTitleDto' })

export type LocalizedTitleDto = z.infer<typeof LocalizedTitleDtoSchema>

export const SeriesStaffDtoSchema = z
  .strictObject({
    name: z.string().nullable(),
    firstName: z.string().nullable().exactOptional(),
    lastName: z.string().nullable().exactOptional(),
    url: z.string().nullable(),
    role: z.string().nullable(),
    imageUrl: z.string().nullable().exactOptional(),
    gender: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SeriesStaffDto' })

export type SeriesStaffDto = z.infer<typeof SeriesStaffDtoSchema>

export const TagWeightSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
  })
  .meta({ ref: 'TagWeight' })

export type TagWeight = z.infer<typeof TagWeightSchema>

export const MetadataTagDtoSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    description: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    rank: z.int32().nullable().meta({ readOnly: true }).exactOptional(),
    isGeneralSpoiler: z.boolean().meta({ readOnly: true }).exactOptional(),
    isMediaSpoiler: z.boolean().meta({ readOnly: true }).exactOptional(),
    isAdult: z.boolean().meta({ readOnly: true }).exactOptional(),
    tagWeight: TagWeightSchema.exactOptional(),
  })
  .meta({ ref: 'MetadataTagDto' })

export type MetadataTagDto = z.infer<typeof MetadataTagDtoSchema>

export const RelationKindSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(16),
  ])
  .meta({
    description:
      'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
  })
  .meta({ ref: 'RelationKind' })

export type RelationKind = z.infer<typeof RelationKindSchema>

export const SeriesCharacterSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    description: z.string().nullable(),
    url: z.string().nullable(),
    imageUrl: z.string().nullable().exactOptional(),
    role: CharacterRoleSchema.exactOptional(),
  })
  .meta({ ref: 'SeriesCharacter' })

export type SeriesCharacter = z.infer<typeof SeriesCharacterSchema>

type ExternalSeriesDetailDtoType = {
  name?: string | null
  titles?: z.infer<typeof ALMediaTitleSchema>
  localizedTitles?: { [key: string]: z.infer<typeof LocalizedTitleDtoSchema>[] } | null
  aniListId?: number | null
  malId?: number | null
  cbrId?: number | null
  hardcoverId?: number | null
  isStandAlone?: boolean
  mangabakaId?: number | null
  synonyms?: string[] | null
  plusMediaFormat?: z.infer<typeof PlusMediaFormatSchema>
  siteUrl?: string | null
  coverUrl?: string | null
  genres?: string[] | null
  staff?: z.infer<typeof SeriesStaffDtoSchema>[] | null
  tags?: z.infer<typeof MetadataTagDtoSchema>[] | null
  summary?: string | null
  ageRating?: z.infer<typeof AgeRatingSchema>
  ageRatingRaw?: string | null
  provider?: z.infer<typeof ScrobbleProviderSchema>
  startDate?: string | null
  endDate?: string | null
  averageScore?: number
  chapters?: number
  volumes?: number
  relations?: z.infer<typeof SeriesRelationshipSchema>[] | null
  characters?: z.infer<typeof SeriesCharacterSchema>[] | null
  ratings?: z.infer<typeof RatingDtoSchema>[] | null
  publisher?: string | null
  chapterDtos?: z.infer<typeof ExternalChapterDtoSchema>[] | null
  editions?: z.infer<typeof ExternalEditionDtoSchema>[] | null
}

export const ExternalSeriesDetailDtoSchema: z.ZodType<ExternalSeriesDetailDtoType> = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    titles: ALMediaTitleSchema.exactOptional(),
    localizedTitles: z
      .record(z.string(), z.array(LocalizedTitleDtoSchema))
      .nullable()
      .exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    cbrId: z.int32().nullable().exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    isStandAlone: z.boolean().exactOptional(),
    mangabakaId: z.int32().nullable().exactOptional(),
    synonyms: z.array(z.string()).nullable().exactOptional(),
    plusMediaFormat: PlusMediaFormatSchema.exactOptional(),
    siteUrl: z.string().nullable().exactOptional(),
    coverUrl: z.string().nullable().exactOptional(),
    genres: z.array(z.string()).nullable().exactOptional(),
    staff: z.array(SeriesStaffDtoSchema).nullable().exactOptional(),
    tags: z.array(MetadataTagDtoSchema).nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
    ageRatingRaw: z.string().nullable().exactOptional(),
    provider: ScrobbleProviderSchema.exactOptional(),
    startDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    averageScore: z.int32().exactOptional(),
    chapters: z.int32().exactOptional(),
    volumes: z.int32().exactOptional(),
    relations: z
      .array(z.lazy(() => SeriesRelationshipSchema))
      .nullable()
      .exactOptional(),
    characters: z.array(SeriesCharacterSchema).nullable().exactOptional(),
    ratings: z.array(RatingDtoSchema).nullable().exactOptional(),
    publisher: z.string().nullable().exactOptional(),
    chapterDtos: z.array(ExternalChapterDtoSchema).nullable().exactOptional(),
    editions: z.array(ExternalEditionDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ExternalSeriesDetailDto' })

export type ExternalSeriesDetailDto = z.infer<typeof ExternalSeriesDetailDtoSchema>

type SeriesRelationshipType = {
  aniListId?: number
  malId?: number | null
  mangabakaId?: number | null
  seriesName?: z.infer<typeof ALMediaTitleSchema>
  relation?: z.infer<typeof RelationKindSchema>
  provider?: z.infer<typeof ScrobbleProviderSchema>
  format?: z.infer<typeof PlusMediaFormatSchema>
  series?: z.infer<typeof ExternalSeriesDetailDtoSchema>
  metadataProvider?: z.infer<typeof MetadataProviderSchema>
}

export const SeriesRelationshipSchema: z.ZodType<SeriesRelationshipType> = z
  .strictObject({
    aniListId: z.int32().exactOptional(),
    malId: z.int32().nullable().exactOptional(),
    mangabakaId: z.int32().nullable().exactOptional(),
    seriesName: ALMediaTitleSchema.exactOptional(),
    relation: RelationKindSchema.exactOptional(),
    provider: ScrobbleProviderSchema.exactOptional(),
    format: PlusMediaFormatSchema.exactOptional(),
    series: z.lazy(() => ExternalSeriesDetailDtoSchema).exactOptional(),
    metadataProvider: MetadataProviderSchema.exactOptional(),
  })
  .meta({ ref: 'SeriesRelationship' })

export type SeriesRelationship = z.infer<typeof SeriesRelationshipSchema>

export const RecommendationSourceSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized' })
  .meta({ ref: 'RecommendationSource' })

export type RecommendationSource = z.infer<typeof RecommendationSourceSchema>

export const ExternalSeriesDtoSchema = z
  .strictObject({
    name: z.string().nullable(),
    coverUrl: z.string().nullable(),
    url: z.string().nullable(),
    summary: z.string().nullable().exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    mangaBakaId: z.int32().nullable().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    provider: ScrobbleProviderSchema.exactOptional(),
    metadataProvider: MetadataProviderSchema.exactOptional(),
    recommendationSource: RecommendationSourceSchema.exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
  })
  .meta({ ref: 'ExternalSeriesDto' })

export type ExternalSeriesDto = z.infer<typeof ExternalSeriesDtoSchema>

export const ExternalSeriesMatchDtoSchema = z
  .strictObject({
    series: ExternalSeriesDetailDtoSchema.exactOptional(),
    matchRating: z.float32().exactOptional(),
  })
  .meta({ ref: 'ExternalSeriesMatchDto' })

export type ExternalSeriesMatchDto = z.infer<typeof ExternalSeriesMatchDtoSchema>

export const ExternalSourceDtoSchema = z
  .strictObject({
    id: z.int32(),
    name: z.string().nullable(),
    host: z.string().nullable(),
    apiKey: z.string().nullable(),
  })
  .meta({ ref: 'ExternalSourceDto' })

export type ExternalSourceDto = z.infer<typeof ExternalSourceDtoSchema>

export const MetadataFieldTypeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Genre\n- `1` — Tag' })
  .meta({ ref: 'MetadataFieldType' })

export type MetadataFieldType = z.infer<typeof MetadataFieldTypeSchema>

export const MetadataFieldMappingDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    sourceType: MetadataFieldTypeSchema.exactOptional(),
    destinationType: MetadataFieldTypeSchema.exactOptional(),
    sourceValue: z.string().nullable().exactOptional(),
    destinationValue: z.string().nullable().exactOptional(),
    excludeFromSource: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MetadataFieldMappingDto' })

export type MetadataFieldMappingDto = z.infer<typeof MetadataFieldMappingDtoSchema>

export const FieldMappingsDtoSchema = z
  .strictObject({
    blacklist: z.array(z.string()).nullable().exactOptional(),
    whitelist: z.array(z.string()).nullable().exactOptional(),
    ageRatingMappings: z.record(z.string(), AgeRatingSchema).nullable().exactOptional(),
    fieldMappings: z.array(MetadataFieldMappingDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'FieldMappingsDto' })

export type FieldMappingsDto = z.infer<typeof FieldMappingsDtoSchema>

export const SeriesNameLanguageDtoSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    localizedName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SeriesNameLanguageDto' })

export type SeriesNameLanguageDto = z.infer<typeof SeriesNameLanguageDtoSchema>

export const MetadataSettingFieldSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(20),
    z.literal(21),
    z.literal(22),
    z.literal(23),
    z.literal(24),
    z.literal(25),
    z.literal(40),
  ])
  .meta({
    description:
      'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
  })
  .meta({ ref: 'MetadataSettingField' })

export type MetadataSettingField = z.infer<typeof MetadataSettingFieldSchema>

export const MetadataSettingsDtoSchema = z
  .strictObject({
    blacklist: z.array(z.string()).nullable().exactOptional(),
    whitelist: z.array(z.string()).nullable().exactOptional(),
    ageRatingMappings: z.record(z.string(), AgeRatingSchema).nullable().exactOptional(),
    fieldMappings: z.array(MetadataFieldMappingDtoSchema).nullable().exactOptional(),
    enabled: z.boolean().exactOptional(),
    enableExtendedMetadataProcessing: z.boolean().exactOptional(),
    enableSummary: z.boolean().exactOptional(),
    enablePublicationStatus: z.boolean().exactOptional(),
    enableAgeRating: z.boolean().exactOptional(),
    enableRelationships: z.boolean().exactOptional(),
    enablePeople: z.boolean().exactOptional(),
    enableStartDate: z.boolean().exactOptional(),
    enableLocalizedName: z.boolean().exactOptional(),
    enableName: z.boolean().exactOptional(),
    enableCoverImage: z.boolean().exactOptional(),
    enableChapterSummary: z.boolean().exactOptional(),
    enableChapterReleaseDate: z.boolean().exactOptional(),
    enableChapterTitle: z.boolean().exactOptional(),
    enableChapterPublisher: z.boolean().exactOptional(),
    enableChapterCoverImage: z.boolean().exactOptional(),
    enableVolumeCoverImage: z.boolean().exactOptional(),
    enableGenres: z.boolean().exactOptional(),
    enableTags: z.boolean().exactOptional(),
    firstLastPeopleNaming: z.boolean().exactOptional(),
    externalAgeRatingMappings: z.record(z.string(), AgeRatingSchema).nullable().exactOptional(),
    globalLanguageTitleSettings: SeriesNameLanguageDtoSchema.exactOptional(),
    libraryLanguageTitleOverrides: z
      .record(z.string(), SeriesNameLanguageDtoSchema)
      .nullable()
      .exactOptional(),
    overrides: z.array(MetadataSettingFieldSchema).nullable().exactOptional(),
    personRoles: z.array(PersonRoleSchema).nullable().exactOptional(),
    filterAboveWeight: TagWeightSchema.exactOptional(),
  })
  .meta({ ref: 'MetadataSettingsDto' })

export type MetadataSettingsDto = z.infer<typeof MetadataSettingsDtoSchema>

export const FieldMappingsImportResultDtoSchema = z
  .strictObject({
    success: z.boolean().exactOptional(),
    resultingMetadataSettings: MetadataSettingsDtoSchema.exactOptional(),
    ageRatingConflicts: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'FieldMappingsImportResultDto' })

export type FieldMappingsImportResultDto = z.infer<typeof FieldMappingsImportResultDtoSchema>

export const FileExtensionDtoSchema = z
  .strictObject({
    extension: z.string().nullable().exactOptional(),
    format: MangaFormatSchema.exactOptional(),
    totalSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalFiles: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'FileExtensionDto' })

export type FileExtensionDto = z.infer<typeof FileExtensionDtoSchema>

export const FileExtensionBreakdownDtoSchema = z
  .strictObject({
    totalFileSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    fileBreakdown: z.array(FileExtensionDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'FileExtensionBreakdownDto' })

export type FileExtensionBreakdownDto = z.infer<typeof FileExtensionBreakdownDtoSchema>

export const FileTypeGroupSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description: 'Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images',
  })
  .meta({ ref: 'FileTypeGroup' })

export type FileTypeGroup = z.infer<typeof FileTypeGroupSchema>

export const FolderWatchFallbackReasonSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Errors\n- `1` — MissedChange' })
  .meta({ ref: 'FolderWatchFallbackReason' })

export type FolderWatchFallbackReason = z.infer<typeof FolderWatchFallbackReasonSchema>

export const FolderWatchMethodSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
  })
  .meta({ ref: 'FolderWatchMethod' })

export type FolderWatchMethod = z.infer<typeof FolderWatchMethodSchema>

export const FolderWatchModeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
  })
  .meta({ ref: 'FolderWatchMode' })

export type FolderWatchMode = z.infer<typeof FolderWatchModeSchema>

export const FolderWatchStatusDtoSchema = z
  .strictObject({
    mode: FolderWatchModeSchema.exactOptional(),
    method: FolderWatchMethodSchema.exactOptional(),
    reason: FolderWatchFallbackReasonSchema.exactOptional(),
    folder: z.string().nullable().exactOptional(),
    successes: z.int32().exactOptional(),
    successesNeeded: z.int32().exactOptional(),
    needsLibraryScan: z.boolean().exactOptional(),
    enableFolderWatching: z.boolean().exactOptional(),
  })
  .meta({ ref: 'FolderWatchStatusDto' })

export type FolderWatchStatusDto = z.infer<typeof FolderWatchStatusDtoSchema>

export const FontDeleteResultDtoSchema = z
  .strictObject({ deleted: z.boolean().exactOptional(), inUse: z.boolean().exactOptional() })
  .meta({ ref: 'FontDeleteResultDto' })

export type FontDeleteResultDto = z.infer<typeof FontDeleteResultDtoSchema>

export const GenreTagDtoStatCountSchema = z
  .strictObject({
    value: GenreTagDtoSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'GenreTagDtoStatCount' })

export type GenreTagDtoStatCount = z.infer<typeof GenreTagDtoStatCountSchema>

export const GroupedSeriesDtoSchema = z
  .strictObject({
    seriesName: z.string().nullable().exactOptional(),
    localizedSeriesName: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    chapterId: z.int32().exactOptional(),
    volumeId: z.int32().exactOptional(),
    id: z.int32().exactOptional(),
    format: MangaFormatSchema.exactOptional(),
    count: z.int32().exactOptional(),
  })
  .meta({ ref: 'GroupedSeriesDto' })

export type GroupedSeriesDto = z.infer<typeof GroupedSeriesDtoSchema>

export const RgbaColorSchema = z
  .strictObject({
    r: z.int32().exactOptional(),
    g: z.int32().exactOptional(),
    b: z.int32().exactOptional(),
    a: z.float32().exactOptional(),
  })
  .meta({ ref: 'RgbaColor' })

export type RgbaColor = z.infer<typeof RgbaColorSchema>

export const HighlightSlotSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    slotNumber: z.int32().exactOptional(),
    color: RgbaColorSchema.exactOptional(),
  })
  .meta({ ref: 'HighlightSlot' })

export type HighlightSlot = z.infer<typeof HighlightSlotSchema>

export const HourEstimateRangeDtoSchema = z
  .strictObject({
    minHours: z.int32().exactOptional(),
    maxHours: z.int32().exactOptional(),
    avgHours: z.float32().exactOptional(),
    wordCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    pageCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'HourEstimateRangeDto' })

export type HourEstimateRangeDto = z.infer<typeof HourEstimateRangeDtoSchema>

export const IFilterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    combination: FilterCombinationSchema.exactOptional(),
    limitTo: z.int32().exactOptional(),
    entityType: FilterEntityTypeSchema.exactOptional(),
  })
  .meta({ ref: 'IFilterDto' })

export type IFilterDto = z.infer<typeof IFilterDtoSchema>

export const IdentityProviderSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)' })
  .meta({ ref: 'IdentityProvider' })

export type IdentityProvider = z.infer<typeof IdentityProviderSchema>

export const ImportModeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Replace\n- `1` — Merge' })
  .meta({ ref: 'ImportMode' })

export type ImportMode = z.infer<typeof ImportModeSchema>

export const ImportSettingsDtoSchema = z
  .strictObject({
    importMode: ImportModeSchema.exactOptional(),
    resolution: ConflictResolutionSchema.exactOptional(),
    whitelist: z.boolean().exactOptional(),
    blacklist: z.boolean().exactOptional(),
    ageRatings: z.boolean().exactOptional(),
    fieldMappings: z.boolean().exactOptional(),
    ageRatingConflictResolutions: z
      .record(z.string(), ConflictResolutionSchema)
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'ImportSettingsDto' })

export type ImportSettingsDto = z.infer<typeof ImportSettingsDtoSchema>

export const ImportFieldMappingsDtoSchema = z
  .strictObject({
    settings: ImportSettingsDtoSchema.exactOptional(),
    data: FieldMappingsDtoSchema.exactOptional(),
  })
  .meta({ ref: 'ImportFieldMappingsDto' })

export type ImportFieldMappingsDto = z.infer<typeof ImportFieldMappingsDtoSchema>

export const Int32StatCountSchema = z
  .strictObject({
    value: z.int32().exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Int32StatCount' })

export type Int32StatCount = z.infer<typeof Int32StatCountSchema>

export const InviteUserDtoSchema = z
  .strictObject({
    email: z.string().min(1),
    roles: z.array(z.string()).nullable().exactOptional(),
    libraries: z.array(z.int32()).nullable().exactOptional(),
    ageRestriction: AgeRestrictionDtoSchema.exactOptional(),
  })
  .meta({ ref: 'InviteUserDto' })

export type InviteUserDto = z.infer<typeof InviteUserDtoSchema>

export const InviteUserResponseSchema = z
  .strictObject({
    emailLink: z.string().nullable().exactOptional(),
    emailSent: z.boolean().exactOptional(),
    invalidEmail: z.boolean().exactOptional(),
  })
  .meta({ ref: 'InviteUserResponse' })

export type InviteUserResponse = z.infer<typeof InviteUserResponseSchema>

export const JobDtoSchema = z
  .strictObject({
    id: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    createdAtUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastExecutionUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    cron: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'JobDto' })

export type JobDto = z.infer<typeof JobDtoSchema>

export const JumpKeyDtoSchema = z
  .strictObject({
    size: z.int32().exactOptional(),
    key: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'JumpKeyDto' })

export type JumpKeyDto = z.infer<typeof JumpKeyDtoSchema>

export const KavitaLocaleSchema = z
  .strictObject({
    fileName: z.string().nullable().exactOptional(),
    renderName: z.string().nullable().exactOptional(),
    translationCompletion: z.float32().exactOptional(),
    isRtL: z.boolean().exactOptional(),
    hash: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'KavitaLocale' })

export type KavitaLocale = z.infer<typeof KavitaLocaleSchema>

export const KavitaPlusAuditCategorySchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
  })
  .meta({ ref: 'KavitaPlusAuditCategory' })

export type KavitaPlusAuditCategory = z.infer<typeof KavitaPlusAuditCategorySchema>

export const KavitaPlusEventTypeSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(10),
    z.literal(11),
    z.literal(13),
    z.literal(20),
    z.literal(21),
    z.literal(22),
    z.literal(30),
    z.literal(31),
    z.literal(40),
    z.literal(41),
    z.literal(50),
    z.literal(51),
    z.literal(52),
    z.literal(53),
    z.literal(54),
    z.literal(55),
    z.literal(56),
    z.literal(57),
    z.literal(60),
    z.literal(61),
    z.literal(62),
    z.literal(80),
    z.literal(81),
  ])
  .meta({
    description:
      'Members:\n- `0` — SeriesMatched\n- `1` — SeriesMatchFailed\n- `2` — SeriesBlacklisted\n- `3` — SeriesMatchFixed\n- `4` — SeriesDontMatchSet\n- `5` — SeriesMetadataProviderOverrideSet\n- `10` — MetadataFetched\n- `11` — MetadataUpdated\n- `13` — CoverUpdated\n- `20` — ChapterMetadataUpdated\n- `21` — ChapterCoverUpdated\n- `22` — VolumeCoverUpdated\n- `30` — PersonCoverUpdated\n- `31` — PersonAliasAdded\n- `40` — CollectionSynced\n- `41` — CollectionItemAdded\n- `50` — ScrobbleEventCreated\n- `51` — ScrobbleEventUpdated\n- `52` — ScrobbleEventSent\n- `53` — ScrobbleEventFailed\n- `54` — ScrobbleRateLimitHit\n- `55` — ScrobbleEventSkipped\n- `56` — ScrobbleHoldRemoved\n- `57` — ScrobbleHoldAdded\n- `60` — SyncStarted\n- `61` — SyncCompleted\n- `62` — SyncFailed\n- `80` — SystemTokenRefresh\n- `81` — SystemProviderInfoSync',
  })
  .meta({ ref: 'KavitaPlusEventType' })

export type KavitaPlusEventType = z.infer<typeof KavitaPlusEventTypeSchema>

export const MetadataFieldChangeKindSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(15),
  ])
  .meta({
    description:
      'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
  })
  .meta({ ref: 'MetadataFieldChangeKind' })

export type MetadataFieldChangeKind = z.infer<typeof MetadataFieldChangeKindSchema>

export const MetadataFieldChangeDtoSchema = z
  .strictObject({
    field: MetadataFieldChangeKindSchema.exactOptional(),
    from: z.any().exactOptional(),
    to: z.any().exactOptional(),
    note: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MetadataFieldChangeDto' })

export type MetadataFieldChangeDto = z.infer<typeof MetadataFieldChangeDtoSchema>

export const ScrobbleEventTypeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
  })
  .meta({ ref: 'ScrobbleEventType' })

export type ScrobbleEventType = z.infer<typeof ScrobbleEventTypeSchema>

export const ScrobbleReadStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
  })
  .meta({ ref: 'ScrobbleReadStatus' })

export type ScrobbleReadStatus = z.infer<typeof ScrobbleReadStatusSchema>

export const KavitaPlusScrobbleDetailsDtoSchema = z
  .strictObject({
    scrobbleEventType: ScrobbleEventTypeSchema.exactOptional(),
    chapterNumber: z.int32().nullable().exactOptional(),
    volumeNumber: z.float32().nullable().exactOptional(),
    percentRead: z.float32().nullable().exactOptional(),
    rating: z.float32().nullable().exactOptional(),
    reviewBody: z.string().nullable().exactOptional(),
    readStatus: ScrobbleReadStatusSchema.exactOptional(),
    provider: ScrobbleProviderSchema.exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
  })
  .meta({ ref: 'KavitaPlusScrobbleDetailsDto' })

export type KavitaPlusScrobbleDetailsDto = z.infer<typeof KavitaPlusScrobbleDetailsDtoSchema>

export const KavitaPlusAuditMatchDetailsDtoSchema = z
  .strictObject({
    matchedName: z.string().nullable().exactOptional(),
    before: AuditLogMatchExternalIdsParamsDtoSchema.exactOptional(),
    after: AuditLogMatchExternalIdsParamsDtoSchema.exactOptional(),
    reason: z.string().nullable().exactOptional(),
    dontMatch: z.boolean().nullable().exactOptional(),
    previousProvider: MetadataProviderSchema.exactOptional(),
    newProvider: MetadataProviderSchema.exactOptional(),
    isProviderOverride: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'KavitaPlusAuditMatchDetailsDto' })

export type KavitaPlusAuditMatchDetailsDto = z.infer<typeof KavitaPlusAuditMatchDetailsDtoSchema>

export const KavitaPlusAuditSyncDetailsDtoSchema = z
  .strictObject({
    collectionName: z.string().nullable().exactOptional(),
    stackId: z.string().nullable().exactOptional(),
    itemCount: z.int32().nullable().exactOptional(),
    missingCount: z.int32().nullable().exactOptional(),
    collectionUrl: z.string().nullable().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    userName: z.string().nullable().exactOptional(),
    hasMal: z.boolean().nullable().exactOptional(),
    hasAniList: z.boolean().nullable().exactOptional(),
    seriesMatched: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'KavitaPlusAuditSyncDetailsDto' })

export type KavitaPlusAuditSyncDetailsDto = z.infer<typeof KavitaPlusAuditSyncDetailsDtoSchema>

export const MetadataFetchTriggerSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
  })
  .meta({ ref: 'MetadataFetchTrigger' })

export type MetadataFetchTrigger = z.infer<typeof MetadataFetchTriggerSchema>

export const KavitaPlusAuditMetadataExtrasDtoSchema = z
  .strictObject({
    coverUrl: z.string().nullable().exactOptional(),
    issueNumber: z.string().nullable().exactOptional(),
    volumeNumber: z.string().nullable().exactOptional(),
    personName: z.string().nullable().exactOptional(),
    aliasAdded: z.string().nullable().exactOptional(),
    fetchTrigger: MetadataFetchTriggerSchema.exactOptional(),
  })
  .meta({ ref: 'KavitaPlusAuditMetadataExtrasDto' })

export type KavitaPlusAuditMetadataExtrasDto = z.infer<
  typeof KavitaPlusAuditMetadataExtrasDtoSchema
>

export const KavitaPlusUserInfoSchema = z
  .strictObject({ username: z.string().nullable() })
  .meta({ ref: 'KavitaPlusUserInfo' })

export type KavitaPlusUserInfo = z.infer<typeof KavitaPlusUserInfoSchema>

export const KavitaPlusAuditSystemDetailsDtoSchema = z
  .strictObject({
    provider: ScrobbleProviderSchema.exactOptional(),
    validUntilUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    userInfo: KavitaPlusUserInfoSchema.exactOptional(),
  })
  .meta({ ref: 'KavitaPlusAuditSystemDetailsDto' })

export type KavitaPlusAuditSystemDetailsDto = z.infer<typeof KavitaPlusAuditSystemDetailsDtoSchema>

export const KavitaPlusAuditEntryDtoSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    category: KavitaPlusAuditCategorySchema.exactOptional(),
    eventType: KavitaPlusEventTypeSchema.exactOptional(),
    status: AuditStatusSchema.exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    libraryId: z.int32().nullable().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    subjectType: AuditSubjectTypeSchema.exactOptional(),
    subjectId: z.int32().nullable().exactOptional(),
    userId: z.int32().nullable().exactOptional(),
    username: z.string().nullable().exactOptional(),
    diff: z.array(MetadataFieldChangeDtoSchema).nullable().exactOptional(),
    errorMessage: z.string().nullable().exactOptional(),
    scrobbleErrorId: z.int32().nullable().exactOptional(),
    scrobbleDetails: KavitaPlusScrobbleDetailsDtoSchema.exactOptional(),
    matchDetails: KavitaPlusAuditMatchDetailsDtoSchema.exactOptional(),
    syncDetails: KavitaPlusAuditSyncDetailsDtoSchema.exactOptional(),
    metadataExtras: KavitaPlusAuditMetadataExtrasDtoSchema.exactOptional(),
    systemDetails: KavitaPlusAuditSystemDetailsDtoSchema.exactOptional(),
    canRetry: z.boolean().exactOptional(),
  })
  .meta({ ref: 'KavitaPlusAuditEntryDto' })

export type KavitaPlusAuditEntryDto = z.infer<typeof KavitaPlusAuditEntryDtoSchema>

export const KavitaPlusAuditFilterDtoSchema = z
  .strictObject({
    category: KavitaPlusAuditCategorySchema.exactOptional(),
    status: AuditStatusSchema.exactOptional(),
    subjectType: AuditSubjectTypeSchema.exactOptional(),
    provider: ScrobbleProviderSchema.exactOptional(),
    userId: z.int32().nullable().exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    fromUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    toUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    search: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'KavitaPlusAuditFilterDto' })

export type KavitaPlusAuditFilterDto = z.infer<typeof KavitaPlusAuditFilterDtoSchema>

export const KavitaPlusAuditSeriesInfoDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    isMatched: z.boolean().exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().nullable().exactOptional(),
    cbrId: z.int32().nullable().exactOptional(),
    isStandAlone: z.boolean().exactOptional(),
    metadataProvider: MetadataProviderSchema.exactOptional(),
    nextRefreshUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastRefreshedUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    recentEvents: z.array(KavitaPlusAuditEntryDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'KavitaPlusAuditSeriesInfoDto' })

export type KavitaPlusAuditSeriesInfoDto = z.infer<typeof KavitaPlusAuditSeriesInfoDtoSchema>

export const KavitaPlusAuditStatsDtoSchema = z
  .strictObject({
    events24H: z.int32().exactOptional(),
    failures24H: z.int32().exactOptional(),
    unresolvedMatchFailures: z.int32().exactOptional(),
    matchedSeriesCount: z.int32().exactOptional(),
    totalEligibleSeriesCount: z.int32().exactOptional(),
    staleMatchesCount: z.int32().exactOptional(),
    blacklistedSeriesCount: z.int32().exactOptional(),
    scrobbleQueueCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'KavitaPlusAuditStatsDto' })

export type KavitaPlusAuditStatsDto = z.infer<typeof KavitaPlusAuditStatsDtoSchema>

export const KavitaPlusBillingIntervalSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year' })
  .meta({ ref: 'KavitaPlusBillingInterval' })

export type KavitaPlusBillingInterval = z.infer<typeof KavitaPlusBillingIntervalSchema>

export const KavitaPlusLicenseUsageDtoSchema = z
  .strictObject({
    generatedAtUtc: z.iso.datetime({ offset: true }).exactOptional(),
    stats: z.array(ApiUsageDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'KavitaPlusLicenseUsageDto' })

export type KavitaPlusLicenseUsageDto = z.infer<typeof KavitaPlusLicenseUsageDtoSchema>

export const KavitaPlusMyAuditStatsDtoSchema = z
  .strictObject({
    events24H: z.int32().exactOptional(),
    failures24H: z.int32().exactOptional(),
    scrobbleQueueCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'KavitaPlusMyAuditStatsDto' })

export type KavitaPlusMyAuditStatsDto = z.infer<typeof KavitaPlusMyAuditStatsDtoSchema>

export const KavitaPlusProductInfoDtoSchema = z
  .strictObject({
    productName: z.string().nullable().exactOptional(),
    priceAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    priceCurrency: z.string().nullable().exactOptional(),
    billingInterval: KavitaPlusBillingIntervalSchema.exactOptional(),
  })
  .meta({ ref: 'KavitaPlusProductInfoDto' })

export type KavitaPlusProductInfoDto = z.infer<typeof KavitaPlusProductInfoDtoSchema>

export const KavitaPlusProviderHealthIncidentTypeSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `1` — Degraded\n- `2` — Down' })
  .meta({ ref: 'KavitaPlusProviderHealthIncidentType' })

export type KavitaPlusProviderHealthIncidentType = z.infer<
  typeof KavitaPlusProviderHealthIncidentTypeSchema
>

export const KavitaPlusProviderHealthStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description: 'Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down',
  })
  .meta({ ref: 'KavitaPlusProviderHealthStatus' })

export type KavitaPlusProviderHealthStatus = z.infer<typeof KavitaPlusProviderHealthStatusSchema>

export const KavitaPlusProviderIncidentDtoSchema = z
  .strictObject({
    startedAtUtc: z.iso.datetime({ offset: true }).exactOptional(),
    endedAtUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    type: KavitaPlusProviderHealthIncidentTypeSchema.exactOptional(),
  })
  .meta({ ref: 'KavitaPlusProviderIncidentDto' })

export type KavitaPlusProviderIncidentDto = z.infer<typeof KavitaPlusProviderIncidentDtoSchema>

export const KavitaPlusProviderHealthSnapshotDtoSchema = z
  .strictObject({
    provider: ScrobbleProviderSchema.exactOptional(),
    avgLatencyMs: z.number().exactOptional(),
    status: KavitaPlusProviderHealthStatusSchema.exactOptional(),
    lastIncident: KavitaPlusProviderIncidentDtoSchema.exactOptional(),
  })
  .meta({ ref: 'KavitaPlusProviderHealthSnapshotDto' })

export type KavitaPlusProviderHealthSnapshotDto = z.infer<
  typeof KavitaPlusProviderHealthSnapshotDtoSchema
>

export const KavitaPlusRegistrationErrorCodeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
  })
  .meta({ ref: 'KavitaPlusRegistrationErrorCode' })

export type KavitaPlusRegistrationErrorCode = z.infer<typeof KavitaPlusRegistrationErrorCodeSchema>

export const KavitaPlusRegisterResultDtoSchema = z
  .strictObject({
    success: z.boolean().exactOptional(),
    isSubscriptionActive: z.boolean().exactOptional(),
    errorCode: KavitaPlusRegistrationErrorCodeSchema.exactOptional(),
  })
  .meta({ ref: 'KavitaPlusRegisterResultDto' })

export type KavitaPlusRegisterResultDto = z.infer<typeof KavitaPlusRegisterResultDtoSchema>

export const KavitaPlusSubscriptionStateSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
  })
  .meta({ ref: 'KavitaPlusSubscriptionState' })

export type KavitaPlusSubscriptionState = z.infer<typeof KavitaPlusSubscriptionStateSchema>

export const KepubifyCheckStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported' })
  .meta({ ref: 'KepubifyCheckStatus' })

export type KepubifyCheckStatus = z.infer<typeof KepubifyCheckStatusSchema>

export const KepubifyOffReasonSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
  })
  .meta({ ref: 'KepubifyOffReason' })

export type KepubifyOffReason = z.infer<typeof KepubifyOffReasonSchema>

export const KepubifySourceSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Shipped\n- `1` — Custom' })
  .meta({ ref: 'KepubifySource' })

export type KepubifySource = z.infer<typeof KepubifySourceSchema>

export const KepubifyStatusDtoSchema = z
  .strictObject({
    status: KepubifyCheckStatusSchema.exactOptional(),
    source: KepubifySourceSchema.exactOptional(),
    path: z.string().nullable().exactOptional(),
    reason: KepubifyOffReasonSchema.exactOptional(),
  })
  .meta({ ref: 'KepubifyStatusDto' })

export type KepubifyStatusDto = z.infer<typeof KepubifyStatusDtoSchema>

export const KeyBindSchema = z
  .strictObject({
    key: z.string().nullable(),
    control: z.boolean().exactOptional(),
    shift: z.boolean().exactOptional(),
    meta: z.boolean().exactOptional(),
    alt: z.boolean().exactOptional(),
    controllerSequence: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'KeyBind' })

export type KeyBind = z.infer<typeof KeyBindSchema>

export const KoboSyncPointDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    deviceId: z.string().nullable().exactOptional(),
    removedChapterCount: z.int32().exactOptional(),
    lastSync: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'KoboSyncPointDto' })

export type KoboSyncPointDto = z.infer<typeof KoboSyncPointDtoSchema>

export const KoreaderBookDtoSchema = z
  .strictObject({
    document: z.string().nullable().exactOptional(),
    device_id: z.string().nullable().exactOptional(),
    device: z.string().nullable().exactOptional(),
    percentage: z.float32().exactOptional(),
    progress: z.string().nullable().exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'KoreaderBookDto' })

export type KoreaderBookDto = z.infer<typeof KoreaderBookDtoSchema>

export const KoreaderProgressUpdateDtoSchema = z
  .strictObject({
    document: z.string().nullable().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'KoreaderProgressUpdateDto' })

export type KoreaderProgressUpdateDto = z.infer<typeof KoreaderProgressUpdateDtoSchema>

export const LanguageDtoSchema = z
  .strictObject({ isoCode: z.string().nullable(), title: z.string().nullable() })
  .meta({ ref: 'LanguageDto' })

export type LanguageDto = z.infer<typeof LanguageDtoSchema>

export const LayoutModeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)',
  })
  .meta({ ref: 'LayoutMode' })

export type LayoutMode = z.infer<typeof LayoutModeSchema>

export const LibraryDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    type: LibraryTypeSchema.exactOptional(),
    lastScanned: z.iso.datetime({ offset: true }).exactOptional(),
    folderWatchMode: FolderWatchModeSchema.exactOptional(),
    includeInDashboard: z.boolean().exactOptional(),
    includeInRecommended: z.boolean().exactOptional(),
    manageCollections: z.boolean().exactOptional(),
    manageReadingLists: z.boolean().exactOptional(),
    includeInSearch: z.boolean().exactOptional(),
    allowScrobbling: z.boolean().exactOptional(),
    folders: z.array(z.string()).nullable().exactOptional(),
    collapseSeriesRelationships: z.boolean().exactOptional(),
    libraryFileTypes: z.array(FileTypeGroupSchema).nullable().exactOptional(),
    excludePatterns: z.array(z.string()).nullable().exactOptional(),
    allowMetadataMatching: z.boolean().exactOptional(),
    enableMetadata: z.boolean().exactOptional(),
    removePrefixForSortName: z.boolean().exactOptional(),
    inheritWebLinksFromFirstChapter: z.boolean().exactOptional(),
    defaultLanguage: z.string().nullable().exactOptional(),
    metadataProvider: MetadataProviderSchema.exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
  })
  .meta({ ref: 'LibraryDto' })

export type LibraryDto = z.infer<typeof LibraryDtoSchema>

export const LibraryDtoStatCountSchema = z
  .strictObject({
    value: LibraryDtoSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'LibraryDtoStatCount' })

export type LibraryDtoStatCount = z.infer<typeof LibraryDtoStatCountSchema>

export const LicenseInfoDtoSchema = z
  .strictObject({
    state: KavitaPlusSubscriptionStateSchema.exactOptional(),
    isActive: z.boolean().exactOptional(),
    isCancelled: z.boolean().exactOptional(),
    expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
    nextChargeDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    subscribedSince: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    productName: z.string().nullable().exactOptional(),
    priceAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    priceCurrency: z.string().nullable().exactOptional(),
    billingInterval: KavitaPlusBillingIntervalSchema.exactOptional(),
    hasActiveDiscount: z.boolean().exactOptional(),
    isValidVersion: z.boolean().exactOptional(),
    registeredEmail: z.string().nullable().exactOptional(),
    totalMonthsSubbed: z.int32().exactOptional(),
    hasLicense: z.boolean().exactOptional(),
    installId: z.string().nullable().exactOptional(),
    pastDue: z.boolean().exactOptional(),
    discordId: z.string().nullable().exactOptional(),
    discordUsername: z.string().nullable().exactOptional(),
    hasDiscordSet: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'LicenseInfoDto' })

export type LicenseInfoDto = z.infer<typeof LicenseInfoDtoSchema>

export const LoginDtoSchema = z
  .strictObject({
    username: z.string().nullable().exactOptional(),
    password: z.string().nullable().exactOptional(),
    apiKey: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LoginDto' })

export type LoginDto = z.infer<typeof LoginDtoSchema>

export const MalStackDtoSchema = z
  .strictObject({
    title: z.string().nullable(),
    stackId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    url: z.string().nullable(),
    author: z.string().nullable(),
    seriesCount: z.int32(),
    restackCount: z.int32(),
    existingId: z.int32().exactOptional(),
  })
  .meta({ ref: 'MalStackDto' })

export type MalStackDto = z.infer<typeof MalStackDtoSchema>

export const MatchStateOptionSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
  })
  .meta({ ref: 'MatchStateOption' })

export type MatchStateOption = z.infer<typeof MatchStateOptionSchema>

export const ManageMatchFilterDtoSchema = z
  .strictObject({
    matchStateOption: MatchStateOptionSchema.exactOptional(),
    libraryType: z.int32().exactOptional(),
    searchTerm: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ManageMatchFilterDto' })

export type ManageMatchFilterDto = z.infer<typeof ManageMatchFilterDtoSchema>

export const ManageMatchSeriesDtoSchema = z
  .strictObject({
    series: SeriesDtoSchema.exactOptional(),
    isMatched: z.boolean().exactOptional(),
    validUntilUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ManageMatchSeriesDto' })

export type ManageMatchSeriesDto = z.infer<typeof ManageMatchSeriesDtoSchema>

export const MangaFormatStatCountSchema = z
  .strictObject({
    value: MangaFormatSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'MangaFormatStatCount' })

export type MangaFormatStatCount = z.infer<typeof MangaFormatStatCountSchema>

export const MarkChapterReadDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    chapterId: z.int32().exactOptional(),
    generateReadingSession: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MarkChapterReadDto' })

export type MarkChapterReadDto = z.infer<typeof MarkChapterReadDtoSchema>

export const MarkMultipleSeriesAsReadDtoSchema = z
  .strictObject({
    seriesIds: z.array(z.int32()).nullable().exactOptional(),
    generateReadingSession: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MarkMultipleSeriesAsReadDto' })

export type MarkMultipleSeriesAsReadDto = z.infer<typeof MarkMultipleSeriesAsReadDtoSchema>

export const MarkReadDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    generateReadingSession: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MarkReadDto' })

export type MarkReadDto = z.infer<typeof MarkReadDtoSchema>

export const MarkVolumeReadDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    volumeId: z.int32().exactOptional(),
    generateReadingSession: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MarkVolumeReadDto' })

export type MarkVolumeReadDto = z.infer<typeof MarkVolumeReadDtoSchema>

export const MarkVolumesReadDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    volumeIds: z.array(z.int32()).nullable().exactOptional(),
    chapterIds: z.array(z.int32()).nullable().exactOptional(),
    generateReadingSession: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MarkVolumesReadDto' })

export type MarkVolumesReadDto = z.infer<typeof MarkVolumesReadDtoSchema>

export const MatchSeriesDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    query: z.string().nullable().exactOptional(),
    isStandAlone: z.boolean().exactOptional(),
    provider: MetadataProviderSchema.exactOptional(),
  })
  .meta({ ref: 'MatchSeriesDto' })

export type MatchSeriesDto = z.infer<typeof MatchSeriesDtoSchema>

export const MatchSeriesInfoDtoSchema = z
  .strictObject({
    hasMatch: z.boolean().exactOptional(),
    isLegacy: z.boolean().exactOptional(),
    plusMediaFormat: PlusMediaFormatSchema.exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    metadataProvider: MetadataProviderSchema.exactOptional(),
    seriesFormat: MangaFormatSchema.exactOptional(),
    mangaBakaId: z.int32().nullable().exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    cbrId: z.int32().nullable().exactOptional(),
    mangaBakaEditionId: z.string().nullable().exactOptional(),
    isStandalone: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MatchSeriesInfoDto' })

export type MatchSeriesInfoDto = z.infer<typeof MatchSeriesInfoDtoSchema>

export const MatchSeriesResultDtoSchema = z
  .strictObject({
    provider: MetadataProviderSchema.exactOptional(),
    matches: z.array(ExternalSeriesMatchDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'MatchSeriesResultDto' })

export type MatchSeriesResultDto = z.infer<typeof MatchSeriesResultDtoSchema>

export const MatchedExternalSeriesCountDtoSchema = z
  .strictObject({
    totalCount: z.int32().exactOptional(),
    dontMatchCount: z.int32().exactOptional(),
    notMatchedCount: z.int32().exactOptional(),
    erroredCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'MatchedExternalSeriesCountDto' })

export type MatchedExternalSeriesCountDto = z.infer<typeof MatchedExternalSeriesCountDtoSchema>

export const MediaErrorProducerSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
  })
  .meta({ ref: 'MediaErrorProducer' })

export type MediaErrorProducer = z.infer<typeof MediaErrorProducerSchema>

export const MediaErrorDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    extension: z.string().nullable(),
    filePath: z.string().nullable(),
    details: z.string().nullable().exactOptional(),
    producer: MediaErrorProducerSchema.exactOptional(),
    reason: MediaErrorReasonSchema.exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    libraryId: z.int32().nullable().exactOptional(),
    libraryName: z.string().nullable().exactOptional(),
    isDismissed: z.boolean().exactOptional(),
    lastSeenUtc: z.iso.datetime({ offset: true }).exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'MediaErrorDto' })

export type MediaErrorDto = z.infer<typeof MediaErrorDtoSchema>

export const MemberDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    username: z.string().nullable().exactOptional(),
    email: z.string().nullable().exactOptional(),
    isPending: z.boolean().exactOptional(),
    ageRestriction: AgeRestrictionDtoSchema.exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastActive: z.iso.datetime({ offset: true }).exactOptional(),
    lastActiveUtc: z.iso.datetime({ offset: true }).exactOptional(),
    libraries: z.array(LibraryDtoSchema).nullable().exactOptional(),
    roles: z.array(z.string()).nullable().exactOptional(),
    identityProvider: IdentityProviderSchema.exactOptional(),
  })
  .meta({ ref: 'MemberDto' })

export type MemberDto = z.infer<typeof MemberDtoSchema>

export const MemberInfoDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    username: z.string().nullable().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'MemberInfoDto' })

export type MemberInfoDto = z.infer<typeof MemberInfoDtoSchema>

export const MostReadAuthorsDtoSchema = z
  .strictObject({
    authorId: z.int32().exactOptional(),
    authorName: z.string().nullable().exactOptional(),
    totalChaptersRead: z.int32().exactOptional(),
    chapters: z.array(AuthorChapterDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'MostReadAuthorsDto' })

export type MostReadAuthorsDto = z.infer<typeof MostReadAuthorsDtoSchema>

export const NextExpectedChapterDtoSchema = z
  .strictObject({
    chapterNumber: z.float32().exactOptional(),
    volumeNumber: z.float32().exactOptional(),
    expectedDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NextExpectedChapterDto' })

export type NextExpectedChapterDto = z.infer<typeof NextExpectedChapterDtoSchema>

export const OAuthUpstreamSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
  })
  .meta({ ref: 'OAuthUpstream' })

export type OAuthUpstream = z.infer<typeof OAuthUpstreamSchema>

export const OidcConfigDtoSchema = z
  .strictObject({
    autoLogin: z.boolean().exactOptional(),
    disablePasswordAuthentication: z.boolean().exactOptional(),
    providerName: z.string().nullable().exactOptional(),
    authority: z.string().nullable().exactOptional(),
    clientId: z.string().nullable().exactOptional(),
    secret: z.string().nullable().exactOptional(),
    provisionAccounts: z.boolean().exactOptional(),
    requireVerifiedEmail: z.boolean().exactOptional(),
    syncUserSettings: z.boolean().exactOptional(),
    rolesPrefix: z.string().nullable().exactOptional(),
    rolesClaim: z.string().nullable().exactOptional(),
    customScopes: z.array(z.string()).nullable().exactOptional(),
    defaultRoles: z.array(z.string()).nullable().exactOptional(),
    defaultLibraries: z.array(z.int32()).nullable().exactOptional(),
    defaultAgeRestriction: AgeRatingSchema.exactOptional(),
    defaultIncludeUnknowns: z.boolean().exactOptional(),
    enabled: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'OidcConfigDto' })

export type OidcConfigDto = z.infer<typeof OidcConfigDtoSchema>

export const OidcPublicConfigDtoSchema = z
  .strictObject({
    autoLogin: z.boolean().exactOptional(),
    disablePasswordAuthentication: z.boolean().exactOptional(),
    providerName: z.string().nullable().exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ ref: 'OidcPublicConfigDto' })

export type OidcPublicConfigDto = z.infer<typeof OidcPublicConfigDtoSchema>

export const PageLayoutModeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Cards\n- `1` — List' })
  .meta({ ref: 'PageLayoutMode' })

export type PageLayoutMode = z.infer<typeof PageLayoutModeSchema>

export const PageSplitOptionSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
  })
  .meta({ ref: 'PageSplitOption' })

export type PageSplitOption = z.infer<typeof PageSplitOptionSchema>

export const ParseBulkRequestDtoSchema = z
  .strictObject({
    names: z.array(z.string()).nullable().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
  })
  .meta({ ref: 'ParseBulkRequestDto' })

export type ParseBulkRequestDto = z.infer<typeof ParseBulkRequestDtoSchema>

export const ParseResultDtoSchema = z
  .strictObject({
    seriesName: z.string().nullable().exactOptional(),
    seriesYear: z.string().nullable().exactOptional(),
    minChapterNumber: z.float32().exactOptional(),
    maxChapterNumber: z.float32().exactOptional(),
    minVolumeNumber: z.float32().exactOptional(),
    maxVolumeNumber: z.float32().exactOptional(),
  })
  .meta({ ref: 'ParseResultDto' })

export type ParseResultDto = z.infer<typeof ParseResultDtoSchema>

export const ParseBulkResponseDtoSchema = z
  .strictObject({
    results: z.record(z.string(), ParseResultDtoSchema).nullable().exactOptional(),
    errors: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
    errorCounts: z.int32().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ParseBulkResponseDto' })

export type ParseBulkResponseDto = z.infer<typeof ParseBulkResponseDtoSchema>

export const PdfRenderResolutionSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra' })
  .meta({ ref: 'PdfRenderResolution' })

export type PdfRenderResolution = z.infer<typeof PdfRenderResolutionSchema>

export const PdfScrollModeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(3)])
  .meta({ description: 'Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page' })
  .meta({ ref: 'PdfScrollMode' })

export type PdfScrollMode = z.infer<typeof PdfScrollModeSchema>

export const PdfSpreadModeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even' })
  .meta({ ref: 'PdfSpreadMode' })

export type PdfSpreadMode = z.infer<typeof PdfSpreadModeSchema>

export const PdfThemeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Dark\n- `1` — Light' })
  .meta({ ref: 'PdfTheme' })

export type PdfTheme = z.infer<typeof PdfThemeSchema>

export const PersonAliasCheckDtoSchema = z
  .strictObject({ personId: z.int32(), name: z.string().min(1), alias: z.string().min(1) })
  .meta({ ref: 'PersonAliasCheckDto' })

export type PersonAliasCheckDto = z.infer<typeof PersonAliasCheckDtoSchema>

export const PersonDtoStatCountSchema = z
  .strictObject({
    value: PersonDtoSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'PersonDtoStatCount' })

export type PersonDtoStatCount = z.infer<typeof PersonDtoStatCountSchema>

export const PersonFilterFieldSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
  })
  .meta({ ref: 'PersonFilterField' })

export type PersonFilterField = z.infer<typeof PersonFilterFieldSchema>

export const PersonFilterStatementDtoSchema = z
  .strictObject({
    comparison: FilterComparisonSchema.exactOptional(),
    field: PersonFilterFieldSchema.exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PersonFilterStatementDto' })

export type PersonFilterStatementDto = z.infer<typeof PersonFilterStatementDtoSchema>

export const PersonSortFieldSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ description: 'Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount' })
  .meta({ ref: 'PersonSortField' })

export type PersonSortField = z.infer<typeof PersonSortFieldSchema>

export const PersonSortOptionDtoSchema = z
  .strictObject({
    sortField: PersonSortFieldSchema.exactOptional(),
    isAscending: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PersonSortOptionDto' })

export type PersonSortOptionDto = z.infer<typeof PersonSortOptionDtoSchema>

export const PersonFilterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    statements: z.array(PersonFilterStatementDtoSchema).nullable().exactOptional(),
    combination: FilterCombinationSchema.exactOptional(),
    sortOptions: PersonSortOptionDtoSchema.exactOptional(),
    entityType: FilterEntityTypeSchema.exactOptional(),
    limitTo: z.int32().exactOptional(),
  })
  .meta({ ref: 'PersonFilterDto' })

export type PersonFilterDto = z.infer<typeof PersonFilterDtoSchema>

export const PersonMergeDtoSchema = z
  .strictObject({ destId: z.int32(), srcId: z.int32() })
  .meta({ ref: 'PersonMergeDto' })

export type PersonMergeDto = z.infer<typeof PersonMergeDtoSchema>

export const PersonalToCDtoSchema = z
  .strictObject({
    id: z.int32(),
    chapterId: z.int32(),
    pageNumber: z.int32(),
    title: z.string().nullable(),
    bookScrollId: z.string().nullable().exactOptional(),
    selectedText: z.string().nullable().exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PersonalToCDto' })

export type PersonalToCDto = z.infer<typeof PersonalToCDtoSchema>

export const ProfileStatBarDtoSchema = z
  .strictObject({
    booksRead: z.int32().exactOptional(),
    comicsRead: z.int32().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    wordsRead: z.int32().exactOptional(),
    authorsRead: z.int32().exactOptional(),
    reviews: z.int32().exactOptional(),
    ratings: z.int32().exactOptional(),
  })
  .meta({ ref: 'ProfileStatBarDto' })

export type ProfileStatBarDto = z.infer<typeof ProfileStatBarDtoSchema>

export const ProgressDtoSchema = z
  .strictObject({
    volumeId: z.int32(),
    chapterId: z.int32(),
    pageNum: z.int32(),
    seriesId: z.int32(),
    libraryId: z.int32(),
    bookScrollId: z.string().nullable().exactOptional(),
    koboSpan: z.string().nullable().exactOptional(),
    lastModifiedUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ProgressDto' })

export type ProgressDto = z.infer<typeof ProgressDtoSchema>

export const PromoteCollectionsDtoSchema = z
  .strictObject({
    collectionIds: z.array(z.int32()).nullable().exactOptional(),
    promoted: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PromoteCollectionsDto' })

export type PromoteCollectionsDto = z.infer<typeof PromoteCollectionsDtoSchema>

export const PromoteReadingListsDtoSchema = z
  .strictObject({
    readingListIds: z.array(z.int32()).nullable().exactOptional(),
    promoted: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PromoteReadingListsDto' })

export type PromoteReadingListsDto = z.infer<typeof PromoteReadingListsDtoSchema>

export const PublicationStatusStatCountSchema = z
  .strictObject({
    value: PublicationStatusSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'PublicationStatusStatCount' })

export type PublicationStatusStatCount = z.infer<typeof PublicationStatusStatCountSchema>

export const QueryContextSchema = z
  .union([z.literal(1), z.literal(2), z.literal(4)])
  .meta({ description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard' })
  .meta({ ref: 'QueryContext' })

export type QueryContext = z.infer<typeof QueryContextSchema>

export const ReadStatusTransitionRuleSchema = z
  .strictObject({
    enabled: z.boolean().exactOptional(),
    days: z.int32().exactOptional(),
    transitionStatus: ScrobbleReadStatusSchema.exactOptional(),
    excludedPublicationStatus: z.array(PublicationStatusSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ReadStatusTransitionRule' })

export type ReadStatusTransitionRule = z.infer<typeof ReadStatusTransitionRuleSchema>

export const ReadTimeByHourDtoSchema = z
  .strictObject({
    dataSince: z.iso.datetime({ offset: true }).exactOptional(),
    stats: z.array(Int32StatCountSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ReadTimeByHourDto' })

export type ReadTimeByHourDto = z.infer<typeof ReadTimeByHourDtoSchema>

export const ReaderModeSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({
    description:
      'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
  })
  .meta({ ref: 'ReaderMode' })

export type ReaderMode = z.infer<typeof ReaderModeSchema>

export const ReadingActivityDataDtoSchema = z
  .strictObject({
    chapterId: z.int32().exactOptional(),
    volumeId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    startPage: z.int32().exactOptional(),
    endPage: z.int32().exactOptional(),
    startTimeUtc: z.iso.datetime({ offset: true }).exactOptional(),
    endTimeUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    wordsRead: z.int32().exactOptional(),
    totalPages: z.int32().exactOptional(),
    totalWords: z.int32().exactOptional(),
    libraryName: z.string().nullable().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    chapterTitle: z.string().nullable().exactOptional(),
    clientInfo: ClientInfoDtoSchema.exactOptional(),
  })
  .meta({ ref: 'ReadingActivityDataDto' })

export type ReadingActivityDataDto = z.infer<typeof ReadingActivityDataDtoSchema>

export const ReadingActivityGraphEntryDtoSchema = z
  .strictObject({
    date: z.iso.datetime({ offset: true }).exactOptional(),
    totalTimeReadingSeconds: z.int32().exactOptional(),
    totalPages: z.int32().exactOptional(),
    totalWords: z.int32().exactOptional(),
    totalChaptersFullyRead: z.int32().exactOptional(),
  })
  .meta({ ref: 'ReadingActivityGraphEntryDto' })

export type ReadingActivityGraphEntryDto = z.infer<typeof ReadingActivityGraphEntryDtoSchema>

export const ReadingDirectionSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — LeftToRight\n- `1` — RightToLeft' })
  .meta({ ref: 'ReadingDirection' })

export type ReadingDirection = z.infer<typeof ReadingDirectionSchema>

export const ReadingHistoryChapterItemDtoSchema = z
  .strictObject({
    chapterId: z.int32().exactOptional(),
    label: z.string().nullable().exactOptional(),
    startTimeUtc: z.iso.datetime({ offset: true }).exactOptional(),
    endTimeUtc: z.iso.datetime({ offset: true }).exactOptional(),
    pagesRead: z.int32().exactOptional(),
    wordsRead: z.int32().exactOptional(),
    durationSeconds: z.int32().exactOptional(),
    startPage: z.int32().exactOptional(),
    endPage: z.int32().exactOptional(),
    totalPages: z.int32().exactOptional(),
    completed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ReadingHistoryChapterItemDto' })

export type ReadingHistoryChapterItemDto = z.infer<typeof ReadingHistoryChapterItemDtoSchema>

export const ReadingHistoryItemDtoSchema = z
  .strictObject({
    sessionDataIds: z.array(z.int32()).nullable().exactOptional(),
    sessionId: z.int32().exactOptional(),
    isGeneratedSession: z.boolean().exactOptional(),
    startTimeUtc: z.iso.datetime({ offset: true }).exactOptional(),
    endTimeUtc: z.iso.datetime({ offset: true }).exactOptional(),
    localDate: z.iso.datetime({ offset: true }).exactOptional(),
    seriesId: z.int32().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    seriesFormat: MangaFormatSchema.exactOptional(),
    chapters: z.array(ReadingHistoryChapterItemDtoSchema).nullable().exactOptional(),
    libraryId: z.int32().exactOptional(),
    libraryName: z.string().nullable().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    wordsRead: z.int32().exactOptional(),
    durationSeconds: z.int32().exactOptional(),
    totalPages: z.int32().exactOptional(),
  })
  .meta({ ref: 'ReadingHistoryItemDto' })

export type ReadingHistoryItemDto = z.infer<typeof ReadingHistoryItemDtoSchema>

export const ReadingListTagDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable(),
    normalizedTitle: z.string().nullable(),
  })
  .meta({ ref: 'ReadingListTagDto' })

export type ReadingListTagDto = z.infer<typeof ReadingListTagDtoSchema>

export const ReadingListDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    promoted: z.boolean().exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    itemCount: z.int32().exactOptional(),
    startingYear: z.int32().exactOptional(),
    startingMonth: z.int32().exactOptional(),
    endingYear: z.int32().exactOptional(),
    endingMonth: z.int32().exactOptional(),
    ageRating: AgeRatingSchema,
    ownerUserName: z.string().nullable().exactOptional(),
    sourcePath: z.string().nullable().exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
    shaHash: z.string().nullable().exactOptional(),
    provider: ReadingListProviderSchema.exactOptional(),
    lastSyncCheckUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastSyncedUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    totalItemsAtImport: z.int32().exactOptional(),
    tags: z.array(ReadingListTagDtoSchema).nullable().exactOptional(),
    canSync: z.boolean().exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ReadingListDto' })

export type ReadingListDto = z.infer<typeof ReadingListDtoSchema>

export const ReadingListFilterFieldSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
  ])
  .meta({
    description:
      'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
  })
  .meta({ ref: 'ReadingListFilterField' })

export type ReadingListFilterField = z.infer<typeof ReadingListFilterFieldSchema>

export const ReadingListFilterStatementDtoSchema = z
  .strictObject({
    comparison: FilterComparisonSchema.exactOptional(),
    field: ReadingListFilterFieldSchema.exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ReadingListFilterStatementDto' })

export type ReadingListFilterStatementDto = z.infer<typeof ReadingListFilterStatementDtoSchema>

export const ReadingListSortFieldSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description:
      'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
  })
  .meta({ ref: 'ReadingListSortField' })

export type ReadingListSortField = z.infer<typeof ReadingListSortFieldSchema>

export const ReadingListSortOptionDtoSchema = z
  .strictObject({
    sortField: ReadingListSortFieldSchema.exactOptional(),
    isAscending: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ReadingListSortOptionDto' })

export type ReadingListSortOptionDto = z.infer<typeof ReadingListSortOptionDtoSchema>

export const ReadingListFilterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    statements: z.array(ReadingListFilterStatementDtoSchema).nullable().exactOptional(),
    combination: FilterCombinationSchema.exactOptional(),
    sortOptions: ReadingListSortOptionDtoSchema.exactOptional(),
    entityType: FilterEntityTypeSchema.exactOptional(),
    limitTo: z.int32().exactOptional(),
  })
  .meta({ ref: 'ReadingListFilterDto' })

export type ReadingListFilterDto = z.infer<typeof ReadingListFilterDtoSchema>

export const ReadingListInfoDtoSchema = z
  .strictObject({
    pages: z.int32().exactOptional(),
    wordCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    isAllEpub: z.boolean().exactOptional(),
    minHoursToRead: z.int32().exactOptional(),
    maxHoursToRead: z.int32().exactOptional(),
    avgHoursToRead: z.float32().exactOptional(),
  })
  .meta({ ref: 'ReadingListInfoDto' })

export type ReadingListInfoDto = z.infer<typeof ReadingListInfoDtoSchema>

export const ReadingListItemChapterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    range: z.string().nullable().exactOptional(),
    titleName: z.string().nullable().exactOptional(),
    minNumber: z.float32().exactOptional(),
    maxNumber: z.float32().exactOptional(),
    sortOrder: z.float32().exactOptional(),
    pages: z.int32().exactOptional(),
    isSpecial: z.boolean().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).exactOptional(),
    summary: z.string().nullable().exactOptional(),
    writerName: z.string().nullable().exactOptional(),
    writerId: z.int32().nullable().exactOptional(),
    pencillerName: z.string().nullable().exactOptional(),
    pencillerId: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'ReadingListItemChapterDto' })

export type ReadingListItemChapterDto = z.infer<typeof ReadingListItemChapterDtoSchema>

export const ReadingListItemVolumeDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    minNumber: z.float32().exactOptional(),
    maxNumber: z.float32().exactOptional(),
    seriesId: z.int32().exactOptional(),
  })
  .meta({ ref: 'ReadingListItemVolumeDto' })

export type ReadingListItemVolumeDto = z.infer<typeof ReadingListItemVolumeDtoSchema>

export const ReadingListItemDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    order: z.int32().exactOptional(),
    chapterId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    seriesSortName: z.string().nullable().exactOptional(),
    seriesFormat: MangaFormatSchema.exactOptional(),
    pagesRead: z.int32().exactOptional(),
    pagesTotal: z.int32().meta({ deprecated: true }).exactOptional(),
    chapterNumber: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    volumeNumber: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    chapterTitleName: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    volumeId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    libraryName: z.string().nullable().exactOptional(),
    releaseDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ deprecated: true })
      .exactOptional(),
    readingListId: z.int32().exactOptional(),
    lastReadingProgressUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    fileSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ deprecated: true })
      .exactOptional(),
    summary: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    isSpecial: z.boolean().meta({ deprecated: true }).exactOptional(),
    chapter: ReadingListItemChapterDtoSchema.exactOptional(),
    volume: ReadingListItemVolumeDtoSchema.exactOptional(),
  })
  .meta({ ref: 'ReadingListItemDto' })

export type ReadingListItemDto = z.infer<typeof ReadingListItemDtoSchema>

export const ReadingPaceDtoSchema = z
  .strictObject({
    hoursRead: z.int32().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    wordsRead: z.int32().exactOptional(),
    booksRead: z.int32().exactOptional(),
    comicsRead: z.int32().exactOptional(),
    daysInRange: z.int32().exactOptional(),
  })
  .meta({ ref: 'ReadingPaceDto' })

export type ReadingPaceDto = z.infer<typeof ReadingPaceDtoSchema>

export const ReadingProfileKindSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit' })
  .meta({ ref: 'ReadingProfileKind' })

export type ReadingProfileKind = z.infer<typeof ReadingProfileKindSchema>

export const ReadingSessionDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    startTimeUtc: z.iso.datetime({ offset: true }).exactOptional(),
    endTimeUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    isActive: z.boolean().exactOptional(),
    activityData: z.array(ReadingActivityDataDtoSchema).nullable().exactOptional(),
    userId: z.int32().exactOptional(),
    username: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ReadingSessionDto' })

export type ReadingSessionDto = z.infer<typeof ReadingSessionDtoSchema>

export const RecommendedSeriesDtoSchema = z
  .strictObject({ series: SeriesDtoSchema, source: RecommendationSourceSchema.exactOptional() })
  .meta({ ref: 'RecommendedSeriesDto' })

export type RecommendedSeriesDto = z.infer<typeof RecommendedSeriesDtoSchema>

export const RecommendationDtoSchema = z
  .strictObject({
    ownedSeries: z.array(RecommendedSeriesDtoSchema).nullable().exactOptional(),
    externalSeries: z.array(ExternalSeriesDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'RecommendationDto' })

export type RecommendationDto = z.infer<typeof RecommendationDtoSchema>

export const RefreshSeriesDtoSchema = z
  .strictObject({
    libraryId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    forceUpdate: z.boolean().exactOptional(),
    forceColorscape: z.boolean().exactOptional(),
  })
  .meta({ ref: 'RefreshSeriesDto' })

export type RefreshSeriesDto = z.infer<typeof RefreshSeriesDtoSchema>

export const RegisterDtoSchema = z
  .strictObject({
    username: z.string().min(1),
    email: z.string().nullable().exactOptional(),
    password: z.string().min(6).max(256),
  })
  .meta({ ref: 'RegisterDto' })

export type RegisterDto = z.infer<typeof RegisterDtoSchema>

export const RelatedSeriesDtoSchema = z
  .strictObject({
    sourceSeriesId: z.int32().exactOptional(),
    sequels: z.array(SeriesDtoSchema).nullable().exactOptional(),
    prequels: z.array(SeriesDtoSchema).nullable().exactOptional(),
    spinOffs: z.array(SeriesDtoSchema).nullable().exactOptional(),
    adaptations: z.array(SeriesDtoSchema).nullable().exactOptional(),
    sideStories: z.array(SeriesDtoSchema).nullable().exactOptional(),
    characters: z.array(SeriesDtoSchema).nullable().exactOptional(),
    contains: z.array(SeriesDtoSchema).nullable().exactOptional(),
    others: z.array(SeriesDtoSchema).nullable().exactOptional(),
    alternativeSettings: z.array(SeriesDtoSchema).nullable().exactOptional(),
    alternativeVersions: z.array(SeriesDtoSchema).nullable().exactOptional(),
    doujinshis: z.array(SeriesDtoSchema).nullable().exactOptional(),
    parent: z.array(SeriesDtoSchema).nullable().exactOptional(),
    editions: z.array(SeriesDtoSchema).nullable().exactOptional(),
    annuals: z.array(SeriesDtoSchema).nullable().exactOptional(),
    cameos: z.array(SeriesDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'RelatedSeriesDto' })

export type RelatedSeriesDto = z.infer<typeof RelatedSeriesDtoSchema>

export const RemapRuleDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    normalizedCblSeriesName: z.string().nullable().exactOptional(),
    cblSeriesName: z.string().nullable().exactOptional(),
    cblVolume: z.string().nullable().exactOptional(),
    cblNumber: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    volumeId: z.int32().nullable().exactOptional(),
    volumeNumber: z.string().nullable().exactOptional(),
    chapterId: z.int32().nullable().exactOptional(),
    kind: CblRemapRuleKindSchema.exactOptional(),
    chapterRange: z.string().nullable().exactOptional(),
    chapterTitleName: z.string().nullable().exactOptional(),
    chapterIsSpecial: z.boolean().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    seriesNameAtMapping: z.string().nullable().exactOptional(),
    appUserId: z.int32().exactOptional(),
    isGlobal: z.boolean().exactOptional(),
    createdByUserName: z.string().nullable().exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'RemapRuleDto' })

export type RemapRuleDto = z.infer<typeof RemapRuleDtoSchema>

export const RemoveBookmarkForSeriesDtoSchema = z
  .strictObject({ seriesId: z.int32().exactOptional() })
  .meta({ ref: 'RemoveBookmarkForSeriesDto' })

export type RemoveBookmarkForSeriesDto = z.infer<typeof RemoveBookmarkForSeriesDtoSchema>

export const RenewKavitaPlusLicenseDtoSchema = z
  .strictObject({ email: z.email().min(1), billingInterval: KavitaPlusBillingIntervalSchema })
  .meta({ ref: 'RenewKavitaPlusLicenseDto' })

export type RenewKavitaPlusLicenseDto = z.infer<typeof RenewKavitaPlusLicenseDtoSchema>

export const RereadChapterDtoSchema = z
  .strictObject({
    libraryId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    volumeId: z.int32().exactOptional(),
    chapterId: z.int32().exactOptional(),
    label: z.string().nullable().exactOptional(),
    format: MangaFormatSchema.exactOptional(),
  })
  .meta({ ref: 'RereadChapterDto' })

export type RereadChapterDto = z.infer<typeof RereadChapterDtoSchema>

export const RereadDtoSchema = z
  .strictObject({
    shouldPrompt: z.boolean(),
    timePrompt: z.boolean().exactOptional(),
    fullReread: z.boolean().exactOptional(),
    daysSinceLastRead: z.int32().exactOptional(),
    chapterOnContinue: RereadChapterDtoSchema.exactOptional(),
    chapterOnReread: RereadChapterDtoSchema.exactOptional(),
  })
  .meta({ ref: 'RereadDto' })

export type RereadDto = z.infer<typeof RereadDtoSchema>

export const ResetPasswordDtoSchema = z
  .strictObject({
    userName: z.string().min(1),
    password: z.string().min(6).max(256),
    oldPassword: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ResetPasswordDto' })

export type ResetPasswordDto = z.infer<typeof ResetPasswordDtoSchema>

export const ReviewScrobbleTargetSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public' })
  .meta({ ref: 'ReviewScrobbleTarget' })

export type ReviewScrobbleTarget = z.infer<typeof ReviewScrobbleTargetSchema>

export const RotateAuthKeyRequestDtoSchema = z
  .strictObject({
    keyLength: z.int32().min(8).max(32),
    name: z.string().min(1),
    expiresUtc: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'RotateAuthKeyRequestDto' })

export type RotateAuthKeyRequestDto = z.infer<typeof RotateAuthKeyRequestDtoSchema>

export const RunMetadataMappingsRequestDtoSchema = z
  .strictObject({
    allLibraries: z.boolean().exactOptional(),
    includedLibraries: z.array(z.int32()).nullable().exactOptional(),
    excludedLibraries: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'RunMetadataMappingsRequestDto' })

export type RunMetadataMappingsRequestDto = z.infer<typeof RunMetadataMappingsRequestDtoSchema>

export const ScalingOptionSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
  })
  .meta({ ref: 'ScalingOption' })

export type ScalingOption = z.infer<typeof ScalingOptionSchema>

export const ScanFolderDtoSchema = z
  .strictObject({
    apiKey: z.string().nullable().exactOptional(),
    folderPath: z.string().nullable().exactOptional(),
    abortOnNoSeriesMatch: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ScanFolderDto' })

export type ScanFolderDto = z.infer<typeof ScanFolderDtoSchema>

export const ScrobbleErrorDtoSchema = z
  .strictObject({
    comment: z.string().nullable().exactOptional(),
    details: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    chapterId: z.int32().nullable().exactOptional(),
    libraryId: z.int32().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ScrobbleErrorDto' })

export type ScrobbleErrorDto = z.infer<typeof ScrobbleErrorDtoSchema>

export const ScrobbleEventDtoSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    seriesName: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    isProcessed: z.boolean().exactOptional(),
    volumeNumber: z.float32().nullable().exactOptional(),
    chapterNumber: z.int32().nullable().exactOptional(),
    lastModifiedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    rating: z.float32().nullable().exactOptional(),
    readStatus: ScrobbleReadStatusSchema.exactOptional(),
    scrobbleEventType: ScrobbleEventTypeSchema.exactOptional(),
    scrobbleProvider: ScrobbleProviderSchema.exactOptional(),
    isErrored: z.boolean().exactOptional(),
    errorDetails: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ScrobbleEventDto' })

export type ScrobbleEventDto = z.infer<typeof ScrobbleEventDtoSchema>

export const ScrobbleEventSortFieldSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
  ])
  .meta({
    description:
      'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
  })
  .meta({ ref: 'ScrobbleEventSortField' })

export type ScrobbleEventSortField = z.infer<typeof ScrobbleEventSortFieldSchema>

export const ScrobbleEventFilterSchema = z
  .strictObject({
    field: ScrobbleEventSortFieldSchema.exactOptional(),
    isDescending: z.boolean().exactOptional(),
    query: z.string().nullable().exactOptional(),
    includeReviews: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ScrobbleEventFilter' })

export type ScrobbleEventFilter = z.infer<typeof ScrobbleEventFilterSchema>

export const ScrobbleHoldDtoSchema = z
  .strictObject({
    seriesName: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ScrobbleHoldDto' })

export type ScrobbleHoldDto = z.infer<typeof ScrobbleHoldDtoSchema>

export const ScrobbleProviderSettingsDtoSchema = z
  .strictObject({
    progressScrobbling: z.boolean().exactOptional(),
    wantToReadSync: z.boolean().exactOptional(),
    ratingScrobbling: z.boolean().exactOptional(),
    reviewsScrobbling: z.boolean().exactOptional(),
    reviewScrobbleTarget: ReviewScrobbleTargetSchema.exactOptional(),
    allLibraries: z.boolean().exactOptional(),
    libraries: z.array(z.int32()).nullable().exactOptional(),
    highestAgeRating: AgeRatingSchema.exactOptional(),
    inactiveSeriesRule: ReadStatusTransitionRuleSchema.exactOptional(),
    droppedSeriesRule: ReadStatusTransitionRuleSchema.exactOptional(),
  })
  .meta({ ref: 'ScrobbleProviderSettingsDto' })

export type ScrobbleProviderSettingsDto = z.infer<typeof ScrobbleProviderSettingsDtoSchema>

export const ScrobbleProviderDtoSchema = z
  .strictObject({
    provider: ScrobbleProviderSchema.exactOptional(),
    userName: z.string().nullable().exactOptional(),
    authenticationToken: z.string().nullable().exactOptional(),
    refreshToken: z.string().nullable().exactOptional(),
    validUntilUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastSyncedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    hasRunScrobbleEventGeneration: z.boolean().exactOptional(),
    scrobbleEventGenerationRan: z.iso.datetime({ offset: true }).exactOptional(),
    settings: ScrobbleProviderSettingsDtoSchema.exactOptional(),
  })
  .meta({ ref: 'ScrobbleProviderDto' })

export type ScrobbleProviderDto = z.infer<typeof ScrobbleProviderDtoSchema>

export const SearchResultDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    originalName: z.string().nullable().exactOptional(),
    sortName: z.string().nullable().exactOptional(),
    localizedName: z.string().nullable().exactOptional(),
    format: MangaFormatSchema.exactOptional(),
    libraryName: z.string().nullable().exactOptional(),
    libraryId: z.int32().exactOptional(),
    releaseYear: z.int32().exactOptional(),
    volumeCount: z.int32().exactOptional(),
    chapterCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'SearchResultDto' })

export type SearchResultDto = z.infer<typeof SearchResultDtoSchema>

export const SearchResultGroupDtoSchema = z
  .strictObject({
    libraries: z.array(LibraryDtoSchema).nullable().exactOptional(),
    series: z.array(SearchResultDtoSchema).nullable().exactOptional(),
    collections: z.array(AppUserCollectionDtoSchema).nullable().exactOptional(),
    readingLists: z.array(ReadingListDtoSchema).nullable().exactOptional(),
    persons: z.array(PersonDtoSchema).nullable().exactOptional(),
    genres: z.array(GenreTagDtoSchema).nullable().exactOptional(),
    tags: z.array(TagDtoSchema).nullable().exactOptional(),
    files: z.array(MangaFileDtoSchema).nullable().exactOptional(),
    chapters: z.array(ChapterDtoSchema).nullable().exactOptional(),
    bookmarks: z.array(BookmarkSearchResultDtoSchema).nullable().exactOptional(),
    annotations: z.array(AnnotationDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SearchResultGroupDto' })

export type SearchResultGroupDto = z.infer<typeof SearchResultGroupDtoSchema>

export const SendSeriesToEmailDeviceDtoSchema = z
  .strictObject({ deviceId: z.int32().exactOptional(), seriesId: z.int32().exactOptional() })
  .meta({ ref: 'SendSeriesToEmailDeviceDto' })

export type SendSeriesToEmailDeviceDto = z.infer<typeof SendSeriesToEmailDeviceDtoSchema>

export const SendToEmailDeviceDtoSchema = z
  .strictObject({
    deviceId: z.int32().exactOptional(),
    chapterIds: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'SendToEmailDeviceDto' })

export type SendToEmailDeviceDto = z.infer<typeof SendToEmailDeviceDtoSchema>

export const SeriesByIdsDtoSchema = z
  .strictObject({ seriesIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'SeriesByIdsDto' })

export type SeriesByIdsDto = z.infer<typeof SeriesByIdsDtoSchema>

export const VolumeDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    minNumber: z.float32().exactOptional(),
    maxNumber: z.float32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    number: z.int32().meta({ deprecated: true }).exactOptional(),
    pages: z.int32().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    lastModifiedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    lastModified: z.iso.datetime({ offset: true }).exactOptional(),
    seriesId: z.int32().exactOptional(),
    chapters: z.array(ChapterDtoSchema).nullable().exactOptional(),
    minHoursToRead: z.int32().exactOptional(),
    maxHoursToRead: z.int32().exactOptional(),
    avgHoursToRead: z.float32().exactOptional(),
    wordCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
    aniListId: z.int32().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hardcoverId: z.int32().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().exactOptional(),
    cbrId: z.int32().exactOptional(),
  })
  .meta({ ref: 'VolumeDto' })

export type VolumeDto = z.infer<typeof VolumeDtoSchema>

export const SeriesDetailDtoSchema = z
  .strictObject({
    specials: z.array(ChapterDtoSchema).nullable().exactOptional(),
    chapters: z.array(ChapterDtoSchema).nullable().exactOptional(),
    volumes: z.array(VolumeDtoSchema).nullable().exactOptional(),
    storylineChapters: z.array(ChapterDtoSchema).nullable().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    unreadCount: z.int32().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'SeriesDetailDto' })

export type SeriesDetailDto = z.infer<typeof SeriesDetailDtoSchema>

export const SeriesDetailPlusDtoSchema = z
  .strictObject({
    recommendations: RecommendationDtoSchema.exactOptional(),
    reviews: z.array(UserReviewDtoSchema).nullable().exactOptional(),
    ratings: z.array(RatingDtoSchema).nullable().exactOptional(),
    series: ExternalSeriesDetailDtoSchema.exactOptional(),
  })
  .meta({ ref: 'SeriesDetailPlusDto' })

export type SeriesDetailPlusDto = z.infer<typeof SeriesDetailPlusDtoSchema>

export const SeriesDtoStatCountSchema = z
  .strictObject({
    value: SeriesDtoSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'SeriesDtoStatCount' })

export type SeriesDtoStatCount = z.infer<typeof SeriesDtoStatCountSchema>

export const SeriesFilterFieldSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(15),
    z.literal(16),
    z.literal(17),
    z.literal(18),
    z.literal(19),
    z.literal(20),
    z.literal(21),
    z.literal(22),
    z.literal(23),
    z.literal(24),
    z.literal(25),
    z.literal(26),
    z.literal(27),
    z.literal(28),
    z.literal(29),
    z.literal(30),
    z.literal(31),
    z.literal(32),
    z.literal(33),
    z.literal(34),
  ])
  .meta({
    description:
      'Members:\n- `0` — Summary\n- `1` — SeriesName\n- `2` — PublicationStatus\n- `3` — Languages\n- `4` — AgeRating\n- `5` — UserRating\n- `6` — Tags\n- `7` — CollectionTags\n- `8` — Translators\n- `9` — Characters\n- `10` — Publisher\n- `11` — Editor\n- `12` — CoverArtist\n- `13` — Letterer\n- `14` — Colorist\n- `15` — Inker\n- `16` — Penciller\n- `17` — Writers\n- `18` — Genres\n- `19` — Libraries\n- `20` — ReadProgress\n- `21` — Formats\n- `22` — ReleaseYear\n- `23` — ReadTime\n- `24` — Path\n- `25` — FilePath\n- `26` — WantToRead\n- `27` — ReadingDate\n- `28` — AverageRating\n- `29` — Imprint\n- `30` — Team\n- `31` — Location\n- `32` — ReadLast\n- `33` — FileSize\n- `34` — CollapseSeriesRelationships',
  })
  .meta({ ref: 'SeriesFilterField' })

export type SeriesFilterField = z.infer<typeof SeriesFilterFieldSchema>

export const SeriesFilterStatementDtoSchema = z
  .strictObject({
    comparison: FilterComparisonSchema.exactOptional(),
    field: SeriesFilterFieldSchema.exactOptional(),
    value: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SeriesFilterStatementDto' })

export type SeriesFilterStatementDto = z.infer<typeof SeriesFilterStatementDtoSchema>

export const SeriesSortFieldSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(10),
    z.literal(11),
  ])
  .meta({
    description:
      'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
  })
  .meta({ ref: 'SeriesSortField' })

export type SeriesSortField = z.infer<typeof SeriesSortFieldSchema>

export const SeriesSortOptionDtoSchema = z
  .strictObject({
    sortField: SeriesSortFieldSchema.exactOptional(),
    isAscending: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SeriesSortOptionDto' })

export type SeriesSortOptionDto = z.infer<typeof SeriesSortOptionDtoSchema>

export const SeriesFilterV2DtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    statements: z.array(SeriesFilterStatementDtoSchema).nullable().exactOptional(),
    combination: FilterCombinationSchema.exactOptional(),
    sortOptions: SeriesSortOptionDtoSchema.exactOptional(),
    entityType: FilterEntityTypeSchema.exactOptional(),
    limitTo: z.int32().exactOptional(),
  })
  .meta({ ref: 'SeriesFilterV2Dto' })

export type SeriesFilterV2Dto = z.infer<typeof SeriesFilterV2DtoSchema>

export const SeriesMetadataDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    genres: z.array(GenreTagDtoSchema).nullable().exactOptional(),
    tags: z.array(TagDtoSchema).nullable().exactOptional(),
    writers: z.array(PersonDtoSchema).nullable().exactOptional(),
    coverArtists: z.array(PersonDtoSchema).nullable().exactOptional(),
    publishers: z.array(PersonDtoSchema).nullable().exactOptional(),
    characters: z.array(PersonDtoSchema).nullable().exactOptional(),
    pencillers: z.array(PersonDtoSchema).nullable().exactOptional(),
    inkers: z.array(PersonDtoSchema).nullable().exactOptional(),
    imprints: z.array(PersonDtoSchema).nullable().exactOptional(),
    colorists: z.array(PersonDtoSchema).nullable().exactOptional(),
    letterers: z.array(PersonDtoSchema).nullable().exactOptional(),
    editors: z.array(PersonDtoSchema).nullable().exactOptional(),
    translators: z.array(PersonDtoSchema).nullable().exactOptional(),
    teams: z.array(PersonDtoSchema).nullable().exactOptional(),
    locations: z.array(PersonDtoSchema).nullable().exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
    releaseYear: z.int32().exactOptional(),
    language: z.string().nullable().exactOptional(),
    maxCount: z.int32().exactOptional(),
    totalCount: z.int32().exactOptional(),
    publicationStatus: PublicationStatusSchema.exactOptional(),
    webLinks: z.string().nullable().exactOptional(),
    languageLocked: z.boolean().exactOptional(),
    summaryLocked: z.boolean().exactOptional(),
    ageRatingLocked: z.boolean().exactOptional(),
    publicationStatusLocked: z.boolean().exactOptional(),
    genresLocked: z.boolean().exactOptional(),
    tagsLocked: z.boolean().exactOptional(),
    writerLocked: z.boolean().exactOptional(),
    characterLocked: z.boolean().exactOptional(),
    coloristLocked: z.boolean().exactOptional(),
    editorLocked: z.boolean().exactOptional(),
    inkerLocked: z.boolean().exactOptional(),
    imprintLocked: z.boolean().exactOptional(),
    lettererLocked: z.boolean().exactOptional(),
    pencillerLocked: z.boolean().exactOptional(),
    publisherLocked: z.boolean().exactOptional(),
    translatorLocked: z.boolean().exactOptional(),
    teamLocked: z.boolean().exactOptional(),
    locationLocked: z.boolean().exactOptional(),
    coverArtistLocked: z.boolean().exactOptional(),
    releaseYearLocked: z.boolean().exactOptional(),
    seriesId: z.int32().exactOptional(),
  })
  .meta({ ref: 'SeriesMetadataDto' })

export type SeriesMetadataDto = z.infer<typeof SeriesMetadataDtoSchema>

export const ServerInfoSlimDtoSchema = z
  .strictObject({
    installId: z.string().nullable(),
    isDocker: z.boolean().exactOptional(),
    kavitaVersion: z.string().nullable(),
    firstInstallDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    firstInstallVersion: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ServerInfoSlimDto' })

export type ServerInfoSlimDto = z.infer<typeof ServerInfoSlimDtoSchema>

export const SmtpConfigDtoSchema = z
  .strictObject({
    senderAddress: z.string().nullable().exactOptional(),
    senderDisplayName: z.string().nullable().exactOptional(),
    userName: z.string().nullable().exactOptional(),
    password: z.string().nullable().exactOptional(),
    host: z.string().nullable().exactOptional(),
    port: z.int32().exactOptional(),
    enableSsl: z.boolean().exactOptional(),
    sizeLimit: z.int32().exactOptional(),
    customizedTemplates: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SmtpConfigDto' })

export type SmtpConfigDto = z.infer<typeof SmtpConfigDtoSchema>

export const ServerSettingDtoSchema = z
  .strictObject({
    cacheDirectory: z.string().nullable().exactOptional(),
    taskScan: z.string().nullable().exactOptional(),
    taskBackup: z.string().nullable().exactOptional(),
    taskCleanup: z.string().nullable().exactOptional(),
    taskCblSync: z.string().nullable().exactOptional(),
    taskCompositeCovers: z.string().nullable().exactOptional(),
    loggingLevel: z.string().nullable().exactOptional(),
    port: z.int32().exactOptional(),
    ipAddresses: z.string().nullable().exactOptional(),
    allowStatCollection: z.boolean().exactOptional(),
    enableOpds: z.boolean().exactOptional(),
    baseUrl: z.string().nullable().exactOptional(),
    bookmarksDirectory: z.string().nullable().exactOptional(),
    installVersion: z.string().nullable().exactOptional(),
    installId: z.string().nullable().exactOptional(),
    encodeMediaAs: EncodeFormatSchema.exactOptional(),
    totalBackups: z.int32().exactOptional(),
    enableFolderWatching: z.boolean().exactOptional(),
    totalLogs: z.int32().exactOptional(),
    hostName: z.string().nullable().exactOptional(),
    cacheSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    onDeckProgressDays: z.int32().exactOptional(),
    onDeckUpdateDays: z.int32().exactOptional(),
    coverImageSize: CoverImageSizeSchema.exactOptional(),
    pdfRenderResolution: PdfRenderResolutionSchema.exactOptional(),
    smtpConfig: SmtpConfigDtoSchema.exactOptional(),
    oidcConfig: OidcConfigDtoSchema.exactOptional(),
    enableKobo: z.boolean().exactOptional(),
    enableKepubify: z.boolean().exactOptional(),
    firstInstallDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    firstInstallVersion: z.string().nullable().exactOptional(),
    statsApiHits: z.int32().exactOptional(),
  })
  .meta({ ref: 'ServerSettingDto' })

export type ServerSettingDto = z.infer<typeof ServerSettingDtoSchema>

export const ServerStatisticsDtoSchema = z
  .strictObject({
    chapterCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    volumeCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    seriesCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalFiles: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalGenres: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalTags: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalPeople: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalReadingTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'ServerStatisticsDto' })

export type ServerStatisticsDto = z.infer<typeof ServerStatisticsDtoSchema>

export const SideNavStreamTypeSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
  ])
  .meta({
    description:
      'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
  })
  .meta({ ref: 'SideNavStreamType' })

export type SideNavStreamType = z.infer<typeof SideNavStreamTypeSchema>

export const SideNavStreamDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable(),
    isProvided: z.boolean().exactOptional(),
    order: z.int32().exactOptional(),
    smartFilterEncoded: z.string().nullable().exactOptional(),
    smartFilterId: z.int32().nullable().exactOptional(),
    externalSourceId: z.int32().exactOptional(),
    externalSource: ExternalSourceDtoSchema.exactOptional(),
    streamType: SideNavStreamTypeSchema.exactOptional(),
    visible: z.boolean().exactOptional(),
    libraryId: z.int32().nullable().exactOptional(),
    library: LibraryDtoSchema.exactOptional(),
    entityType: FilterEntityTypeSchema.exactOptional(),
  })
  .meta({ ref: 'SideNavStreamDto' })

export type SideNavStreamDto = z.infer<typeof SideNavStreamDtoSchema>

export const ThemeProviderSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'Members:\n- `1` — System\n- `2` — Custom' })
  .meta({ ref: 'ThemeProvider' })

export type ThemeProvider = z.infer<typeof ThemeProviderSchema>

export const SiteThemeDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable(),
    normalizedName: z.string().nullable(),
    fileName: z.string().nullable(),
    isDefault: z.boolean().exactOptional(),
    provider: ThemeProviderSchema.exactOptional(),
    previewUrls: z.array(z.string()).nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    author: z.string().nullable().exactOptional(),
    compatibleVersion: z.string().nullable().exactOptional(),
    selector: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'SiteThemeDto' })

export type SiteThemeDto = z.infer<typeof SiteThemeDtoSchema>

export const SmartFilterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable(),
    filter: z.string().nullable(),
    entityType: FilterEntityTypeSchema,
  })
  .meta({ ref: 'SmartFilterDto' })

export type SmartFilterDto = z.infer<typeof SmartFilterDtoSchema>

export const StatBucketDtoSchema = z
  .strictObject({
    rangeStart: z.int32().exactOptional(),
    rangeEnd: z.int32().nullable().exactOptional(),
    count: z.int32().exactOptional(),
    percentage: z.number().exactOptional(),
  })
  .meta({ ref: 'StatBucketDto' })

export type StatBucketDto = z.infer<typeof StatBucketDtoSchema>

export const SpreadStatsDtoSchema = z
  .strictObject({
    buckets: z.array(StatBucketDtoSchema).nullable().exactOptional(),
    totalCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'SpreadStatsDto' })

export type SpreadStatsDto = z.infer<typeof SpreadStatsDtoSchema>

export const StandaloneChapterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    range: z.string().nullable().exactOptional(),
    number: z.string().nullable().meta({ deprecated: true }).exactOptional(),
    minNumber: z.float32().exactOptional(),
    maxNumber: z.float32().exactOptional(),
    sortOrder: z.float32().exactOptional(),
    pages: z.int32().exactOptional(),
    isSpecial: z.boolean().exactOptional(),
    title: z.string().nullable().exactOptional(),
    files: z.array(MangaFileDtoSchema).nullable().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    totalReads: z.int32().exactOptional(),
    lastReadingProgressUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastReadingProgress: z.iso.datetime({ offset: true }).exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    volumeId: z.int32().exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastModifiedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).exactOptional(),
    titleName: z.string().nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
    wordCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    minHoursToRead: z.int32().exactOptional(),
    maxHoursToRead: z.int32().exactOptional(),
    avgHoursToRead: z.float32().exactOptional(),
    webLinks: z.string().nullable().exactOptional(),
    isbn: z.string().nullable().exactOptional(),
    writers: z.array(PersonDtoSchema).nullable().exactOptional(),
    coverArtists: z.array(PersonDtoSchema).nullable().exactOptional(),
    publishers: z.array(PersonDtoSchema).nullable().exactOptional(),
    characters: z.array(PersonDtoSchema).nullable().exactOptional(),
    pencillers: z.array(PersonDtoSchema).nullable().exactOptional(),
    inkers: z.array(PersonDtoSchema).nullable().exactOptional(),
    imprints: z.array(PersonDtoSchema).nullable().exactOptional(),
    colorists: z.array(PersonDtoSchema).nullable().exactOptional(),
    letterers: z.array(PersonDtoSchema).nullable().exactOptional(),
    editors: z.array(PersonDtoSchema).nullable().exactOptional(),
    translators: z.array(PersonDtoSchema).nullable().exactOptional(),
    teams: z.array(PersonDtoSchema).nullable().exactOptional(),
    locations: z.array(PersonDtoSchema).nullable().exactOptional(),
    genres: z.array(GenreTagDtoSchema).nullable().exactOptional(),
    tags: z.array(TagDtoSchema).nullable().exactOptional(),
    publicationStatus: PublicationStatusSchema.exactOptional(),
    language: z.string().nullable().exactOptional(),
    count: z.int32().exactOptional(),
    totalCount: z.int32().exactOptional(),
    languageLocked: z.boolean().exactOptional(),
    summaryLocked: z.boolean().exactOptional(),
    ageRatingLocked: z.boolean().exactOptional(),
    publicationStatusLocked: z.boolean().exactOptional(),
    genresLocked: z.boolean().exactOptional(),
    tagsLocked: z.boolean().exactOptional(),
    writerLocked: z.boolean().exactOptional(),
    characterLocked: z.boolean().exactOptional(),
    coloristLocked: z.boolean().exactOptional(),
    editorLocked: z.boolean().exactOptional(),
    inkerLocked: z.boolean().exactOptional(),
    imprintLocked: z.boolean().exactOptional(),
    lettererLocked: z.boolean().exactOptional(),
    pencillerLocked: z.boolean().exactOptional(),
    publisherLocked: z.boolean().exactOptional(),
    translatorLocked: z.boolean().exactOptional(),
    teamLocked: z.boolean().exactOptional(),
    locationLocked: z.boolean().exactOptional(),
    coverArtistLocked: z.boolean().exactOptional(),
    releaseDateLocked: z.boolean().exactOptional(),
    titleNameLocked: z.boolean().exactOptional(),
    sortOrderLocked: z.boolean().exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
    format: MangaFormatSchema.exactOptional(),
    aniListId: z.int32().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hardcoverId: z.int32().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().exactOptional(),
    cbrId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    libraryId: z.int32().exactOptional(),
    libraryType: LibraryTypeSchema.exactOptional(),
    volumeTitle: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'StandaloneChapterDto' })

export type StandaloneChapterDto = z.infer<typeof StandaloneChapterDtoSchema>

export const StringStatCountSchema = z
  .strictObject({
    value: z.string().nullable().exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'StringStatCount' })

export type StringStatCount = z.infer<typeof StringStatCountSchema>

export const StringBreakDownDtoSchema = z
  .strictObject({
    data: z.array(StringStatCountSchema).nullable().exactOptional(),
    total: z.int32().exactOptional(),
    totalOptions: z.int32().exactOptional(),
    missing: z.int32().exactOptional(),
  })
  .meta({ ref: 'StringBreakDownDto' })

export type StringBreakDownDto = z.infer<typeof StringBreakDownDtoSchema>

export const TachiyomiChapterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    range: z.string().nullable().exactOptional(),
    minNumber: z.float32().exactOptional(),
    maxNumber: z.float32().exactOptional(),
    sortOrder: z.float32().exactOptional(),
    pages: z.int32().exactOptional(),
    isSpecial: z.boolean().exactOptional(),
    title: z.string().nullable().exactOptional(),
    files: z.array(MangaFileDtoSchema).nullable().exactOptional(),
    pagesRead: z.int32().exactOptional(),
    totalReads: z.int32().exactOptional(),
    lastReadingProgressUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastReadingProgress: z.iso.datetime({ offset: true }).exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    volumeId: z.int32().exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    lastModifiedUtc: z.iso.datetime({ offset: true }).exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).exactOptional(),
    titleName: z.string().nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
    wordCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    volumeTitle: z.string().nullable().exactOptional(),
    minHoursToRead: z.int32().exactOptional(),
    maxHoursToRead: z.int32().exactOptional(),
    avgHoursToRead: z.float32().exactOptional(),
    webLinks: z.string().nullable().exactOptional(),
    isbn: z.string().nullable().exactOptional(),
    writers: z.array(PersonDtoSchema).nullable().exactOptional(),
    coverArtists: z.array(PersonDtoSchema).nullable().exactOptional(),
    publishers: z.array(PersonDtoSchema).nullable().exactOptional(),
    characters: z.array(PersonDtoSchema).nullable().exactOptional(),
    pencillers: z.array(PersonDtoSchema).nullable().exactOptional(),
    inkers: z.array(PersonDtoSchema).nullable().exactOptional(),
    imprints: z.array(PersonDtoSchema).nullable().exactOptional(),
    colorists: z.array(PersonDtoSchema).nullable().exactOptional(),
    letterers: z.array(PersonDtoSchema).nullable().exactOptional(),
    editors: z.array(PersonDtoSchema).nullable().exactOptional(),
    translators: z.array(PersonDtoSchema).nullable().exactOptional(),
    teams: z.array(PersonDtoSchema).nullable().exactOptional(),
    locations: z.array(PersonDtoSchema).nullable().exactOptional(),
    genres: z.array(GenreTagDtoSchema).nullable().exactOptional(),
    tags: z.array(TagDtoSchema).nullable().exactOptional(),
    publicationStatus: PublicationStatusSchema.exactOptional(),
    language: z.string().nullable().exactOptional(),
    count: z.int32().exactOptional(),
    totalCount: z.int32().exactOptional(),
    languageLocked: z.boolean().exactOptional(),
    summaryLocked: z.boolean().exactOptional(),
    ageRatingLocked: z.boolean().exactOptional(),
    publicationStatusLocked: z.boolean().exactOptional(),
    genresLocked: z.boolean().exactOptional(),
    tagsLocked: z.boolean().exactOptional(),
    writerLocked: z.boolean().exactOptional(),
    characterLocked: z.boolean().exactOptional(),
    coloristLocked: z.boolean().exactOptional(),
    editorLocked: z.boolean().exactOptional(),
    inkerLocked: z.boolean().exactOptional(),
    imprintLocked: z.boolean().exactOptional(),
    lettererLocked: z.boolean().exactOptional(),
    pencillerLocked: z.boolean().exactOptional(),
    publisherLocked: z.boolean().exactOptional(),
    translatorLocked: z.boolean().exactOptional(),
    teamLocked: z.boolean().exactOptional(),
    locationLocked: z.boolean().exactOptional(),
    coverArtistLocked: z.boolean().exactOptional(),
    releaseDateLocked: z.boolean().exactOptional(),
    titleNameLocked: z.boolean().exactOptional(),
    sortOrderLocked: z.boolean().exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
    format: MangaFormatSchema.exactOptional(),
    aniListId: z.int32().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    hardcoverId: z.int32().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().exactOptional(),
    cbrId: z.int32().exactOptional(),
    number: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TachiyomiChapterDto' })

export type TachiyomiChapterDto = z.infer<typeof TachiyomiChapterDtoSchema>

export const TagDtoStatCountSchema = z
  .strictObject({
    value: TagDtoSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'TagDtoStatCount' })

export type TagDtoStatCount = z.infer<typeof TagDtoStatCountSchema>

export const TokenRequestDtoSchema = z
  .strictObject({
    token: z.string().nullable().exactOptional(),
    refreshToken: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TokenRequestDto' })

export type TokenRequestDto = z.infer<typeof TokenRequestDtoSchema>

export const TokenValidityInfoDtoSchema = z
  .strictObject({
    provider: ScrobbleProviderSchema.exactOptional(),
    validUntilUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'TokenValidityInfoDto' })

export type TokenValidityInfoDto = z.infer<typeof TokenValidityInfoDtoSchema>

export const TopReadDtoSchema = z
  .strictObject({
    userId: z.int32().exactOptional(),
    username: z.string().nullable().exactOptional(),
    comicsTime: z.float32().exactOptional(),
    booksTime: z.float32().exactOptional(),
    mangaTime: z.float32().exactOptional(),
  })
  .meta({ ref: 'TopReadDto' })

export type TopReadDto = z.infer<typeof TopReadDtoSchema>

export const UndoKoboRemoveBookDtoSchema = z
  .strictObject({
    syncPointId: z.int32().exactOptional(),
    undoBookIds: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'UndoKoboRemoveBookDto' })

export type UndoKoboRemoveBookDto = z.infer<typeof UndoKoboRemoveBookDtoSchema>

export const UpdateAgeRestrictionDtoSchema = z
  .strictObject({ ageRating: AgeRatingSchema, includeUnknowns: z.boolean() })
  .meta({ ref: 'UpdateAgeRestrictionDto' })

export type UpdateAgeRestrictionDto = z.infer<typeof UpdateAgeRestrictionDtoSchema>

export const UpdateChapterDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    genres: z.array(GenreTagDtoSchema).nullable().exactOptional(),
    tags: z.array(TagDtoSchema).nullable().exactOptional(),
    writers: z.array(PersonDtoSchema).nullable().exactOptional(),
    coverArtists: z.array(PersonDtoSchema).nullable().exactOptional(),
    publishers: z.array(PersonDtoSchema).nullable().exactOptional(),
    characters: z.array(PersonDtoSchema).nullable().exactOptional(),
    pencillers: z.array(PersonDtoSchema).nullable().exactOptional(),
    inkers: z.array(PersonDtoSchema).nullable().exactOptional(),
    imprints: z.array(PersonDtoSchema).nullable().exactOptional(),
    colorists: z.array(PersonDtoSchema).nullable().exactOptional(),
    letterers: z.array(PersonDtoSchema).nullable().exactOptional(),
    editors: z.array(PersonDtoSchema).nullable().exactOptional(),
    translators: z.array(PersonDtoSchema).nullable().exactOptional(),
    teams: z.array(PersonDtoSchema).nullable().exactOptional(),
    locations: z.array(PersonDtoSchema).nullable().exactOptional(),
    ageRating: AgeRatingSchema.exactOptional(),
    language: z.string().nullable().exactOptional(),
    ageRatingLocked: z.boolean().exactOptional(),
    titleNameLocked: z.boolean().exactOptional(),
    genresLocked: z.boolean().exactOptional(),
    tagsLocked: z.boolean().exactOptional(),
    writerLocked: z.boolean().exactOptional(),
    characterLocked: z.boolean().exactOptional(),
    coloristLocked: z.boolean().exactOptional(),
    editorLocked: z.boolean().exactOptional(),
    inkerLocked: z.boolean().exactOptional(),
    imprintLocked: z.boolean().exactOptional(),
    lettererLocked: z.boolean().exactOptional(),
    pencillerLocked: z.boolean().exactOptional(),
    publisherLocked: z.boolean().exactOptional(),
    translatorLocked: z.boolean().exactOptional(),
    teamLocked: z.boolean().exactOptional(),
    locationLocked: z.boolean().exactOptional(),
    coverArtistLocked: z.boolean().exactOptional(),
    languageLocked: z.boolean().exactOptional(),
    summaryLocked: z.boolean().exactOptional(),
    isbnLocked: z.boolean().exactOptional(),
    releaseDateLocked: z.boolean().exactOptional(),
    sortOrder: z.float32().exactOptional(),
    sortOrderLocked: z.boolean().exactOptional(),
    webLinks: z.string().nullable().exactOptional(),
    isbn: z.string().nullable().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).exactOptional(),
    titleName: z.string().nullable().exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().nullable().exactOptional(),
    cbrId: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateChapterDto' })

export type UpdateChapterDto = z.infer<typeof UpdateChapterDtoSchema>

export const UpdateClientDeviceNameDtoSchema = z
  .strictObject({
    deviceId: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateClientDeviceNameDto' })

export type UpdateClientDeviceNameDto = z.infer<typeof UpdateClientDeviceNameDtoSchema>

export const UpdateDefaultThemeDtoSchema = z
  .strictObject({ themeId: z.int32().exactOptional() })
  .meta({ ref: 'UpdateDefaultThemeDto' })

export type UpdateDefaultThemeDto = z.infer<typeof UpdateDefaultThemeDtoSchema>

export const UpdateEmailDeviceDtoSchema = z
  .strictObject({
    id: z.int32(),
    name: z.string().min(1),
    platform: EmailDevicePlatformSchema,
    emailAddress: z.string().min(1),
  })
  .meta({ ref: 'UpdateEmailDeviceDto' })

export type UpdateEmailDeviceDto = z.infer<typeof UpdateEmailDeviceDtoSchema>

export const UpdateEmailDtoSchema = z
  .strictObject({
    email: z.string().nullable().exactOptional(),
    password: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateEmailDto' })

export type UpdateEmailDto = z.infer<typeof UpdateEmailDtoSchema>

export const UpdateKepubifyDtoSchema = z
  .strictObject({ enabled: z.boolean().exactOptional() })
  .meta({ ref: 'UpdateKepubifyDto' })

export type UpdateKepubifyDto = z.infer<typeof UpdateKepubifyDtoSchema>

export const UpdateLibraryDtoSchema = z
  .strictObject({
    id: z.int32(),
    name: z.string().min(1),
    type: LibraryTypeSchema,
    folders: z.array(z.string()),
    folderWatchMode: FolderWatchModeSchema.exactOptional(),
    includeInDashboard: z.boolean(),
    includeInSearch: z.boolean(),
    manageCollections: z.boolean(),
    manageReadingLists: z.boolean(),
    allowScrobbling: z.boolean(),
    allowMetadataMatching: z.boolean(),
    enableMetadata: z.boolean(),
    removePrefixForSortName: z.boolean(),
    inheritWebLinksFromFirstChapter: z.boolean(),
    defaultLanguage: z.string().nullable().exactOptional(),
    metadataProvider: MetadataProviderSchema.exactOptional(),
    fileGroupTypes: z.array(FileTypeGroupSchema),
    excludePatterns: z.array(z.string()),
  })
  .meta({ ref: 'UpdateLibraryDto' })

export type UpdateLibraryDto = z.infer<typeof UpdateLibraryDtoSchema>

export const UpdateLibraryForUserDtoSchema = z
  .strictObject({
    username: z.string().nullable(),
    selectedLibraries: z.array(LibraryDtoSchema).nullable(),
  })
  .meta({ ref: 'UpdateLibraryForUserDto' })

export type UpdateLibraryForUserDto = z.infer<typeof UpdateLibraryForUserDtoSchema>

export const UpdateLicenseDtoSchema = z
  .strictObject({
    license: z.string().nullable(),
    email: z.string().nullable(),
    discordId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateLicenseDto' })

export type UpdateLicenseDto = z.infer<typeof UpdateLicenseDtoSchema>

export const UpdateNotificationDtoSchema = z
  .strictObject({
    currentVersion: z.string().nullable(),
    updateVersion: z.string().nullable(),
    updateBody: z.string().nullable(),
    updateTitle: z.string().nullable(),
    updateUrl: z.string().nullable(),
    isDocker: z.boolean().exactOptional(),
    isPrerelease: z.boolean().exactOptional(),
    publishDate: z.string().nullable(),
    isOnNightlyInRelease: z.boolean().exactOptional(),
    isReleaseNewer: z.boolean().exactOptional(),
    isReleaseEqual: z.boolean().exactOptional(),
    added: z.array(z.string()).nullable().exactOptional(),
    removed: z.array(z.string()).nullable().exactOptional(),
    changed: z.array(z.string()).nullable().exactOptional(),
    fixed: z.array(z.string()).nullable().exactOptional(),
    theme: z.array(z.string()).nullable().exactOptional(),
    developer: z.array(z.string()).nullable().exactOptional(),
    api: z.array(z.string()).nullable().exactOptional(),
    featureRequests: z.array(z.string()).nullable().exactOptional(),
    knownIssues: z.array(z.string()).nullable().exactOptional(),
    blogPart: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateNotificationDto' })

export type UpdateNotificationDto = z.infer<typeof UpdateNotificationDtoSchema>

export const UpdatePersonDtoSchema = z
  .strictObject({
    id: z.int32(),
    coverImageLocked: z.boolean(),
    name: z.string().min(1),
    aliases: z.array(z.string()).nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    hardcoverId: z.string().nullable().exactOptional(),
    asin: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdatePersonDto' })

export type UpdatePersonDto = z.infer<typeof UpdatePersonDtoSchema>

export const UpdateRatingDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    chapterId: z.int32().nullable().exactOptional(),
    userRating: z.float32().exactOptional(),
  })
  .meta({ ref: 'UpdateRatingDto' })

export type UpdateRatingDto = z.infer<typeof UpdateRatingDtoSchema>

export const UpdateReadingListByChapterDtoSchema = z
  .strictObject({
    chapterId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    readingListId: z.int32().exactOptional(),
  })
  .meta({ ref: 'UpdateReadingListByChapterDto' })

export type UpdateReadingListByChapterDto = z.infer<typeof UpdateReadingListByChapterDtoSchema>

export const UpdateReadingListByMultipleDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    readingListId: z.int32().exactOptional(),
    volumeIds: z.array(z.int32()).nullable().exactOptional(),
    chapterIds: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateReadingListByMultipleDto' })

export type UpdateReadingListByMultipleDto = z.infer<typeof UpdateReadingListByMultipleDtoSchema>

export const UpdateReadingListByMultipleSeriesDtoSchema = z
  .strictObject({
    readingListId: z.int32().exactOptional(),
    seriesIds: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateReadingListByMultipleSeriesDto' })

export type UpdateReadingListByMultipleSeriesDto = z.infer<
  typeof UpdateReadingListByMultipleSeriesDtoSchema
>

export const UpdateReadingListBySeriesDtoSchema = z
  .strictObject({ seriesId: z.int32().exactOptional(), readingListId: z.int32().exactOptional() })
  .meta({ ref: 'UpdateReadingListBySeriesDto' })

export type UpdateReadingListBySeriesDto = z.infer<typeof UpdateReadingListBySeriesDtoSchema>

export const UpdateReadingListByVolumeDtoSchema = z
  .strictObject({
    volumeId: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    readingListId: z.int32().exactOptional(),
  })
  .meta({ ref: 'UpdateReadingListByVolumeDto' })

export type UpdateReadingListByVolumeDto = z.infer<typeof UpdateReadingListByVolumeDtoSchema>

export const UpdateReadingListDtoSchema = z
  .strictObject({
    readingListId: z.int32(),
    title: z.string().nullable().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    promoted: z.boolean().exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    startingMonth: z.int32().exactOptional(),
    startingYear: z.int32().exactOptional(),
    endingMonth: z.int32().exactOptional(),
    endingYear: z.int32().exactOptional(),
    tags: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateReadingListDto' })

export type UpdateReadingListDto = z.infer<typeof UpdateReadingListDtoSchema>

export const UpdateReadingListPositionSchema = z
  .strictObject({
    readingListId: z.int32(),
    readingListItemId: z.int32(),
    fromPosition: z.int32().exactOptional(),
    toPosition: z.int32(),
  })
  .meta({ ref: 'UpdateReadingListPosition' })

export type UpdateReadingListPosition = z.infer<typeof UpdateReadingListPositionSchema>

export const UpdateRelatedSeriesDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    adaptations: z.array(z.int32()).nullable().exactOptional(),
    characters: z.array(z.int32()).nullable().exactOptional(),
    contains: z.array(z.int32()).nullable().exactOptional(),
    others: z.array(z.int32()).nullable().exactOptional(),
    prequels: z.array(z.int32()).nullable().exactOptional(),
    sequels: z.array(z.int32()).nullable().exactOptional(),
    sideStories: z.array(z.int32()).nullable().exactOptional(),
    spinOffs: z.array(z.int32()).nullable().exactOptional(),
    alternativeSettings: z.array(z.int32()).nullable().exactOptional(),
    alternativeVersions: z.array(z.int32()).nullable().exactOptional(),
    doujinshis: z.array(z.int32()).nullable().exactOptional(),
    editions: z.array(z.int32()).nullable().exactOptional(),
    annuals: z.array(z.int32()).nullable().exactOptional(),
    cameos: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateRelatedSeriesDto' })

export type UpdateRelatedSeriesDto = z.infer<typeof UpdateRelatedSeriesDtoSchema>

export const UpdateRemapRuleDtoSchema = z
  .strictObject({
    cblSeriesName: z.string().nullable().exactOptional(),
    seriesId: z.int32().nullable().exactOptional(),
    volumeId: z.int32().nullable().exactOptional(),
    chapterId: z.int32().nullable().exactOptional(),
    cblVolume: z.string().nullable().exactOptional(),
    cblNumber: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateRemapRuleDto' })

export type UpdateRemapRuleDto = z.infer<typeof UpdateRemapRuleDtoSchema>

export const UpdateScrobbleProviderDtoSchema = z
  .strictObject({
    provider: ScrobbleProviderSchema,
    userName: z.string().nullable().exactOptional(),
    authenticationToken: z.string().nullable().exactOptional(),
    refreshToken: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateScrobbleProviderDto' })

export type UpdateScrobbleProviderDto = z.infer<typeof UpdateScrobbleProviderDtoSchema>

export const UpdateSeriesDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    localizedName: z.string().nullable().exactOptional(),
    sortName: z.string().nullable().exactOptional(),
    coverImageLocked: z.boolean().exactOptional(),
    nameLocked: z.boolean().exactOptional(),
    sortNameLocked: z.boolean().exactOptional(),
    localizedNameLocked: z.boolean().exactOptional(),
    metadataProviderOverride: MetadataProviderSchema.exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().nullable().exactOptional(),
    cbrId: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateSeriesDto' })

export type UpdateSeriesDto = z.infer<typeof UpdateSeriesDtoSchema>

export const UpdateSeriesForTagDtoSchema = z
  .strictObject({
    tag: AppUserCollectionDtoSchema.exactOptional(),
    seriesIdsToRemove: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateSeriesForTagDto' })

export type UpdateSeriesForTagDto = z.infer<typeof UpdateSeriesForTagDtoSchema>

export const UpdateSeriesMetadataDtoSchema = z
  .strictObject({ seriesMetadata: SeriesMetadataDtoSchema.exactOptional() })
  .meta({ ref: 'UpdateSeriesMetadataDto' })

export type UpdateSeriesMetadataDto = z.infer<typeof UpdateSeriesMetadataDtoSchema>

export const UpdateStreamPositionDtoSchema = z
  .strictObject({
    streamName: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    fromPosition: z.int32().exactOptional(),
    toPosition: z.int32().exactOptional(),
    positionIncludesInvisible: z.boolean().exactOptional(),
  })
  .meta({ ref: 'UpdateStreamPositionDto' })

export type UpdateStreamPositionDto = z.infer<typeof UpdateStreamPositionDtoSchema>

export const UpdateUserDtoSchema = z
  .strictObject({
    userId: z.int32().exactOptional(),
    username: z.string().nullable().exactOptional(),
    roles: z.array(z.string()).nullable().exactOptional(),
    libraries: z.array(z.int32()).nullable().exactOptional(),
    ageRestriction: AgeRestrictionDtoSchema.exactOptional(),
    email: z.string().nullable().exactOptional(),
    identityProvider: IdentityProviderSchema.exactOptional(),
  })
  .meta({ ref: 'UpdateUserDto' })

export type UpdateUserDto = z.infer<typeof UpdateUserDtoSchema>

export const UpdateUserReviewDtoSchema = z
  .strictObject({
    seriesId: z.int32().exactOptional(),
    chapterId: z.int32().nullable().exactOptional(),
    body: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateUserReviewDto' })

export type UpdateUserReviewDto = z.infer<typeof UpdateUserReviewDtoSchema>

export const UpdateUsernameRequestDtoSchema = z
  .strictObject({ username: z.string().nullable() })
  .meta({ ref: 'UpdateUsernameRequestDto' })

export type UpdateUsernameRequestDto = z.infer<typeof UpdateUsernameRequestDtoSchema>

export const UpdateVolumeDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    aniListId: z.int32().nullable().exactOptional(),
    malId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    hardcoverId: z.int32().nullable().exactOptional(),
    metronId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    comicVineId: z.string().nullable().exactOptional(),
    mangaBakaId: z.int32().nullable().exactOptional(),
    cbrId: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateVolumeDto' })

export type UpdateVolumeDto = z.infer<typeof UpdateVolumeDtoSchema>

export const UpdateWantToReadDtoSchema = z
  .strictObject({ seriesIds: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'UpdateWantToReadDto' })

export type UpdateWantToReadDto = z.infer<typeof UpdateWantToReadDtoSchema>

export const UploadCoverFileDtoSchema = z
  .strictObject({
    id: z.int32(),
    url: z.string().nullable().exactOptional(),
    fileName: z.string().nullable().exactOptional(),
    lockCover: z.boolean().exactOptional(),
  })
  .meta({ ref: 'UploadCoverFileDto' })

export type UploadCoverFileDto = z.infer<typeof UploadCoverFileDtoSchema>

export const UploadUrlDtoSchema = z
  .strictObject({ url: z.string().min(1) })
  .meta({ ref: 'UploadUrlDto' })

export type UploadUrlDto = z.infer<typeof UploadUrlDtoSchema>

export const UserPreferencesDtoSchema = z
  .strictObject({
    theme: SiteThemeDtoSchema,
    globalPageLayoutMode: PageLayoutModeSchema.exactOptional(),
    blurUnreadSummaries: z.boolean(),
    promptForDownloadSize: z.boolean(),
    noTransitions: z.boolean(),
    collapseSeriesRelationships: z.boolean(),
    locale: z.string().min(1),
    colorScapeEnabled: z.boolean(),
    dataSaver: z.boolean(),
    promptForRereadsAfter: z.int32(),
    onDeckProgressDays: z.int32(),
    onDeckUpdateDays: z.int32(),
    customKeyBinds: z.strictObject({
      NavigateToSettings: z.array(KeyBindSchema).exactOptional(),
      OpenSearch: z.array(KeyBindSchema).exactOptional(),
      NavigateToScrobbling: z.array(KeyBindSchema).exactOptional(),
      ToggleFullScreen: z.array(KeyBindSchema).exactOptional(),
      BookmarkPage: z.array(KeyBindSchema).exactOptional(),
      OpenHelp: z.array(KeyBindSchema).exactOptional(),
      GoTo: z.array(KeyBindSchema).exactOptional(),
      ToggleMenu: z.array(KeyBindSchema).exactOptional(),
      PageLeft: z.array(KeyBindSchema).exactOptional(),
      PageRight: z.array(KeyBindSchema).exactOptional(),
      Escape: z.array(KeyBindSchema).exactOptional(),
      PageUp: z.array(KeyBindSchema).exactOptional(),
      PageDown: z.array(KeyBindSchema).exactOptional(),
      OffsetDoublePage: z.array(KeyBindSchema).exactOptional(),
      NextChapter: z.array(KeyBindSchema).exactOptional(),
      PreviousChapter: z.array(KeyBindSchema).exactOptional(),
      FirstPage: z.array(KeyBindSchema).exactOptional(),
      LastPage: z.array(KeyBindSchema).exactOptional(),
      NavigateHome: z.array(KeyBindSchema).exactOptional(),
      OpenEventWidget: z.array(KeyBindSchema).exactOptional(),
    }),
    aniListScrobblingEnabled: z.boolean().exactOptional(),
    wantToReadSync: z.boolean().exactOptional(),
    bookReaderHighlightSlots: z.array(HighlightSlotSchema),
    socialPreferences: AppUserSocialPreferencesSchema,
    opdsPreferences: AppUserOpdsPreferencesSchema,
    koboSyncPreferences: AppUserKoboSyncPreferencesSchema,
  })
  .meta({ ref: 'UserPreferencesDto' })

export type UserPreferencesDto = z.infer<typeof UserPreferencesDtoSchema>

export const UserDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    oidcId: z.string().nullable().exactOptional(),
    username: z.string().nullable().exactOptional(),
    email: z.string().nullable().exactOptional(),
    roles: z.array(z.string()).nullable().exactOptional(),
    token: z.string().nullable().exactOptional(),
    refreshToken: z.string().nullable().exactOptional(),
    apiKey: z.string().nullable().exactOptional(),
    preferences: UserPreferencesDtoSchema.exactOptional(),
    ageRestriction: AgeRestrictionDtoSchema.exactOptional(),
    kavitaVersion: z.string().nullable().exactOptional(),
    identityProvider: IdentityProviderSchema.exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    authKeys: z.array(AuthKeyDtoSchema).nullable().exactOptional(),
    hasCoverImage: z.boolean().exactOptional(),
  })
  .meta({ ref: 'UserDto' })

export type UserDto = z.infer<typeof UserDtoSchema>

export const UserParamsSchema = z
  .strictObject({ pageNumber: z.int32().exactOptional(), pageSize: z.int32().exactOptional() })
  .meta({ ref: 'UserParams' })

export type UserParams = z.infer<typeof UserParamsSchema>

export const UserRatingAndReviewDtoSchema = z
  .strictObject({
    rating: z.float32().exactOptional(),
    review: z.string().nullable().exactOptional(),
    hasBeenRated: z.boolean().exactOptional(),
  })
  .meta({ ref: 'UserRatingAndReviewDto' })

export type UserRatingAndReviewDto = z.infer<typeof UserRatingAndReviewDtoSchema>

export const UserReadStatisticsSchema = z
  .strictObject({
    totalPagesRead: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalWordsRead: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    timeSpentReading: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    lastActiveUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    avgHoursPerWeekSpentReading: z.number().exactOptional(),
  })
  .meta({ ref: 'UserReadStatistics' })

export type UserReadStatistics = z.infer<typeof UserReadStatisticsSchema>

export const WritingStyleSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'Members:\n- `0` — Horizontal\n- `1` — Vertical' })
  .meta({ ref: 'WritingStyle' })

export type WritingStyle = z.infer<typeof WritingStyleSchema>

export const UserReadingProfileDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    userId: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    kind: ReadingProfileKindSchema.exactOptional(),
    deviceIds: z.array(z.int32()).nullable().exactOptional(),
    seriesIds: z.array(z.int32()).nullable().exactOptional(),
    libraryIds: z.array(z.int32()).nullable().exactOptional(),
    readingDirection: ReadingDirectionSchema,
    scalingOption: ScalingOptionSchema,
    pageSplitOption: PageSplitOptionSchema,
    readerMode: ReaderModeSchema,
    autoCloseMenu: z.boolean(),
    showScreenHints: z.boolean(),
    emulateBook: z.boolean(),
    layoutMode: LayoutModeSchema,
    backgroundColor: z.string().min(1),
    swipeToPaginate: z.boolean(),
    allowAutomaticWebtoonReaderDetection: z.boolean(),
    widthOverride: z.int32().nullable().exactOptional(),
    disableWidthOverride: BreakPointSchema.exactOptional(),
    bookReaderMargin: z.int32(),
    bookReaderLineSpacing: z.int32(),
    bookReaderFontSize: z.int32(),
    bookReaderFontFamily: z.string().min(1),
    bookReaderTapToPaginate: z.boolean(),
    bookReaderReadingDirection: ReadingDirectionSchema,
    bookReaderWritingStyle: WritingStyleSchema,
    bookReaderThemeName: z.string().min(1),
    bookReaderLayoutMode: BookPageLayoutModeSchema,
    bookReaderImmersiveMode: z.boolean(),
    bookReaderDisableBookmarkIcon: z.boolean(),
    pdfTheme: PdfThemeSchema,
    pdfScrollMode: PdfScrollModeSchema,
    pdfSpreadMode: PdfSpreadModeSchema,
  })
  .meta({ ref: 'UserReadingProfileDto' })

export type UserReadingProfileDto = z.infer<typeof UserReadingProfileDtoSchema>

export const UserReviewExtendedDtoSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    body: z.string().nullable().exactOptional(),
    seriesId: z.int32().exactOptional(),
    chapterId: z.int32().nullable().exactOptional(),
    libraryId: z.int32().exactOptional(),
    username: z.string().nullable().exactOptional(),
    rating: z.float32().exactOptional(),
    series: SeriesDtoSchema.exactOptional(),
    chapter: ChapterDtoSchema.exactOptional(),
    createdUtc: z.iso.datetime({ offset: true }).exactOptional(),
    writers: z.array(PersonDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'UserReviewExtendedDto' })

export type UserReviewExtendedDto = z.infer<typeof UserReviewExtendedDtoSchema>

export const UserTokenInfoDtoSchema = z
  .strictObject({
    userId: z.int32().exactOptional(),
    username: z.string().nullable().exactOptional(),
    tokens: z.array(TokenValidityInfoDtoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'UserTokenInfoDto' })

export type UserTokenInfoDto = z.infer<typeof UserTokenInfoDtoSchema>

export const YearMonthGroupingDtoSchema = z
  .strictObject({ year: z.int32().exactOptional(), month: z.int32().exactOptional() })
  .meta({ ref: 'YearMonthGroupingDto' })

export type YearMonthGroupingDto = z.infer<typeof YearMonthGroupingDtoSchema>

export const YearMonthGroupingDtoStatCountSchema = z
  .strictObject({
    value: YearMonthGroupingDtoSchema.exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'YearMonthGroupingDtoStatCount' })

export type YearMonthGroupingDtoStatCount = z.infer<typeof YearMonthGroupingDtoStatCountSchema>

export const AuthKeySecurityScheme = {
  type: 'apiKey',
  description: 'Auth Key authentication. Enter your Auth key from your user settings',
  name: 'x-api-key',
  in: 'header',
}
