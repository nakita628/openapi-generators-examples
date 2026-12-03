import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ALMediaTitleSchema = type({
  'englishTitle?': 'string | null',
  'romajiTitle?': 'string | null',
  'nativeTitle?': 'string | null',
  'preferredTitle?': 'string | null',
  '+': 'reject',
})

export type ALMediaTitle = typeof ALMediaTitleSchema.infer

export const MessageEventPrioritySchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
)

export type MessageEventPriority = typeof MessageEventPrioritySchema.infer

export const SignalRMessageDtoSchema = type({
  'body?': 'unknown',
  name: 'string | null',
  'title?': 'string | null',
  'subTitle?': 'string | null',
  'eventType?': 'string | null',
  'progress?': 'string | null',
  'eventTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'priority?': MessageEventPrioritySchema,
  'code?': 'string | null',
  'correlationId?': 'string | null',
  '+': 'reject',
})

export type SignalRMessageDto = typeof SignalRMessageDtoSchema.infer

export const ScheduledScanDtoSchema = type({
  jobId: 'string | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'runAtUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ScheduledScanDto = typeof ScheduledScanDtoSchema.infer

export const ScheduledFolderScanDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'fromFolderWatcher?': 'boolean',
  'runAtUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  folders: 'string[] | null',
  'folderCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ScheduledFolderScanDto = typeof ScheduledFolderScanDtoSchema.infer

export const UpcomingTaskDtoSchema = type({
  taskId: 'string | null',
  cron: 'string | null',
  'nextRunUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type UpcomingTaskDto = typeof UpcomingTaskDtoSchema.infer

export const MediaErrorReasonSchema = type
  .enumerated(0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13)
  .describe(
    'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
  )

export type MediaErrorReason = typeof MediaErrorReasonSchema.infer

export const ScanIssueSummaryItemDtoSchema = type({
  'filePath?': 'string | null',
  'reason?': MediaErrorReasonSchema,
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seriesName?': 'string | null',
  '+': 'reject',
})

export type ScanIssueSummaryItemDto = typeof ScanIssueSummaryItemDtoSchema.infer

export const LibraryScanEndedEventBodyDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryName?': 'string | null',
  'seriesAdded?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesRemoved?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesFailed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chaptersAdded?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chaptersUpdated?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chaptersRemoved?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'problemFiles?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'newProblemFiles?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'recentProblemFiles?': type(type(ScanIssueSummaryItemDtoSchema).array()).or('null'),
  'endsJob?': 'boolean',
  '+': 'reject',
})

export type LibraryScanEndedEventBodyDto = typeof LibraryScanEndedEventBodyDtoSchema.infer

export const RecentJobDtoSchema = type({
  correlationId: 'string | null',
  'startedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'steps?': type(type(SignalRMessageDtoSchema).array()).or('null'),
  'completed?': 'boolean',
  'scanSummaries?': type(type(LibraryScanEndedEventBodyDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type RecentJobDto = typeof RecentJobDtoSchema.infer

export const ActivitySnapshotDtoSchema = type({
  'bootId?': 'string.uuid',
  'startedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'running?': type(type(SignalRMessageDtoSchema).array()).or('null'),
  'scheduled?': type(type(ScheduledScanDtoSchema).array()).or('null'),
  'scheduledTotal?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'scheduledFolderScans?': type(type(ScheduledFolderScanDtoSchema).array()).or('null'),
  'upcoming?': type(type(UpcomingTaskDtoSchema).array()).or('null'),
  'recentJobs?': type(type(RecentJobDtoSchema).array()).or('null'),
  'recentEntries?': type(type(SignalRMessageDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type ActivitySnapshotDto = typeof ActivitySnapshotDtoSchema.infer

export const AgeRatingSchema = type
  .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, -1)
  .describe(
    'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
  )

export type AgeRating = typeof AgeRatingSchema.infer

export const AgeRatingDtoSchema = type({
  'value?': AgeRatingSchema,
  title: 'string | null',
  '+': 'reject',
})

export type AgeRatingDto = typeof AgeRatingDtoSchema.infer

export const AgeRestrictionDtoSchema = type({
  ageRating: AgeRatingSchema,
  includeUnknowns: 'boolean',
  '+': 'reject',
})

export type AgeRestrictionDto = typeof AgeRestrictionDtoSchema.infer

export const AnnotationDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  xPath: 'string | null',
  'endingXPath?': 'string | null',
  'selectedText?': 'string | null',
  'comment?': 'string | null',
  'commentHtml?': 'string | null',
  'commentPlainText?': 'string | null',
  'chapterTitle?': 'string | null',
  'context?': 'string | null',
  'highlightCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'containsSpoiler?': 'boolean',
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'selectedSlotIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'likes?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'seriesName?': 'string | null',
  'libraryName?': 'string | null',
  chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  volumeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  libraryId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ownerUserId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ownerUsername?': 'string | null',
  'ageRating?': AgeRatingSchema,
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastModifiedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type AnnotationDto = typeof AnnotationDtoSchema.infer

export const FilterComparisonSchema = type
  .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17)
  .describe(
    'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
  )

export type FilterComparison = typeof FilterComparisonSchema.infer

export const AnnotationFilterFieldSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9').describe(
  'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
)

export type AnnotationFilterField = typeof AnnotationFilterFieldSchema.infer

export const AnnotationFilterStatementDtoSchema = type({
  'comparison?': FilterComparisonSchema,
  'field?': AnnotationFilterFieldSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type AnnotationFilterStatementDto = typeof AnnotationFilterStatementDtoSchema.infer

export const FilterCombinationSchema = type('0 | 1').describe('Members:\n- `0` — Or\n- `1` — And')

export type FilterCombination = typeof FilterCombinationSchema.infer

export const AnnotationSortFieldSchema = type('1 | 2 | 3 | 4').describe(
  'Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color',
)

export type AnnotationSortField = typeof AnnotationSortFieldSchema.infer

export const AnnotationSortOptionDtoSchema = type({
  'sortField?': AnnotationSortFieldSchema,
  'isAscending?': 'boolean',
  '+': 'reject',
})

export type AnnotationSortOptionDto = typeof AnnotationSortOptionDtoSchema.infer

export const FilterEntityTypeSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
)

export type FilterEntityType = typeof FilterEntityTypeSchema.infer

export const AnnotationFilterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'statements?': type(type(AnnotationFilterStatementDtoSchema).array()).or('null'),
  'combination?': FilterCombinationSchema,
  'sortOptions?': AnnotationSortOptionDtoSchema,
  'entityType?': FilterEntityTypeSchema,
  'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AnnotationFilterDto = typeof AnnotationFilterDtoSchema.infer

export const KavitaPlusApiNameSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8').describe(
  'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
)

export type KavitaPlusApiName = typeof KavitaPlusApiNameSchema.infer

export const DailyBucketDtoSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type DailyBucketDto = typeof DailyBucketDtoSchema.infer

export const ApiUsageDtoSchema = type({
  'apiName?': KavitaPlusApiNameSchema,
  'lifetimeCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last30DaysCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dailyBuckets?': type(type(DailyBucketDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type ApiUsageDto = typeof ApiUsageDtoSchema.infer

export const ScrobbleProviderSchema = type('0 | 1 | 2 | 4 | 5 | 6').describe(
  'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
)

export type ScrobbleProvider = typeof ScrobbleProviderSchema.infer

export const AppUserCollectionDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'summary?': 'string | null',
  'promoted?': 'boolean',
  'ageRating?': AgeRatingSchema,
  'itemCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'owner?': 'string | null',
  'lastSyncUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'source?': ScrobbleProviderSchema,
  'sourceUrl?': 'string | null',
  'totalSourceCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'missingSeriesFromSource?': 'string | null',
  'hasCoverImage?': 'boolean',
  'coverImageLocked?': 'boolean',
  '+': 'reject',
})

export type AppUserCollectionDto = typeof AppUserCollectionDtoSchema.infer

export const AppUserKoboSyncPreferencesSchema = type({
  'syncItemLimit?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 25 & number.integer <= 100',
  'forwardToKoboStore?': 'boolean',
  'librarySyncEnabled?': 'boolean',
  'syncLibraries?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'readingListSyncEnabled?': 'boolean',
  'syncReadingLists?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'collectionSyncEnabled?': 'boolean',
  'syncCollections?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'managedCollection?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hasManagedCollection?': 'boolean',
  '+': 'reject',
})

export type AppUserKoboSyncPreferences = typeof AppUserKoboSyncPreferencesSchema.infer

export const AppUserOpdsPreferencesSchema = type({
  'embedProgressIndicator?': 'boolean',
  'includeContinueFrom?': 'boolean',
  '+': 'reject',
})

export type AppUserOpdsPreferences = typeof AppUserOpdsPreferencesSchema.infer

export const AppUserSocialPreferencesSchema = type({
  'shareReviews?': 'boolean',
  'shareAnnotations?': 'boolean',
  'viewOtherAnnotations?': 'boolean',
  'socialLibraries?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'socialMaxAgeRating?': AgeRatingSchema,
  'socialIncludeUnknowns?': 'boolean',
  'shareProfile?': 'boolean',
  '+': 'reject',
})

export type AppUserSocialPreferences = typeof AppUserSocialPreferencesSchema.infer

export const AuditLogMatchExternalIdsParamsDtoSchema = type({
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'malId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mangaBakaId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mangaBakaEditionId?': 'string | null',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AuditLogMatchExternalIdsParamsDto = typeof AuditLogMatchExternalIdsParamsDtoSchema.infer

export const AuditStatusSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info',
)

export type AuditStatus = typeof AuditStatusSchema.infer

export const AuditSubjectTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5').describe(
  'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
)

export type AuditSubjectType = typeof AuditSubjectTypeSchema.infer

export const AuthKeyProviderSchema = type('0 | 1').describe(
  'Members:\n- `0` — User\n- `1` — System',
)

export type AuthKeyProvider = typeof AuthKeyProviderSchema.infer

export const AuthKeyDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  key: 'string | null',
  name: 'string | null',
  'createdAtUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAtUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastAccessedAtUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'provider?': AuthKeyProviderSchema,
  '+': 'reject',
})

export type AuthKeyDto = typeof AuthKeyDtoSchema.infer

export const AuthKeyExpiresAtDtoSchema = type({
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type AuthKeyExpiresAtDto = typeof AuthKeyExpiresAtDtoSchema.infer

export const AuthenticationTypeSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
)

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const AuthorChapterDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
})

export type AuthorChapterDto = typeof AuthorChapterDtoSchema.infer

export const AuthorityValidationDtoSchema = type({ 'authority?': 'string | null', '+': 'reject' })

export type AuthorityValidationDto = typeof AuthorityValidationDtoSchema.infer

export const AuthorityValidationResultSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
)

export type AuthorityValidationResult = typeof AuthorityValidationResultSchema.infer

export const BookChapterItemSchema = scope({
  BookChapterItemSchema: {
    'title?': 'string | null',
    'part?': 'string | null',
    'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'children?': 'BookChapterItemSchema[] | null',
    '+': 'reject',
  },
}).export().BookChapterItemSchema

export type BookChapterItem = typeof BookChapterItemSchema.infer

export const MangaFormatSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
)

export type MangaFormat = typeof MangaFormatSchema.infer

export const PublicationStatusSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
)

export type PublicationStatus = typeof PublicationStatusSchema.infer

export const BookInfoDtoSchema = type({
  'bookTitle?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesFormat?': MangaFormatSchema,
  'seriesName?': 'string | null',
  'chapterNumber?': 'string | null',
  'volumeNumber?': 'string | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSpecial?': 'boolean',
  'chapterTitle?': 'string | null',
  'seriesPublicationStatus?': PublicationStatusSchema,
  '+': 'reject',
})

export type BookInfoDto = typeof BookInfoDtoSchema.infer

export const BookPageLayoutModeSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)',
)

export type BookPageLayoutMode = typeof BookPageLayoutModeSchema.infer

export const MetadataProviderSchema = type('2 | 3 | 4').describe(
  'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
)

export type MetadataProvider = typeof MetadataProviderSchema.infer

export const SeriesDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'originalName?': 'string | null',
  'localizedName?': 'string | null',
  'sortName?': 'string | null',
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'coverImageLocked?': 'boolean',
  'lastChapterAdded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastChapterAddedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userRating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'hasUserRated?': 'boolean',
  'totalReads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latestReadDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'format?': MangaFormatSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'sortNameLocked?': 'boolean',
  'localizedNameLocked?': 'boolean',
  'nameLocked?': 'boolean',
  'wordCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryName?': 'string | null',
  'minHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'avgHoursToRead?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'folderPath?': 'string | null',
  'lowestFolderPath?': 'string | null',
  'lastFolderScanned?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasCoverImage?': 'boolean',
  'dontMatch?': 'boolean',
  'isBlacklisted?': 'boolean',
  'isStandAlone?': 'boolean',
  'metadataProviderOverride?': MetadataProviderSchema,
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'malId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metronId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mangaBakaEditionId?': 'string | null',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesDto = typeof SeriesDtoSchema.infer

export const BookmarkDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  volumeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imageOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'xPath?': 'string | null',
  'series?': SeriesDtoSchema,
  'chapterTitle?': 'string | null',
  '+': 'reject',
})

export type BookmarkDto = typeof BookmarkDtoSchema.infer

export const LibraryTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5').describe(
  'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
)

export type LibraryType = typeof LibraryTypeSchema.infer

export const FileDimensionDtoSchema = type({
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fileName?': 'string | null',
  'isWide?': 'boolean',
  '+': 'reject',
})

export type FileDimensionDto = typeof FileDimensionDtoSchema.infer

export const BookmarkInfoDtoSchema = type({
  'seriesName?': 'string | null',
  'seriesFormat?': MangaFormatSchema,
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryType?': LibraryTypeSchema,
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageDimensions?': type(type(FileDimensionDtoSchema).array()).or('null'),
  'doublePairs?': type(
    type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  ).or('null'),
  '+': 'reject',
})

export type BookmarkInfoDto = typeof BookmarkInfoDtoSchema.infer

export const BookmarkSearchResultDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesName?': 'string | null',
  'localizedSeriesName?': 'string | null',
  '+': 'reject',
})

export type BookmarkSearchResultDto = typeof BookmarkSearchResultDtoSchema.infer

export const BreakPointSchema = type('0 | 768 | 1280 | 1440').describe(
  'Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop',
)

export type BreakPoint = typeof BreakPointSchema.infer

export const BrowseGenreDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  'seriesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BrowseGenreDto = typeof BrowseGenreDtoSchema.infer

export const PersonRoleSchema = type
  .enumerated(3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15)
  .describe(
    'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
  )

export type PersonRole = typeof PersonRoleSchema.infer

export const BrowsePersonDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  'hasCoverImage?': 'boolean',
  'coverImageLocked?': 'boolean',
  'aliases?': 'string[] | null',
  'description?': 'string | null',
  'asin?': 'string | null',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'malId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hardcoverId?': 'string | null',
  'webLinks?': 'string[] | null',
  'roles?': type(type(PersonRoleSchema).array()).or('null'),
  'seriesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BrowsePersonDto = typeof BrowsePersonDtoSchema.infer

export const BrowseTagDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  'seriesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BrowseTagDto = typeof BrowseTagDtoSchema.infer

export const BulkActionDtoSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'force?': 'boolean | null',
  '+': 'reject',
})

export type BulkActionDto = typeof BulkActionDtoSchema.infer

export const BulkChapterSizeRequestSchema = type({
  'chapterIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type BulkChapterSizeRequest = typeof BulkChapterSizeRequestSchema.infer

export const BulkReadingListSizeRequestSchema = type({
  'readingListIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type BulkReadingListSizeRequest = typeof BulkReadingListSizeRequestSchema.infer

export const BulkRemoveBookmarkForSeriesDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type BulkRemoveBookmarkForSeriesDto = typeof BulkRemoveBookmarkForSeriesDtoSchema.infer

export const BulkSeriesSizeRequestSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type BulkSeriesSizeRequest = typeof BulkSeriesSizeRequestSchema.infer

export const BulkSetSeriesProfilesSchema = type({
  'profileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type BulkSetSeriesProfiles = typeof BulkSetSeriesProfilesSchema.infer

export const BulkUpdateSideNavStreamVisibilityDtoSchema = type({
  ids: type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  visibility: 'boolean',
  '+': 'reject',
})

export type BulkUpdateSideNavStreamVisibilityDto =
  typeof BulkUpdateSideNavStreamVisibilityDtoSchema.infer

export const BulkVolumeSizeRequestSchema = type({
  'volumeIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type BulkVolumeSizeRequest = typeof BulkVolumeSizeRequestSchema.infer

export const CancelKavitaPlusLicenseDtoSchema = type({
  email: 'string | null',
  'comment?': 'string | null',
  '+': 'reject',
})

export type CancelKavitaPlusLicenseDto = typeof CancelKavitaPlusLicenseDtoSchema.infer

export const CblImportReasonSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9').describe(
  'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
)

export type CblImportReason = typeof CblImportReasonSchema.infer

export const CblMatchTierSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | -1').describe(
  'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
)

export type CblMatchTier = typeof CblMatchTierSchema.infer

export const CblSeriesCandidateSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesName?': 'string | null',
  '+': 'reject',
})

export type CblSeriesCandidate = typeof CblSeriesCandidateSchema.infer

export const CblBookResultSchema = type({
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'series?': 'string | null',
  'volume?': 'string | null',
  'number?': 'string | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readingListName?': 'string | null',
  'reason?': CblImportReasonSchema,
  'matchTier?': CblMatchTierSchema,
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterTitle?': 'string | null',
  'matchedSeriesName?': 'string | null',
  'libraryType?': LibraryTypeSchema,
  'chapterNumber?': 'string | null',
  'candidates?': type(type(CblSeriesCandidateSchema).array()).or('null'),
  '+': 'reject',
})

export type CblBookResult = typeof CblBookResultSchema.infer

export const CblItemDecisionSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CblItemDecision = typeof CblItemDecisionSchema.infer

export const CblImportDecisionsSchema = type({
  'itemResolutions?': type(type({ '[string]': CblItemDecisionSchema })).or('null'),
  'saveAsRemapRules?': 'boolean',
  '+': 'reject',
})

export type CblImportDecisions = typeof CblImportDecisionsSchema.infer

export const ReadingListProviderSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url',
)

export type ReadingListProvider = typeof ReadingListProviderSchema.infer

export const CblFinalizeRequestDtoSchema = type({
  'fileName?': 'string | null',
  'decisions?': CblImportDecisionsSchema,
  'provider?': ReadingListProviderSchema,
  'repoPath?': 'string | null',
  'downloadUrl?': 'string | null',
  'sha?': 'string | null',
  'promote?': 'boolean',
  '+': 'reject',
})

export type CblFinalizeRequestDto = typeof CblFinalizeRequestDtoSchema.infer

export const CblImportResultSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success',
)

export type CblImportResult = typeof CblImportResultSchema.infer

export const CblImportSummaryDtoSchema = type({
  'cblName?': 'string | null',
  'fileName?': 'string | null',
  'results?': type(type(CblBookResultSchema).array()).or('null'),
  'success?': CblImportResultSchema,
  'successfulInserts?': type(type(CblBookResultSchema).array()).or('null'),
  'isUpdate?': 'boolean',
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CblImportSummaryDto = typeof CblImportSummaryDtoSchema.infer

export const CblReValidateRequestDtoSchema = type({ 'fileName?': 'string | null', '+': 'reject' })

export type CblReValidateRequestDto = typeof CblReValidateRequestDtoSchema.infer

export const CblRemapRuleKindSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter',
)

export type CblRemapRuleKind = typeof CblRemapRuleKindSchema.infer

export const CblRepoItemDtoSchema = type({
  'name?': 'string | null',
  'path?': 'string | null',
  'isDirectory?': 'boolean',
  'sha?': 'string | null',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'downloadUrl?': 'string | null',
  'existingReadingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'alreadySynced?': 'boolean',
  '+': 'reject',
})

export type CblRepoItemDto = typeof CblRepoItemDtoSchema.infer

export const GithubRateLimitDtoSchema = type({
  'remaining?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'resetsAtUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'isLow?': 'boolean',
  'isExhausted?': 'boolean',
  '+': 'reject',
})

export type GithubRateLimitDto = typeof GithubRateLimitDtoSchema.infer

export const CblRepoBrowseResultDtoSchema = type({
  'items?': type(type(CblRepoItemDtoSchema).array()).or('null'),
  'rateLimit?': GithubRateLimitDtoSchema,
  'fromCache?': 'boolean',
  '+': 'reject',
})

export type CblRepoBrowseResultDto = typeof CblRepoBrowseResultDtoSchema.infer

export const CblRepoImportRequestDtoSchema = type({
  'items?': type(type(CblRepoItemDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type CblRepoImportRequestDto = typeof CblRepoImportRequestDtoSchema.infer

export const CblSavedFileDtoSchema = type({
  'name?': 'string | null',
  'fileName?': 'string | null',
  'provider?': ReadingListProviderSchema,
  'repoPath?': 'string | null',
  'downloadUrl?': 'string | null',
  'sha?': 'string | null',
  '+': 'reject',
})

export type CblSavedFileDto = typeof CblSavedFileDtoSchema.infer

export const ChangeEmailOnLicenseDtoSchema = type({
  oldEmail: 'string | null',
  newEmail: 'string | null',
  '+': 'reject',
})

export type ChangeEmailOnLicenseDto = typeof ChangeEmailOnLicenseDtoSchema.infer

export const RatingAuthoritySchema = type('0 | 1').describe(
  'Members:\n- `0` — User\n- `1` — Critic',
)

export type RatingAuthority = typeof RatingAuthoritySchema.infer

export const UserReviewDtoSchema = type({
  'tagline?': 'string | null',
  'body?': 'string | null',
  'bodyJustText?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalVotes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'rawBody?': 'string | null',
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'siteUrl?': 'string | null',
  'isExternal?': 'boolean',
  'provider?': ScrobbleProviderSchema,
  'authority?': RatingAuthoritySchema,
  '+': 'reject',
})

export type UserReviewDto = typeof UserReviewDtoSchema.infer

export const RatingDtoSchema = type({
  'averageScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'provider?': ScrobbleProviderSchema,
  'authority?': RatingAuthoritySchema,
  'providerUrl?': 'string | null',
  '+': 'reject',
})

export type RatingDto = typeof RatingDtoSchema.infer

export const ChapterDetailPlusDtoSchema = type({
  'rating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'hasBeenRated?': 'boolean',
  'reviews?': type(type(UserReviewDtoSchema).array()).or('null'),
  'ratings?': type(type(RatingDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type ChapterDetailPlusDto = typeof ChapterDetailPlusDtoSchema.infer

export const MangaFileDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filePath?': 'string | null',
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'format?': MangaFormatSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'extension?': 'string | null',
  'koreaderHash?': 'string | null',
  '+': 'reject',
})

export type MangaFileDto = typeof MangaFileDtoSchema.infer

export const PersonDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  'hasCoverImage?': 'boolean',
  'coverImageLocked?': 'boolean',
  'aliases?': 'string[] | null',
  'description?': 'string | null',
  'asin?': 'string | null',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'malId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hardcoverId?': 'string | null',
  'webLinks?': 'string[] | null',
  'roles?': type(type(PersonRoleSchema).array()).or('null'),
  '+': 'reject',
})

export type PersonDto = typeof PersonDtoSchema.infer

export const GenreTagDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  '+': 'reject',
})

export type GenreTagDto = typeof GenreTagDtoSchema.infer

export const TagDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  '+': 'reject',
})

export type TagDto = typeof TagDtoSchema.infer

export const ChapterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'range?': 'string | null',
  'number?': 'string | null',
  'minNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'sortOrder?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSpecial?': 'boolean',
  'title?': 'string | null',
  'files?': type(type(MangaFileDtoSchema).array()).or('null'),
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalReads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastReadingProgressUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastReadingProgress?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'coverImageLocked?': 'boolean',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastModifiedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'titleName?': 'string | null',
  'summary?': 'string | null',
  'ageRating?': AgeRatingSchema,
  'wordCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'volumeTitle?': 'string | null',
  'minHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'avgHoursToRead?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'webLinks?': 'string | null',
  'isbn?': 'string | null',
  'writers?': type(type(PersonDtoSchema).array()).or('null'),
  'coverArtists?': type(type(PersonDtoSchema).array()).or('null'),
  'publishers?': type(type(PersonDtoSchema).array()).or('null'),
  'characters?': type(type(PersonDtoSchema).array()).or('null'),
  'pencillers?': type(type(PersonDtoSchema).array()).or('null'),
  'inkers?': type(type(PersonDtoSchema).array()).or('null'),
  'imprints?': type(type(PersonDtoSchema).array()).or('null'),
  'colorists?': type(type(PersonDtoSchema).array()).or('null'),
  'letterers?': type(type(PersonDtoSchema).array()).or('null'),
  'editors?': type(type(PersonDtoSchema).array()).or('null'),
  'translators?': type(type(PersonDtoSchema).array()).or('null'),
  'teams?': type(type(PersonDtoSchema).array()).or('null'),
  'locations?': type(type(PersonDtoSchema).array()).or('null'),
  'genres?': type(type(GenreTagDtoSchema).array()).or('null'),
  'tags?': type(type(TagDtoSchema).array()).or('null'),
  'publicationStatus?': PublicationStatusSchema,
  'language?': 'string | null',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'languageLocked?': 'boolean',
  'summaryLocked?': 'boolean',
  'ageRatingLocked?': 'boolean',
  'publicationStatusLocked?': 'boolean',
  'genresLocked?': 'boolean',
  'tagsLocked?': 'boolean',
  'writerLocked?': 'boolean',
  'characterLocked?': 'boolean',
  'coloristLocked?': 'boolean',
  'editorLocked?': 'boolean',
  'inkerLocked?': 'boolean',
  'imprintLocked?': 'boolean',
  'lettererLocked?': 'boolean',
  'pencillerLocked?': 'boolean',
  'publisherLocked?': 'boolean',
  'translatorLocked?': 'boolean',
  'teamLocked?': 'boolean',
  'locationLocked?': 'boolean',
  'coverArtistLocked?': 'boolean',
  'releaseDateLocked?': 'boolean',
  'titleNameLocked?': 'boolean',
  'sortOrderLocked?': 'boolean',
  'hasCoverImage?': 'boolean',
  'format?': MangaFormatSchema,
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'malId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metronId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ChapterDto = typeof ChapterDtoSchema.infer

export const ChapterInfoDtoSchema = type({
  'chapterNumber?': 'string | null',
  'volumeNumber?': 'string | null',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesName?': 'string | null',
  'seriesFormat?': MangaFormatSchema,
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryType?': LibraryTypeSchema,
  'chapterTitle?': 'string | null',
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fileName?': 'string | null',
  'isSpecial?': 'boolean',
  'subtitle?': 'string | null',
  'title?': 'string | null',
  'seriesTotalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesTotalPagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesPublicationStatus?': PublicationStatusSchema,
  'pageDimensions?': type(type(FileDimensionDtoSchema).array()).or('null'),
  'doublePairs?': type(
    type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
  ).or('null'),
  '+': 'reject',
})

export type ChapterInfoDto = typeof ChapterInfoDtoSchema.infer

export const ChapterRestoreInfoDtoSchema = type({
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesTitle?': 'string | null',
  'title?': 'string | null',
  'removedAtUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ChapterRestoreInfoDto = typeof ChapterRestoreInfoDtoSchema.infer

export const CharacterRoleSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background',
)

export type CharacterRole = typeof CharacterRoleSchema.infer

export const CheckForFilesInFolderRootsDtoSchema = type({
  'roots?': 'string[] | null',
  '+': 'reject',
})

export type CheckForFilesInFolderRootsDto = typeof CheckForFilesInFolderRootsDtoSchema.infer

export const ClientDeviceTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
  'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
)

export type ClientDeviceType = typeof ClientDeviceTypeSchema.infer

export const ClientDevicePlatformSchema = type('0 | 1 | 2 | 3 | 4 | 5').describe(
  'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
)

export type ClientDevicePlatform = typeof ClientDevicePlatformSchema.infer

export const ClientInfoDtoSchema = type({
  'userAgent?': 'string | null',
  'ipAddress?': 'string | null',
  'authType?': AuthenticationTypeSchema,
  'clientType?': ClientDeviceTypeSchema,
  'appVersion?': 'string | null',
  'browser?': 'string | null',
  'browserVersion?': 'string | null',
  'platform?': ClientDevicePlatformSchema,
  'deviceType?': 'string | null',
  'screenWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'screenHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'orientation?': 'string | null',
  '+': 'reject',
})

export type ClientInfoDto = typeof ClientInfoDtoSchema.infer

export const ClientDeviceDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'friendlyName?': 'string | null',
  'uiFingerprint?': 'string | null',
  'currentClientInfo?': ClientInfoDtoSchema,
  'firstSeenUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastSeenUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ownerUsername?': 'string | null',
  'ownerUserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ClientDeviceDto = typeof ClientDeviceDtoSchema.infer

export const ClientDeviceTypeStatCountSchema = type({
  'value?': ClientDeviceTypeSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type ClientDeviceTypeStatCount = typeof ClientDeviceTypeStatCountSchema.infer

export const CollectionTagBulkAddDtoSchema = type({
  'collectionTagId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'collectionTagTitle?': 'string | null',
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type CollectionTagBulkAddDto = typeof CollectionTagBulkAddDtoSchema.infer

export const ColorScapeDtoSchema = type({
  'primary?': 'string | null',
  'secondary?': 'string | null',
  '+': 'reject',
})

export type ColorScapeDto = typeof ColorScapeDtoSchema.infer

export const ConfirmEmailDtoSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type ConfirmEmailDto = typeof ConfirmEmailDtoSchema.infer

export const ConfirmEmailUpdateDtoSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type ConfirmEmailUpdateDto = typeof ConfirmEmailUpdateDtoSchema.infer

export const ConfirmMigrationEmailDtoSchema = type({
  'email?': 'string | null',
  'token?': 'string | null',
  '+': 'reject',
})

export type ConfirmMigrationEmailDto = typeof ConfirmMigrationEmailDtoSchema.infer

export const ConfirmPasswordResetDtoSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  '+': 'reject',
})

export type ConfirmPasswordResetDto = typeof ConfirmPasswordResetDtoSchema.infer

export const ConflictResolutionSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace',
)

export type ConflictResolution = typeof ConflictResolutionSchema.infer

export const CopySettingsFromLibraryDtoSchema = type({
  'sourceLibraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'targetLibraryIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'includeType?': 'boolean',
  '+': 'reject',
})

export type CopySettingsFromLibraryDto = typeof CopySettingsFromLibraryDtoSchema.infer

export const CoverImageSizeSchema = type('1 | 2 | 3 | 4').describe(
  'Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge',
)

export type CoverImageSize = typeof CoverImageSizeSchema.infer

export const EmailDevicePlatformSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo',
)

export type EmailDevicePlatform = typeof EmailDevicePlatformSchema.infer

export const CreateEmailDeviceDtoSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  platform: EmailDevicePlatformSchema,
  emailAddress: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type CreateEmailDeviceDto = typeof CreateEmailDeviceDtoSchema.infer

export const CreatePersonalToCDtoSchema = type({
  chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  volumeId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  seriesId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  libraryId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  'bookScrollId?': 'string | null',
  'selectedText?': 'string | null',
  '+': 'reject',
})

export type CreatePersonalToCDto = typeof CreatePersonalToCDtoSchema.infer

export const CreateReadingListDtoSchema = type({ 'title?': 'string | null', '+': 'reject' })

export type CreateReadingListDto = typeof CreateReadingListDtoSchema.infer

export const CreateRemapRuleDtoSchema = type({
  'cblSeriesName?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cblVolume?': 'string | null',
  'cblNumber?': 'string | null',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type CreateRemapRuleDto = typeof CreateRemapRuleDtoSchema.infer

export const DashboardStreamTypeSchema = type('1 | 2 | 3 | 4').describe(
  'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
)

export type DashboardStreamType = typeof DashboardStreamTypeSchema.infer

export const DashboardStreamDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  'isProvided?': 'boolean',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smartFilterEncoded?': 'string | null',
  'smartFilterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'streamType?': DashboardStreamTypeSchema,
  'visible?': 'boolean',
  'entityType?': FilterEntityTypeSchema,
  '+': 'reject',
})

export type DashboardStreamDto = typeof DashboardStreamDtoSchema.infer

export const DateTimeStatCountWithFormatSchema = type({
  'value?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'format?': MangaFormatSchema,
  '+': 'reject',
})

export type DateTimeStatCountWithFormat = typeof DateTimeStatCountWithFormatSchema.infer

export const DayOfWeekSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6').describe(
  'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
)

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const DayOfWeekStatCountSchema = type({
  'value?': DayOfWeekSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type DayOfWeekStatCount = typeof DayOfWeekStatCountSchema.infer

export const DecodeFilterDtoSchema = type({ 'encodedFilter?': 'string | null', '+': 'reject' })

export type DecodeFilterDto = typeof DecodeFilterDtoSchema.infer

export const DeleteChaptersDtoSchema = type({
  'chapterIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type DeleteChaptersDto = typeof DeleteChaptersDtoSchema.infer

export const DeleteCollectionsDtoSchema = type({
  collectionIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  '+': 'reject',
})

export type DeleteCollectionsDto = typeof DeleteCollectionsDtoSchema.infer

export const DeleteReadingListsDtoSchema = type({
  readingListIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  '+': 'reject',
})

export type DeleteReadingListsDto = typeof DeleteReadingListsDtoSchema.infer

export const DeleteSeriesDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type DeleteSeriesDto = typeof DeleteSeriesDtoSchema.infer

export const DeviceClientBreakdownDtoSchema = type({
  'records?': type(type(ClientDeviceTypeStatCountSchema).array()).or('null'),
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DeviceClientBreakdownDto = typeof DeviceClientBreakdownDtoSchema.infer

export const DirectoryDtoSchema = type({
  'name?': 'string | null',
  'fullPath?': 'string | null',
  '+': 'reject',
})

export type DirectoryDto = typeof DirectoryDtoSchema.infer

export const DownloadBookmarkDtoSchema = type({
  bookmarks: type(BookmarkDtoSchema).array(),
  '+': 'reject',
})

export type DownloadBookmarkDto = typeof DownloadBookmarkDtoSchema.infer

export const DownloadableSiteThemeDtoSchema = type({
  'name?': 'string | null',
  'cssUrl?': 'string | null',
  'cssFile?': 'string | null',
  'previewUrls?': 'string[] | null',
  'alreadyDownloaded?': 'boolean',
  'sha?': 'string | null',
  'path?': 'string | null',
  'author?': 'string | null',
  'lastCompatibleVersion?': 'string | null',
  'isCompatible?': 'boolean',
  'description?': 'string | null',
  '+': 'reject',
})

export type DownloadableSiteThemeDto = typeof DownloadableSiteThemeDtoSchema.infer

export const EditionEntryTypeSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other',
)

export type EditionEntryType = typeof EditionEntryTypeSchema.infer

export const EmailDeviceDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'emailAddress?': 'string | null',
  'platform?': EmailDevicePlatformSchema,
  '+': 'reject',
})

export type EmailDeviceDto = typeof EmailDeviceDtoSchema.infer

export const EmailHistoryDtoSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sent?': 'boolean',
  'sendDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'emailTemplate?': 'string | null',
  'errorMessage?': 'string | null',
  'toUserName?': 'string | null',
  '+': 'reject',
})

export type EmailHistoryDto = typeof EmailHistoryDtoSchema.infer

export const EmailTestResultDtoSchema = type({
  'successful?': 'boolean',
  'errorMessage?': 'string | null',
  'emailAddress?': 'string | null',
  '+': 'reject',
})

export type EmailTestResultDto = typeof EmailTestResultDtoSchema.infer

export const EncodeFormatSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG',
)

export type EncodeFormat = typeof EncodeFormatSchema.infer

export const FontProviderSchema = type('1 | 2').describe('Members:\n- `1` — System\n- `2` — User')

export type FontProvider = typeof FontProviderSchema.infer

export const EpubFontDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'family?': 'string | null',
  'name?': 'string | null',
  'provider?': FontProviderSchema,
  'fileName?': 'string | null',
  'style?': 'string | null',
  'weight?': 'string | null',
  '+': 'reject',
})

export type EpubFontDto = typeof EpubFontDtoSchema.infer

export const ExternalChapterDtoSchema = type({
  'title?': 'string | null',
  'issueNumber?': 'string | null',
  'criticRating?': 'number | null',
  'userRating?': 'number | null',
  'summary?': 'string | null',
  'writers?': 'string[] | null',
  'artists?': 'string[] | null',
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'publisher?': 'string | null',
  'coverImageUrl?': 'string | null',
  'issueUrl?': 'string | null',
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mangaBakaWorkId?': 'string | null',
  'criticReviews?': type(type(UserReviewDtoSchema).array()).or('null'),
  'userReviews?': type(type(UserReviewDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type ExternalChapterDto = typeof ExternalChapterDtoSchema.infer

export const ExternalCoverImageTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8').describe(
  'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
)

export type ExternalCoverImageType = typeof ExternalCoverImageTypeSchema.infer

export const ExternalCoverResponseDtoSchema = type({
  url: 'string | null',
  'type?': ExternalCoverImageTypeSchema,
  'number?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  'language?': 'string | null',
  '+': 'reject',
})

export type ExternalCoverResponseDto = typeof ExternalCoverResponseDtoSchema.infer

export const ExternalEditionDtoSchema = type({
  id: 'string | null',
  title: 'string | null',
  format: 'string | null',
  'language?': 'string | null',
  'publisher?': 'string | null',
  'type?': EditionEntryTypeSchema,
  'mainCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ExternalEditionDto = typeof ExternalEditionDtoSchema.infer

export const PlusMediaFormatSchema = type('1 | 2 | 3 | 4 | 5').describe(
  'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
)

export type PlusMediaFormat = typeof PlusMediaFormatSchema.infer

export const ExternalMetadataIdsDtoSchema = type({
  'malId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
  '+': 'reject',
})

export type ExternalMetadataIdsDto = typeof ExternalMetadataIdsDtoSchema.infer

export const LocalizedTitleDtoSchema = type({
  'title?': 'string | null',
  'isPrimary?': 'boolean',
  'isOfficial?': 'boolean',
  '+': 'reject',
})

export type LocalizedTitleDto = typeof LocalizedTitleDtoSchema.infer

export const SeriesStaffDtoSchema = type({
  name: 'string | null',
  'firstName?': 'string | null',
  'lastName?': 'string | null',
  url: 'string | null',
  role: 'string | null',
  'imageUrl?': 'string | null',
  'gender?': 'string | null',
  'description?': 'string | null',
  '+': 'reject',
})

export type SeriesStaffDto = typeof SeriesStaffDtoSchema.infer

export const TagWeightSchema = type('1 | 2 | 3 | 4 | 5').describe(
  'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
)

export type TagWeight = typeof TagWeightSchema.infer

export const MetadataTagDtoSchema = type({
  'name?': 'string | null',
  'description?': 'string | null',
  'rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'isGeneralSpoiler?': 'boolean',
  'isMediaSpoiler?': 'boolean',
  'isAdult?': 'boolean',
  'tagWeight?': TagWeightSchema,
  '+': 'reject',
})

export type MetadataTagDto = typeof MetadataTagDtoSchema.infer

export const RelationKindSchema = type
  .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16)
  .describe(
    'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
  )

export type RelationKind = typeof RelationKindSchema.infer

export const SeriesCharacterSchema = type({
  'name?': 'string | null',
  description: 'string | null',
  url: 'string | null',
  'imageUrl?': 'string | null',
  'role?': CharacterRoleSchema,
  '+': 'reject',
})

export type SeriesCharacter = typeof SeriesCharacterSchema.infer

export const ExternalSeriesDetailDtoSchema = scope({
  ALMediaTitleSchema: ALMediaTitleSchema,
  LocalizedTitleDtoSchema: LocalizedTitleDtoSchema,
  PlusMediaFormatSchema: PlusMediaFormatSchema,
  SeriesStaffDtoSchema: SeriesStaffDtoSchema,
  MetadataTagDtoSchema: MetadataTagDtoSchema,
  AgeRatingSchema: AgeRatingSchema,
  ScrobbleProviderSchema: ScrobbleProviderSchema,
  SeriesCharacterSchema: SeriesCharacterSchema,
  RatingDtoSchema: RatingDtoSchema,
  ExternalChapterDtoSchema: ExternalChapterDtoSchema,
  ExternalEditionDtoSchema: ExternalEditionDtoSchema,
  RelationKindSchema: RelationKindSchema,
  MetadataProviderSchema: MetadataProviderSchema,
  SeriesRelationshipSchema: {
    'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'malId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'mangabakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'seriesName?': 'ALMediaTitleSchema',
    'relation?': 'RelationKindSchema',
    'provider?': 'ScrobbleProviderSchema',
    'format?': 'PlusMediaFormatSchema',
    'series?': 'ExternalSeriesDetailDtoSchema',
    'metadataProvider?': 'MetadataProviderSchema',
    '+': 'reject',
  },
  ExternalSeriesDetailDtoSchema: {
    'name?': 'string | null',
    'titles?': 'ALMediaTitleSchema',
    'localizedTitles?': [{ '[string]': 'LocalizedTitleDtoSchema[]' }, '|', 'null'],
    'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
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
    'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'isStandAlone?': 'boolean',
    'mangabakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'synonyms?': 'string[] | null',
    'plusMediaFormat?': 'PlusMediaFormatSchema',
    'siteUrl?': 'string | null',
    'coverUrl?': 'string | null',
    'genres?': 'string[] | null',
    'staff?': 'SeriesStaffDtoSchema[] | null',
    'tags?': 'MetadataTagDtoSchema[] | null',
    'summary?': 'string | null',
    'ageRating?': 'AgeRatingSchema',
    'ageRatingRaw?': 'string | null',
    'provider?': 'ScrobbleProviderSchema',
    'startDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'endDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'averageScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'chapters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'volumes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'relations?': 'SeriesRelationshipSchema[] | null',
    'characters?': 'SeriesCharacterSchema[] | null',
    'ratings?': 'RatingDtoSchema[] | null',
    'publisher?': 'string | null',
    'chapterDtos?': 'ExternalChapterDtoSchema[] | null',
    'editions?': 'ExternalEditionDtoSchema[] | null',
    '+': 'reject',
  },
}).export().ExternalSeriesDetailDtoSchema

export type ExternalSeriesDetailDto = typeof ExternalSeriesDetailDtoSchema.infer

export const SeriesRelationshipSchema = scope({
  ALMediaTitleSchema: ALMediaTitleSchema,
  LocalizedTitleDtoSchema: LocalizedTitleDtoSchema,
  PlusMediaFormatSchema: PlusMediaFormatSchema,
  SeriesStaffDtoSchema: SeriesStaffDtoSchema,
  MetadataTagDtoSchema: MetadataTagDtoSchema,
  AgeRatingSchema: AgeRatingSchema,
  ScrobbleProviderSchema: ScrobbleProviderSchema,
  SeriesCharacterSchema: SeriesCharacterSchema,
  RatingDtoSchema: RatingDtoSchema,
  ExternalChapterDtoSchema: ExternalChapterDtoSchema,
  ExternalEditionDtoSchema: ExternalEditionDtoSchema,
  RelationKindSchema: RelationKindSchema,
  MetadataProviderSchema: MetadataProviderSchema,
  SeriesRelationshipSchema: {
    'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'malId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'mangabakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'seriesName?': 'ALMediaTitleSchema',
    'relation?': 'RelationKindSchema',
    'provider?': 'ScrobbleProviderSchema',
    'format?': 'PlusMediaFormatSchema',
    'series?': 'ExternalSeriesDetailDtoSchema',
    'metadataProvider?': 'MetadataProviderSchema',
    '+': 'reject',
  },
  ExternalSeriesDetailDtoSchema: {
    'name?': 'string | null',
    'titles?': 'ALMediaTitleSchema',
    'localizedTitles?': [{ '[string]': 'LocalizedTitleDtoSchema[]' }, '|', 'null'],
    'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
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
    'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'isStandAlone?': 'boolean',
    'mangabakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    'synonyms?': 'string[] | null',
    'plusMediaFormat?': 'PlusMediaFormatSchema',
    'siteUrl?': 'string | null',
    'coverUrl?': 'string | null',
    'genres?': 'string[] | null',
    'staff?': 'SeriesStaffDtoSchema[] | null',
    'tags?': 'MetadataTagDtoSchema[] | null',
    'summary?': 'string | null',
    'ageRating?': 'AgeRatingSchema',
    'ageRatingRaw?': 'string | null',
    'provider?': 'ScrobbleProviderSchema',
    'startDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'endDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'averageScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'chapters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'volumes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'relations?': 'SeriesRelationshipSchema[] | null',
    'characters?': 'SeriesCharacterSchema[] | null',
    'ratings?': 'RatingDtoSchema[] | null',
    'publisher?': 'string | null',
    'chapterDtos?': 'ExternalChapterDtoSchema[] | null',
    'editions?': 'ExternalEditionDtoSchema[] | null',
    '+': 'reject',
  },
}).export().SeriesRelationshipSchema

export type SeriesRelationship = typeof SeriesRelationshipSchema.infer

export const RecommendationSourceSchema = type('1 | 2 | 3').describe(
  'Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized',
)

export type RecommendationSource = typeof RecommendationSourceSchema.infer

export const ExternalSeriesDtoSchema = type({
  name: 'string | null',
  coverUrl: 'string | null',
  url: 'string | null',
  'summary?': 'string | null',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'malId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'provider?': ScrobbleProviderSchema,
  'metadataProvider?': MetadataProviderSchema,
  'recommendationSource?': RecommendationSourceSchema,
  'ageRating?': AgeRatingSchema,
  '+': 'reject',
})

export type ExternalSeriesDto = typeof ExternalSeriesDtoSchema.infer

export const ExternalSeriesMatchDtoSchema = type({
  'series?': ExternalSeriesDetailDtoSchema,
  'matchRating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type ExternalSeriesMatchDto = typeof ExternalSeriesMatchDtoSchema.infer

export const ExternalSourceDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  host: 'string | null',
  apiKey: 'string | null',
  '+': 'reject',
})

export type ExternalSourceDto = typeof ExternalSourceDtoSchema.infer

export const MetadataFieldTypeSchema = type('0 | 1').describe(
  'Members:\n- `0` — Genre\n- `1` — Tag',
)

export type MetadataFieldType = typeof MetadataFieldTypeSchema.infer

export const MetadataFieldMappingDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceType?': MetadataFieldTypeSchema,
  'destinationType?': MetadataFieldTypeSchema,
  'sourceValue?': 'string | null',
  'destinationValue?': 'string | null',
  'excludeFromSource?': 'boolean',
  '+': 'reject',
})

export type MetadataFieldMappingDto = typeof MetadataFieldMappingDtoSchema.infer

export const FieldMappingsDtoSchema = type({
  'blacklist?': 'string[] | null',
  'whitelist?': 'string[] | null',
  'ageRatingMappings?': type(type({ '[string]': AgeRatingSchema })).or('null'),
  'fieldMappings?': type(type(MetadataFieldMappingDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type FieldMappingsDto = typeof FieldMappingsDtoSchema.infer

export const SeriesNameLanguageDtoSchema = type({
  'name?': 'string | null',
  'localizedName?': 'string | null',
  '+': 'reject',
})

export type SeriesNameLanguageDto = typeof SeriesNameLanguageDtoSchema.infer

export const MetadataSettingFieldSchema = type
  .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 20, 21, 22, 23, 24, 25, 40)
  .describe(
    'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
  )

export type MetadataSettingField = typeof MetadataSettingFieldSchema.infer

export const MetadataSettingsDtoSchema = type({
  'blacklist?': 'string[] | null',
  'whitelist?': 'string[] | null',
  'ageRatingMappings?': type(type({ '[string]': AgeRatingSchema })).or('null'),
  'fieldMappings?': type(type(MetadataFieldMappingDtoSchema).array()).or('null'),
  'enabled?': 'boolean',
  'enableExtendedMetadataProcessing?': 'boolean',
  'enableSummary?': 'boolean',
  'enablePublicationStatus?': 'boolean',
  'enableAgeRating?': 'boolean',
  'enableRelationships?': 'boolean',
  'enablePeople?': 'boolean',
  'enableStartDate?': 'boolean',
  'enableLocalizedName?': 'boolean',
  'enableName?': 'boolean',
  'enableCoverImage?': 'boolean',
  'enableChapterSummary?': 'boolean',
  'enableChapterReleaseDate?': 'boolean',
  'enableChapterTitle?': 'boolean',
  'enableChapterPublisher?': 'boolean',
  'enableChapterCoverImage?': 'boolean',
  'enableVolumeCoverImage?': 'boolean',
  'enableGenres?': 'boolean',
  'enableTags?': 'boolean',
  'firstLastPeopleNaming?': 'boolean',
  'externalAgeRatingMappings?': type(type({ '[string]': AgeRatingSchema })).or('null'),
  'globalLanguageTitleSettings?': SeriesNameLanguageDtoSchema,
  'libraryLanguageTitleOverrides?': type(type({ '[string]': SeriesNameLanguageDtoSchema })).or(
    'null',
  ),
  'overrides?': type(type(MetadataSettingFieldSchema).array()).or('null'),
  'personRoles?': type(type(PersonRoleSchema).array()).or('null'),
  'filterAboveWeight?': TagWeightSchema,
  '+': 'reject',
})

export type MetadataSettingsDto = typeof MetadataSettingsDtoSchema.infer

export const FieldMappingsImportResultDtoSchema = type({
  'success?': 'boolean',
  'resultingMetadataSettings?': MetadataSettingsDtoSchema,
  'ageRatingConflicts?': 'string[] | null',
  '+': 'reject',
})

export type FieldMappingsImportResultDto = typeof FieldMappingsImportResultDtoSchema.infer

export const FileExtensionDtoSchema = type({
  'extension?': 'string | null',
  'format?': MangaFormatSchema,
  'totalSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalFiles?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type FileExtensionDto = typeof FileExtensionDtoSchema.infer

export const FileExtensionBreakdownDtoSchema = type({
  'totalFileSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fileBreakdown?': type(type(FileExtensionDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type FileExtensionBreakdownDto = typeof FileExtensionBreakdownDtoSchema.infer

export const FileTypeGroupSchema = type('1 | 2 | 3 | 4').describe(
  'Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images',
)

export type FileTypeGroup = typeof FileTypeGroupSchema.infer

export const FolderWatchFallbackReasonSchema = type('0 | 1').describe(
  'Members:\n- `0` — Errors\n- `1` — MissedChange',
)

export type FolderWatchFallbackReason = typeof FolderWatchFallbackReasonSchema.infer

export const FolderWatchMethodSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
)

export type FolderWatchMethod = typeof FolderWatchMethodSchema.infer

export const FolderWatchModeSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
)

export type FolderWatchMode = typeof FolderWatchModeSchema.infer

export const FolderWatchStatusDtoSchema = type({
  'mode?': FolderWatchModeSchema,
  'method?': FolderWatchMethodSchema,
  'reason?': FolderWatchFallbackReasonSchema,
  'folder?': 'string | null',
  'successes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'successesNeeded?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'needsLibraryScan?': 'boolean',
  'enableFolderWatching?': 'boolean',
  '+': 'reject',
})

export type FolderWatchStatusDto = typeof FolderWatchStatusDtoSchema.infer

export const FontDeleteResultDtoSchema = type({
  'deleted?': 'boolean',
  'inUse?': 'boolean',
  '+': 'reject',
})

export type FontDeleteResultDto = typeof FontDeleteResultDtoSchema.infer

export const GenreTagDtoStatCountSchema = type({
  'value?': GenreTagDtoSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type GenreTagDtoStatCount = typeof GenreTagDtoStatCountSchema.infer

export const GroupedSeriesDtoSchema = type({
  'seriesName?': 'string | null',
  'localizedSeriesName?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryType?': LibraryTypeSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'format?': MangaFormatSchema,
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type GroupedSeriesDto = typeof GroupedSeriesDtoSchema.infer

export const RgbaColorSchema = type({
  'r?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'g?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'b?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'a?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type RgbaColor = typeof RgbaColorSchema.infer

export const HighlightSlotSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'slotNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'color?': RgbaColorSchema,
  '+': 'reject',
})

export type HighlightSlot = typeof HighlightSlotSchema.infer

export const HourEstimateRangeDtoSchema = type({
  'minHours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxHours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'avgHours?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'wordCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type HourEstimateRangeDto = typeof HourEstimateRangeDtoSchema.infer

export const IFilterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'combination?': FilterCombinationSchema,
  'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'entityType?': FilterEntityTypeSchema,
  '+': 'reject',
})

export type IFilterDto = typeof IFilterDtoSchema.infer

export const IdentityProviderSchema = type('0 | 1').describe(
  'Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)',
)

export type IdentityProvider = typeof IdentityProviderSchema.infer

export const ImportModeSchema = type('0 | 1').describe('Members:\n- `0` — Replace\n- `1` — Merge')

export type ImportMode = typeof ImportModeSchema.infer

export const ImportSettingsDtoSchema = type({
  'importMode?': ImportModeSchema,
  'resolution?': ConflictResolutionSchema,
  'whitelist?': 'boolean',
  'blacklist?': 'boolean',
  'ageRatings?': 'boolean',
  'fieldMappings?': 'boolean',
  'ageRatingConflictResolutions?': type(type({ '[string]': ConflictResolutionSchema })).or('null'),
  '+': 'reject',
})

export type ImportSettingsDto = typeof ImportSettingsDtoSchema.infer

export const ImportFieldMappingsDtoSchema = type({
  'settings?': ImportSettingsDtoSchema,
  'data?': FieldMappingsDtoSchema,
  '+': 'reject',
})

export type ImportFieldMappingsDto = typeof ImportFieldMappingsDtoSchema.infer

export const Int32StatCountSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type Int32StatCount = typeof Int32StatCountSchema.infer

export const InviteUserDtoSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'roles?': 'string[] | null',
  'libraries?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'ageRestriction?': AgeRestrictionDtoSchema,
  '+': 'reject',
})

export type InviteUserDto = typeof InviteUserDtoSchema.infer

export const InviteUserResponseSchema = type({
  'emailLink?': 'string | null',
  'emailSent?': 'boolean',
  'invalidEmail?': 'boolean',
  '+': 'reject',
})

export type InviteUserResponse = typeof InviteUserResponseSchema.infer

export const JobDtoSchema = type({
  'id?': 'string | null',
  'title?': 'string | null',
  'createdAtUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastExecutionUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'cron?': 'string | null',
  '+': 'reject',
})

export type JobDto = typeof JobDtoSchema.infer

export const JumpKeyDtoSchema = type({
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'key?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type JumpKeyDto = typeof JumpKeyDtoSchema.infer

export const KavitaLocaleSchema = type({
  'fileName?': 'string | null',
  'renderName?': 'string | null',
  'translationCompletion?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'isRtL?': 'boolean',
  'hash?': 'string | null',
  '+': 'reject',
})

export type KavitaLocale = typeof KavitaLocaleSchema.infer

export const KavitaPlusAuditCategorySchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
)

export type KavitaPlusAuditCategory = typeof KavitaPlusAuditCategorySchema.infer

export const KavitaPlusEventTypeSchema = type
  .enumerated(
    0,
    1,
    2,
    3,
    4,
    5,
    10,
    11,
    13,
    20,
    21,
    22,
    30,
    31,
    40,
    41,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    60,
    61,
    62,
    80,
    81,
  )
  .describe(
    'Members:\n- `0` — SeriesMatched\n- `1` — SeriesMatchFailed\n- `2` — SeriesBlacklisted\n- `3` — SeriesMatchFixed\n- `4` — SeriesDontMatchSet\n- `5` — SeriesMetadataProviderOverrideSet\n- `10` — MetadataFetched\n- `11` — MetadataUpdated\n- `13` — CoverUpdated\n- `20` — ChapterMetadataUpdated\n- `21` — ChapterCoverUpdated\n- `22` — VolumeCoverUpdated\n- `30` — PersonCoverUpdated\n- `31` — PersonAliasAdded\n- `40` — CollectionSynced\n- `41` — CollectionItemAdded\n- `50` — ScrobbleEventCreated\n- `51` — ScrobbleEventUpdated\n- `52` — ScrobbleEventSent\n- `53` — ScrobbleEventFailed\n- `54` — ScrobbleRateLimitHit\n- `55` — ScrobbleEventSkipped\n- `56` — ScrobbleHoldRemoved\n- `57` — ScrobbleHoldAdded\n- `60` — SyncStarted\n- `61` — SyncCompleted\n- `62` — SyncFailed\n- `80` — SystemTokenRefresh\n- `81` — SystemProviderInfoSync',
  )

export type KavitaPlusEventType = typeof KavitaPlusEventTypeSchema.infer

export const MetadataFieldChangeKindSchema = type
  .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15)
  .describe(
    'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
  )

export type MetadataFieldChangeKind = typeof MetadataFieldChangeKindSchema.infer

export const MetadataFieldChangeDtoSchema = type({
  'field?': MetadataFieldChangeKindSchema,
  'from?': 'unknown',
  'to?': 'unknown',
  'note?': 'string | null',
  '+': 'reject',
})

export type MetadataFieldChangeDto = typeof MetadataFieldChangeDtoSchema.infer

export const ScrobbleEventTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5').describe(
  'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
)

export type ScrobbleEventType = typeof ScrobbleEventTypeSchema.infer

export const ScrobbleReadStatusSchema = type('0 | 1 | 2 | 3 | 4 | 5').describe(
  'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
)

export type ScrobbleReadStatus = typeof ScrobbleReadStatusSchema.infer

export const KavitaPlusScrobbleDetailsDtoSchema = type({
  'scrobbleEventType?': ScrobbleEventTypeSchema,
  'chapterNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'volumeNumber?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'percentRead?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'rating?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  'reviewBody?': 'string | null',
  'readStatus?': ScrobbleReadStatusSchema,
  'provider?': ScrobbleProviderSchema,
  'libraryType?': LibraryTypeSchema,
  '+': 'reject',
})

export type KavitaPlusScrobbleDetailsDto = typeof KavitaPlusScrobbleDetailsDtoSchema.infer

export const KavitaPlusAuditMatchDetailsDtoSchema = type({
  'matchedName?': 'string | null',
  'before?': AuditLogMatchExternalIdsParamsDtoSchema,
  'after?': AuditLogMatchExternalIdsParamsDtoSchema,
  'reason?': 'string | null',
  'dontMatch?': 'boolean | null',
  'previousProvider?': MetadataProviderSchema,
  'newProvider?': MetadataProviderSchema,
  'isProviderOverride?': 'boolean | null',
  '+': 'reject',
})

export type KavitaPlusAuditMatchDetailsDto = typeof KavitaPlusAuditMatchDetailsDtoSchema.infer

export const KavitaPlusAuditSyncDetailsDtoSchema = type({
  'collectionName?': 'string | null',
  'stackId?': 'string | null',
  'itemCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'missingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collectionUrl?': 'string | null',
  'seriesName?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'userName?': 'string | null',
  'hasMal?': 'boolean | null',
  'hasAniList?': 'boolean | null',
  'seriesMatched?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type KavitaPlusAuditSyncDetailsDto = typeof KavitaPlusAuditSyncDetailsDtoSchema.infer

export const MetadataFetchTriggerSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
)

export type MetadataFetchTrigger = typeof MetadataFetchTriggerSchema.infer

export const KavitaPlusAuditMetadataExtrasDtoSchema = type({
  'coverUrl?': 'string | null',
  'issueNumber?': 'string | null',
  'volumeNumber?': 'string | null',
  'personName?': 'string | null',
  'aliasAdded?': 'string | null',
  'fetchTrigger?': MetadataFetchTriggerSchema,
  '+': 'reject',
})

export type KavitaPlusAuditMetadataExtrasDto = typeof KavitaPlusAuditMetadataExtrasDtoSchema.infer

export const KavitaPlusUserInfoSchema = type({ username: 'string | null', '+': 'reject' })

export type KavitaPlusUserInfo = typeof KavitaPlusUserInfoSchema.infer

export const KavitaPlusAuditSystemDetailsDtoSchema = type({
  'provider?': ScrobbleProviderSchema,
  'validUntilUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'userInfo?': KavitaPlusUserInfoSchema,
  '+': 'reject',
})

export type KavitaPlusAuditSystemDetailsDto = typeof KavitaPlusAuditSystemDetailsDtoSchema.infer

export const KavitaPlusAuditEntryDtoSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'category?': KavitaPlusAuditCategorySchema,
  'eventType?': KavitaPlusEventTypeSchema,
  'status?': AuditStatusSchema,
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seriesName?': 'string | null',
  'subjectType?': AuditSubjectTypeSchema,
  'subjectId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'username?': 'string | null',
  'diff?': type(type(MetadataFieldChangeDtoSchema).array()).or('null'),
  'errorMessage?': 'string | null',
  'scrobbleErrorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'scrobbleDetails?': KavitaPlusScrobbleDetailsDtoSchema,
  'matchDetails?': KavitaPlusAuditMatchDetailsDtoSchema,
  'syncDetails?': KavitaPlusAuditSyncDetailsDtoSchema,
  'metadataExtras?': KavitaPlusAuditMetadataExtrasDtoSchema,
  'systemDetails?': KavitaPlusAuditSystemDetailsDtoSchema,
  'canRetry?': 'boolean',
  '+': 'reject',
})

export type KavitaPlusAuditEntryDto = typeof KavitaPlusAuditEntryDtoSchema.infer

export const KavitaPlusAuditFilterDtoSchema = type({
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
  '+': 'reject',
})

export type KavitaPlusAuditFilterDto = typeof KavitaPlusAuditFilterDtoSchema.infer

export const KavitaPlusAuditSeriesInfoDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesName?': 'string | null',
  'isMatched?': 'boolean',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'malId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'metronId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'isStandAlone?': 'boolean',
  'metadataProvider?': MetadataProviderSchema,
  'nextRefreshUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastRefreshedUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'recentEvents?': type(type(KavitaPlusAuditEntryDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type KavitaPlusAuditSeriesInfoDto = typeof KavitaPlusAuditSeriesInfoDtoSchema.infer

export const KavitaPlusAuditStatsDtoSchema = type({
  'events24H?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'failures24H?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'unresolvedMatchFailures?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'matchedSeriesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalEligibleSeriesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'staleMatchesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'blacklistedSeriesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'scrobbleQueueCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type KavitaPlusAuditStatsDto = typeof KavitaPlusAuditStatsDtoSchema.infer

export const KavitaPlusBillingIntervalSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year',
)

export type KavitaPlusBillingInterval = typeof KavitaPlusBillingIntervalSchema.infer

export const KavitaPlusLicenseUsageDtoSchema = type({
  'generatedAtUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'stats?': type(type(ApiUsageDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type KavitaPlusLicenseUsageDto = typeof KavitaPlusLicenseUsageDtoSchema.infer

export const KavitaPlusMyAuditStatsDtoSchema = type({
  'events24H?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'failures24H?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'scrobbleQueueCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type KavitaPlusMyAuditStatsDto = typeof KavitaPlusMyAuditStatsDtoSchema.infer

export const KavitaPlusProductInfoDtoSchema = type({
  'productName?': 'string | null',
  'priceAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'priceCurrency?': 'string | null',
  'billingInterval?': KavitaPlusBillingIntervalSchema,
  '+': 'reject',
})

export type KavitaPlusProductInfoDto = typeof KavitaPlusProductInfoDtoSchema.infer

export const KavitaPlusProviderHealthIncidentTypeSchema = type('1 | 2').describe(
  'Members:\n- `1` — Degraded\n- `2` — Down',
)

export type KavitaPlusProviderHealthIncidentType =
  typeof KavitaPlusProviderHealthIncidentTypeSchema.infer

export const KavitaPlusProviderHealthStatusSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down',
)

export type KavitaPlusProviderHealthStatus = typeof KavitaPlusProviderHealthStatusSchema.infer

export const KavitaPlusProviderIncidentDtoSchema = type({
  'startedAtUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endedAtUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'type?': KavitaPlusProviderHealthIncidentTypeSchema,
  '+': 'reject',
})

export type KavitaPlusProviderIncidentDto = typeof KavitaPlusProviderIncidentDtoSchema.infer

export const KavitaPlusProviderHealthSnapshotDtoSchema = type({
  'provider?': ScrobbleProviderSchema,
  'avgLatencyMs?': 'number',
  'status?': KavitaPlusProviderHealthStatusSchema,
  'lastIncident?': KavitaPlusProviderIncidentDtoSchema,
  '+': 'reject',
})

export type KavitaPlusProviderHealthSnapshotDto =
  typeof KavitaPlusProviderHealthSnapshotDtoSchema.infer

export const KavitaPlusRegistrationErrorCodeSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
)

export type KavitaPlusRegistrationErrorCode = typeof KavitaPlusRegistrationErrorCodeSchema.infer

export const KavitaPlusRegisterResultDtoSchema = type({
  'success?': 'boolean',
  'isSubscriptionActive?': 'boolean',
  'errorCode?': KavitaPlusRegistrationErrorCodeSchema,
  '+': 'reject',
})

export type KavitaPlusRegisterResultDto = typeof KavitaPlusRegisterResultDtoSchema.infer

export const KavitaPlusSubscriptionStateSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
)

export type KavitaPlusSubscriptionState = typeof KavitaPlusSubscriptionStateSchema.infer

export const KepubifyCheckStatusSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported',
)

export type KepubifyCheckStatus = typeof KepubifyCheckStatusSchema.infer

export const KepubifyOffReasonSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
)

export type KepubifyOffReason = typeof KepubifyOffReasonSchema.infer

export const KepubifySourceSchema = type('0 | 1').describe(
  'Members:\n- `0` — Shipped\n- `1` — Custom',
)

export type KepubifySource = typeof KepubifySourceSchema.infer

export const KepubifyStatusDtoSchema = type({
  'status?': KepubifyCheckStatusSchema,
  'source?': KepubifySourceSchema,
  'path?': 'string | null',
  'reason?': KepubifyOffReasonSchema,
  '+': 'reject',
})

export type KepubifyStatusDto = typeof KepubifyStatusDtoSchema.infer

export const KeyBindSchema = type({
  key: 'string | null',
  'control?': 'boolean',
  'shift?': 'boolean',
  'meta?': 'boolean',
  'alt?': 'boolean',
  'controllerSequence?': 'string[] | null',
  '+': 'reject',
})

export type KeyBind = typeof KeyBindSchema.infer

export const KoboSyncPointDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deviceId?': 'string | null',
  'removedChapterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastSync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type KoboSyncPointDto = typeof KoboSyncPointDtoSchema.infer

export const KoreaderBookDtoSchema = type({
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type KoreaderBookDto = typeof KoreaderBookDtoSchema.infer

export const KoreaderProgressUpdateDtoSchema = type({
  'document?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type KoreaderProgressUpdateDto = typeof KoreaderProgressUpdateDtoSchema.infer

export const LanguageDtoSchema = type({
  isoCode: 'string | null',
  title: 'string | null',
  '+': 'reject',
})

export type LanguageDto = typeof LanguageDtoSchema.infer

export const LayoutModeSchema = type('1 | 2 | 3').describe(
  'Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)',
)

export type LayoutMode = typeof LayoutModeSchema.infer

export const LibraryDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'type?': LibraryTypeSchema,
  'lastScanned?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'folderWatchMode?': FolderWatchModeSchema,
  'includeInDashboard?': 'boolean',
  'includeInRecommended?': 'boolean',
  'manageCollections?': 'boolean',
  'manageReadingLists?': 'boolean',
  'includeInSearch?': 'boolean',
  'allowScrobbling?': 'boolean',
  'folders?': 'string[] | null',
  'collapseSeriesRelationships?': 'boolean',
  'libraryFileTypes?': type(type(FileTypeGroupSchema).array()).or('null'),
  'excludePatterns?': 'string[] | null',
  'allowMetadataMatching?': 'boolean',
  'enableMetadata?': 'boolean',
  'removePrefixForSortName?': 'boolean',
  'inheritWebLinksFromFirstChapter?': 'boolean',
  'defaultLanguage?': 'string | null',
  'metadataProvider?': MetadataProviderSchema,
  'hasCoverImage?': 'boolean',
  '+': 'reject',
})

export type LibraryDto = typeof LibraryDtoSchema.infer

export const LibraryDtoStatCountSchema = type({
  'value?': LibraryDtoSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type LibraryDtoStatCount = typeof LibraryDtoStatCountSchema.infer

export const LicenseInfoDtoSchema = type({
  'state?': KavitaPlusSubscriptionStateSchema,
  'isActive?': 'boolean',
  'isCancelled?': 'boolean',
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nextChargeDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'subscribedSince?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'productName?': 'string | null',
  'priceAmount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'priceCurrency?': 'string | null',
  'billingInterval?': KavitaPlusBillingIntervalSchema,
  'hasActiveDiscount?': 'boolean',
  'isValidVersion?': 'boolean',
  'registeredEmail?': 'string | null',
  'totalMonthsSubbed?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hasLicense?': 'boolean',
  'installId?': 'string | null',
  'pastDue?': 'boolean',
  'discordId?': 'string | null',
  'discordUsername?': 'string | null',
  'hasDiscordSet?': 'boolean',
  '+': 'reject',
})

export type LicenseInfoDto = typeof LicenseInfoDtoSchema.infer

export const LoginDtoSchema = type({
  'username?': 'string | null',
  'password?': 'string | null',
  'apiKey?': 'string | null',
  '+': 'reject',
})

export type LoginDto = typeof LoginDtoSchema.infer

export const MalStackDtoSchema = type({
  title: 'string | null',
  stackId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  url: 'string | null',
  author: 'string | null',
  seriesCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restackCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'existingId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MalStackDto = typeof MalStackDtoSchema.infer

export const MatchStateOptionSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
)

export type MatchStateOption = typeof MatchStateOptionSchema.infer

export const ManageMatchFilterDtoSchema = type({
  'matchStateOption?': MatchStateOptionSchema,
  'libraryType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'searchTerm?': 'string | null',
  '+': 'reject',
})

export type ManageMatchFilterDto = typeof ManageMatchFilterDtoSchema.infer

export const ManageMatchSeriesDtoSchema = type({
  'series?': SeriesDtoSchema,
  'isMatched?': 'boolean',
  'validUntilUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ManageMatchSeriesDto = typeof ManageMatchSeriesDtoSchema.infer

export const MangaFormatStatCountSchema = type({
  'value?': MangaFormatSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type MangaFormatStatCount = typeof MangaFormatStatCountSchema.infer

export const MarkChapterReadDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'generateReadingSession?': 'boolean',
  '+': 'reject',
})

export type MarkChapterReadDto = typeof MarkChapterReadDtoSchema.infer

export const MarkMultipleSeriesAsReadDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'generateReadingSession?': 'boolean',
  '+': 'reject',
})

export type MarkMultipleSeriesAsReadDto = typeof MarkMultipleSeriesAsReadDtoSchema.infer

export const MarkReadDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'generateReadingSession?': 'boolean',
  '+': 'reject',
})

export type MarkReadDto = typeof MarkReadDtoSchema.infer

export const MarkVolumeReadDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'generateReadingSession?': 'boolean',
  '+': 'reject',
})

export type MarkVolumeReadDto = typeof MarkVolumeReadDtoSchema.infer

export const MarkVolumesReadDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'chapterIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'generateReadingSession?': 'boolean',
  '+': 'reject',
})

export type MarkVolumesReadDto = typeof MarkVolumesReadDtoSchema.infer

export const MatchSeriesDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'query?': 'string | null',
  'isStandAlone?': 'boolean',
  'provider?': MetadataProviderSchema,
  '+': 'reject',
})

export type MatchSeriesDto = typeof MatchSeriesDtoSchema.infer

export const MatchSeriesInfoDtoSchema = type({
  'hasMatch?': 'boolean',
  'isLegacy?': 'boolean',
  'plusMediaFormat?': PlusMediaFormatSchema,
  'libraryType?': LibraryTypeSchema,
  'metadataProvider?': MetadataProviderSchema,
  'seriesFormat?': MangaFormatSchema,
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mangaBakaEditionId?': 'string | null',
  'isStandalone?': 'boolean',
  '+': 'reject',
})

export type MatchSeriesInfoDto = typeof MatchSeriesInfoDtoSchema.infer

export const MatchSeriesResultDtoSchema = type({
  'provider?': MetadataProviderSchema,
  'matches?': type(type(ExternalSeriesMatchDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type MatchSeriesResultDto = typeof MatchSeriesResultDtoSchema.infer

export const MatchedExternalSeriesCountDtoSchema = type({
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'dontMatchCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'notMatchedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'erroredCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MatchedExternalSeriesCountDto = typeof MatchedExternalSeriesCountDtoSchema.infer

export const MediaErrorProducerSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
)

export type MediaErrorProducer = typeof MediaErrorProducerSchema.infer

export const MediaErrorDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  extension: 'string | null',
  filePath: 'string | null',
  'details?': 'string | null',
  'producer?': MediaErrorProducerSchema,
  'reason?': MediaErrorReasonSchema,
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seriesName?': 'string | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'libraryName?': 'string | null',
  'isDismissed?': 'boolean',
  'lastSeenUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type MediaErrorDto = typeof MediaErrorDtoSchema.infer

export const MemberDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'email?': 'string | null',
  'isPending?': 'boolean',
  'ageRestriction?': AgeRestrictionDtoSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastActive?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastActiveUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'libraries?': type(type(LibraryDtoSchema).array()).or('null'),
  'roles?': 'string[] | null',
  'identityProvider?': IdentityProviderSchema,
  '+': 'reject',
})

export type MemberDto = typeof MemberDtoSchema.infer

export const MemberInfoDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type MemberInfoDto = typeof MemberInfoDtoSchema.infer

export const MostReadAuthorsDtoSchema = type({
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorName?': 'string | null',
  'totalChaptersRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapters?': type(type(AuthorChapterDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type MostReadAuthorsDto = typeof MostReadAuthorsDtoSchema.infer

export const NextExpectedChapterDtoSchema = type({
  'chapterNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'volumeNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'expectedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'title?': 'string | null',
  '+': 'reject',
})

export type NextExpectedChapterDto = typeof NextExpectedChapterDtoSchema.infer

export const OAuthUpstreamSchema = type('0 | 1 | 2 | 3 | 4').describe(
  'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
)

export type OAuthUpstream = typeof OAuthUpstreamSchema.infer

export const OidcConfigDtoSchema = type({
  'autoLogin?': 'boolean',
  'disablePasswordAuthentication?': 'boolean',
  'providerName?': 'string | null',
  'authority?': 'string | null',
  'clientId?': 'string | null',
  'secret?': 'string | null',
  'provisionAccounts?': 'boolean',
  'requireVerifiedEmail?': 'boolean',
  'syncUserSettings?': 'boolean',
  'rolesPrefix?': 'string | null',
  'rolesClaim?': 'string | null',
  'customScopes?': 'string[] | null',
  'defaultRoles?': 'string[] | null',
  'defaultLibraries?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'defaultAgeRestriction?': AgeRatingSchema,
  'defaultIncludeUnknowns?': 'boolean',
  'enabled?': 'boolean',
  '+': 'reject',
})

export type OidcConfigDto = typeof OidcConfigDtoSchema.infer

export const OidcPublicConfigDtoSchema = type({
  'autoLogin?': 'boolean',
  'disablePasswordAuthentication?': 'boolean',
  'providerName?': 'string | null',
  'enabled?': 'boolean',
  '+': 'reject',
})

export type OidcPublicConfigDto = typeof OidcPublicConfigDtoSchema.infer

export const PageLayoutModeSchema = type('0 | 1').describe('Members:\n- `0` — Cards\n- `1` — List')

export type PageLayoutMode = typeof PageLayoutModeSchema.infer

export const PageSplitOptionSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
)

export type PageSplitOption = typeof PageSplitOptionSchema.infer

export const ParseBulkRequestDtoSchema = type({
  'names?': 'string[] | null',
  'libraryType?': LibraryTypeSchema,
  '+': 'reject',
})

export type ParseBulkRequestDto = typeof ParseBulkRequestDtoSchema.infer

export const ParseResultDtoSchema = type({
  'seriesName?': 'string | null',
  'seriesYear?': 'string | null',
  'minChapterNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxChapterNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'minVolumeNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxVolumeNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type ParseResultDto = typeof ParseResultDtoSchema.infer

export const ParseBulkResponseDtoSchema = type({
  'results?': type(type({ '[string]': ParseResultDtoSchema })).or('null'),
  'errors?': type(type({ '[string]': 'string | null' })).or('null'),
  'errorCounts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ParseBulkResponseDto = typeof ParseBulkResponseDtoSchema.infer

export const PdfRenderResolutionSchema = type('1 | 2 | 3').describe(
  'Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra',
)

export type PdfRenderResolution = typeof PdfRenderResolutionSchema.infer

export const PdfScrollModeSchema = type('0 | 1 | 3').describe(
  'Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page',
)

export type PdfScrollMode = typeof PdfScrollModeSchema.infer

export const PdfSpreadModeSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even',
)

export type PdfSpreadMode = typeof PdfSpreadModeSchema.infer

export const PdfThemeSchema = type('0 | 1').describe('Members:\n- `0` — Dark\n- `1` — Light')

export type PdfTheme = typeof PdfThemeSchema.infer

export const PersonAliasCheckDtoSchema = type({
  personId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  alias: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type PersonAliasCheckDto = typeof PersonAliasCheckDtoSchema.infer

export const PersonDtoStatCountSchema = type({
  'value?': PersonDtoSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type PersonDtoStatCount = typeof PersonDtoStatCountSchema.infer

export const PersonFilterFieldSchema = type('1 | 2 | 3 | 4 | 5').describe(
  'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
)

export type PersonFilterField = typeof PersonFilterFieldSchema.infer

export const PersonFilterStatementDtoSchema = type({
  'comparison?': FilterComparisonSchema,
  'field?': PersonFilterFieldSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type PersonFilterStatementDto = typeof PersonFilterStatementDtoSchema.infer

export const PersonSortFieldSchema = type('1 | 2 | 3').describe(
  'Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount',
)

export type PersonSortField = typeof PersonSortFieldSchema.infer

export const PersonSortOptionDtoSchema = type({
  'sortField?': PersonSortFieldSchema,
  'isAscending?': 'boolean',
  '+': 'reject',
})

export type PersonSortOptionDto = typeof PersonSortOptionDtoSchema.infer

export const PersonFilterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'statements?': type(type(PersonFilterStatementDtoSchema).array()).or('null'),
  'combination?': FilterCombinationSchema,
  'sortOptions?': PersonSortOptionDtoSchema,
  'entityType?': FilterEntityTypeSchema,
  'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PersonFilterDto = typeof PersonFilterDtoSchema.infer

export const PersonMergeDtoSchema = type({
  destId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  srcId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PersonMergeDto = typeof PersonMergeDtoSchema.infer

export const PersonalToCDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  chapterId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  pageNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  'bookScrollId?': 'string | null',
  'selectedText?': 'string | null',
  'chapterTitle?': 'string | null',
  '+': 'reject',
})

export type PersonalToCDto = typeof PersonalToCDtoSchema.infer

export const ProfileStatBarDtoSchema = type({
  'booksRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'comicsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wordsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reviews?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ratings?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ProfileStatBarDto = typeof ProfileStatBarDtoSchema.infer

export const ProgressDtoSchema = type({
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
  '+': 'reject',
})

export type ProgressDto = typeof ProgressDtoSchema.infer

export const PromoteCollectionsDtoSchema = type({
  'collectionIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'promoted?': 'boolean',
  '+': 'reject',
})

export type PromoteCollectionsDto = typeof PromoteCollectionsDtoSchema.infer

export const PromoteReadingListsDtoSchema = type({
  'readingListIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'promoted?': 'boolean',
  '+': 'reject',
})

export type PromoteReadingListsDto = typeof PromoteReadingListsDtoSchema.infer

export const PublicationStatusStatCountSchema = type({
  'value?': PublicationStatusSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type PublicationStatusStatCount = typeof PublicationStatusStatCountSchema.infer

export const QueryContextSchema = type('1 | 2 | 4').describe(
  'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard',
)

export type QueryContext = typeof QueryContextSchema.infer

export const ReadStatusTransitionRuleSchema = type({
  'enabled?': 'boolean',
  'days?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'transitionStatus?': ScrobbleReadStatusSchema,
  'excludedPublicationStatus?': type(type(PublicationStatusSchema).array()).or('null'),
  '+': 'reject',
})

export type ReadStatusTransitionRule = typeof ReadStatusTransitionRuleSchema.infer

export const ReadTimeByHourDtoSchema = type({
  'dataSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'stats?': type(type(Int32StatCountSchema).array()).or('null'),
  '+': 'reject',
})

export type ReadTimeByHourDto = typeof ReadTimeByHourDtoSchema.infer

export const ReaderModeSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
)

export type ReaderMode = typeof ReaderModeSchema.infer

export const ReadingActivityDataDtoSchema = type({
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endTimeUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wordsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalWords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryName?': 'string | null',
  'seriesName?': 'string | null',
  'chapterTitle?': 'string | null',
  'clientInfo?': ClientInfoDtoSchema,
  '+': 'reject',
})

export type ReadingActivityDataDto = typeof ReadingActivityDataDtoSchema.infer

export const ReadingActivityGraphEntryDtoSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'totalTimeReadingSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalWords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalChaptersFullyRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReadingActivityGraphEntryDto = typeof ReadingActivityGraphEntryDtoSchema.infer

export const ReadingDirectionSchema = type('0 | 1').describe(
  'Members:\n- `0` — LeftToRight\n- `1` — RightToLeft',
)

export type ReadingDirection = typeof ReadingDirectionSchema.infer

export const ReadingHistoryChapterItemDtoSchema = type({
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  'startTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wordsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'completed?': 'boolean',
  '+': 'reject',
})

export type ReadingHistoryChapterItemDto = typeof ReadingHistoryChapterItemDtoSchema.infer

export const ReadingHistoryItemDtoSchema = type({
  'sessionDataIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'sessionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isGeneratedSession?': 'boolean',
  'startTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'localDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesName?': 'string | null',
  'seriesFormat?': MangaFormatSchema,
  'chapters?': type(type(ReadingHistoryChapterItemDtoSchema).array()).or('null'),
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryName?': 'string | null',
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wordsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReadingHistoryItemDto = typeof ReadingHistoryItemDtoSchema.infer

export const ReadingListTagDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  normalizedTitle: 'string | null',
  '+': 'reject',
})

export type ReadingListTagDto = typeof ReadingListTagDtoSchema.infer

export const ReadingListDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'summary?': 'string | null',
  'promoted?': 'boolean',
  'coverImageLocked?': 'boolean',
  'itemCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startingYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startingMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endingYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endingMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ageRating: AgeRatingSchema,
  'ownerUserName?': 'string | null',
  'sourcePath?': 'string | null',
  'downloadUrl?': 'string | null',
  'shaHash?': 'string | null',
  'provider?': ReadingListProviderSchema,
  'lastSyncCheckUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastSyncedUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'totalItemsAtImport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(type(ReadingListTagDtoSchema).array()).or('null'),
  'canSync?': 'boolean',
  'hasCoverImage?': 'boolean',
  '+': 'reject',
})

export type ReadingListDto = typeof ReadingListDtoSchema.infer

export const ReadingListFilterFieldSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8').describe(
  'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
)

export type ReadingListFilterField = typeof ReadingListFilterFieldSchema.infer

export const ReadingListFilterStatementDtoSchema = type({
  'comparison?': FilterComparisonSchema,
  'field?': ReadingListFilterFieldSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type ReadingListFilterStatementDto = typeof ReadingListFilterStatementDtoSchema.infer

export const ReadingListSortFieldSchema = type('1 | 2 | 3 | 4').describe(
  'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
)

export type ReadingListSortField = typeof ReadingListSortFieldSchema.infer

export const ReadingListSortOptionDtoSchema = type({
  'sortField?': ReadingListSortFieldSchema,
  'isAscending?': 'boolean',
  '+': 'reject',
})

export type ReadingListSortOptionDto = typeof ReadingListSortOptionDtoSchema.infer

export const ReadingListFilterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'statements?': type(type(ReadingListFilterStatementDtoSchema).array()).or('null'),
  'combination?': FilterCombinationSchema,
  'sortOptions?': ReadingListSortOptionDtoSchema,
  'entityType?': FilterEntityTypeSchema,
  'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReadingListFilterDto = typeof ReadingListFilterDtoSchema.infer

export const ReadingListInfoDtoSchema = type({
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wordCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isAllEpub?': 'boolean',
  'minHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'avgHoursToRead?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type ReadingListInfoDto = typeof ReadingListInfoDtoSchema.infer

export const ReadingListItemChapterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'range?': 'string | null',
  'titleName?': 'string | null',
  'minNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'sortOrder?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSpecial?': 'boolean',
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'summary?': 'string | null',
  'writerName?': 'string | null',
  'writerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'pencillerName?': 'string | null',
  'pencillerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ReadingListItemChapterDto = typeof ReadingListItemChapterDtoSchema.infer

export const ReadingListItemVolumeDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'minNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReadingListItemVolumeDto = typeof ReadingListItemVolumeDtoSchema.infer

export const ReadingListItemDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesName?': 'string | null',
  'seriesSortName?': 'string | null',
  'seriesFormat?': MangaFormatSchema,
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagesTotal?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterNumber?': 'string | null',
  'volumeNumber?': 'string | null',
  'chapterTitleName?': 'string | null',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'libraryType?': LibraryTypeSchema,
  'libraryName?': 'string | null',
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastReadingProgressUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'fileSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'summary?': 'string | null',
  'isSpecial?': 'boolean',
  'chapter?': ReadingListItemChapterDtoSchema,
  'volume?': ReadingListItemVolumeDtoSchema,
  '+': 'reject',
})

export type ReadingListItemDto = typeof ReadingListItemDtoSchema.infer

export const ReadingPaceDtoSchema = type({
  'hoursRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wordsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'booksRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'comicsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'daysInRange?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReadingPaceDto = typeof ReadingPaceDtoSchema.infer

export const ReadingProfileKindSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit',
)

export type ReadingProfileKind = typeof ReadingProfileKindSchema.infer

export const ReadingSessionDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endTimeUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'isActive?': 'boolean',
  'activityData?': type(type(ReadingActivityDataDtoSchema).array()).or('null'),
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  '+': 'reject',
})

export type ReadingSessionDto = typeof ReadingSessionDtoSchema.infer

export const RecommendedSeriesDtoSchema = type({
  series: SeriesDtoSchema,
  'source?': RecommendationSourceSchema,
  '+': 'reject',
})

export type RecommendedSeriesDto = typeof RecommendedSeriesDtoSchema.infer

export const RecommendationDtoSchema = type({
  'ownedSeries?': type(type(RecommendedSeriesDtoSchema).array()).or('null'),
  'externalSeries?': type(type(ExternalSeriesDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type RecommendationDto = typeof RecommendationDtoSchema.infer

export const RefreshSeriesDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'forceUpdate?': 'boolean',
  'forceColorscape?': 'boolean',
  '+': 'reject',
})

export type RefreshSeriesDto = typeof RefreshSeriesDtoSchema.infer

export const RegisterDtoSchema = type({
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'email?': 'string | null',
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  '+': 'reject',
})

export type RegisterDto = typeof RegisterDtoSchema.infer

export const RelatedSeriesDtoSchema = type({
  'sourceSeriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sequels?': type(type(SeriesDtoSchema).array()).or('null'),
  'prequels?': type(type(SeriesDtoSchema).array()).or('null'),
  'spinOffs?': type(type(SeriesDtoSchema).array()).or('null'),
  'adaptations?': type(type(SeriesDtoSchema).array()).or('null'),
  'sideStories?': type(type(SeriesDtoSchema).array()).or('null'),
  'characters?': type(type(SeriesDtoSchema).array()).or('null'),
  'contains?': type(type(SeriesDtoSchema).array()).or('null'),
  'others?': type(type(SeriesDtoSchema).array()).or('null'),
  'alternativeSettings?': type(type(SeriesDtoSchema).array()).or('null'),
  'alternativeVersions?': type(type(SeriesDtoSchema).array()).or('null'),
  'doujinshis?': type(type(SeriesDtoSchema).array()).or('null'),
  'parent?': type(type(SeriesDtoSchema).array()).or('null'),
  'editions?': type(type(SeriesDtoSchema).array()).or('null'),
  'annuals?': type(type(SeriesDtoSchema).array()).or('null'),
  'cameos?': type(type(SeriesDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type RelatedSeriesDto = typeof RelatedSeriesDtoSchema.infer

export const RemapRuleDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'normalizedCblSeriesName?': 'string | null',
  'cblSeriesName?': 'string | null',
  'cblVolume?': 'string | null',
  'cblNumber?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'volumeNumber?': 'string | null',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'kind?': CblRemapRuleKindSchema,
  'chapterRange?': 'string | null',
  'chapterTitleName?': 'string | null',
  'chapterIsSpecial?': 'boolean',
  'libraryType?': LibraryTypeSchema,
  'seriesNameAtMapping?': 'string | null',
  'appUserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isGlobal?': 'boolean',
  'createdByUserName?': 'string | null',
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type RemapRuleDto = typeof RemapRuleDtoSchema.infer

export const RemoveBookmarkForSeriesDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type RemoveBookmarkForSeriesDto = typeof RemoveBookmarkForSeriesDtoSchema.infer

export const RenewKavitaPlusLicenseDtoSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  billingInterval: KavitaPlusBillingIntervalSchema,
  '+': 'reject',
})

export type RenewKavitaPlusLicenseDto = typeof RenewKavitaPlusLicenseDtoSchema.infer

export const RereadChapterDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  'format?': MangaFormatSchema,
  '+': 'reject',
})

export type RereadChapterDto = typeof RereadChapterDtoSchema.infer

export const RereadDtoSchema = type({
  shouldPrompt: 'boolean',
  'timePrompt?': 'boolean',
  'fullReread?': 'boolean',
  'daysSinceLastRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterOnContinue?': RereadChapterDtoSchema,
  'chapterOnReread?': RereadChapterDtoSchema,
  '+': 'reject',
})

export type RereadDto = typeof RereadDtoSchema.infer

export const ResetPasswordDtoSchema = type({
  userName: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'oldPassword?': 'string | null',
  '+': 'reject',
})

export type ResetPasswordDto = typeof ResetPasswordDtoSchema.infer

export const ReviewScrobbleTargetSchema = type('0 | 1 | 2').describe(
  'Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public',
)

export type ReviewScrobbleTarget = typeof ReviewScrobbleTargetSchema.infer

export const RotateAuthKeyRequestDtoSchema = type({
  keyLength:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 8 & number.integer <= 32',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expiresUtc?': 'string | null',
  '+': 'reject',
})

export type RotateAuthKeyRequestDto = typeof RotateAuthKeyRequestDtoSchema.infer

export const RunMetadataMappingsRequestDtoSchema = type({
  'allLibraries?': 'boolean',
  'includedLibraries?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'excludedLibraries?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type RunMetadataMappingsRequestDto = typeof RunMetadataMappingsRequestDtoSchema.infer

export const ScalingOptionSchema = type('0 | 1 | 2 | 3').describe(
  'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
)

export type ScalingOption = typeof ScalingOptionSchema.infer

export const ScanFolderDtoSchema = type({
  'apiKey?': 'string | null',
  'folderPath?': 'string | null',
  'abortOnNoSeriesMatch?': 'boolean',
  '+': 'reject',
})

export type ScanFolderDto = typeof ScanFolderDtoSchema.infer

export const ScrobbleErrorDtoSchema = type({
  'comment?': 'string | null',
  'details?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ScrobbleErrorDto = typeof ScrobbleErrorDtoSchema.infer

export const ScrobbleEventDtoSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'seriesName?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isProcessed?': 'boolean',
  'volumeNumber?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'chapterNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'lastModifiedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rating?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  'readStatus?': ScrobbleReadStatusSchema,
  'scrobbleEventType?': ScrobbleEventTypeSchema,
  'scrobbleProvider?': ScrobbleProviderSchema,
  'isErrored?': 'boolean',
  'errorDetails?': 'string | null',
  '+': 'reject',
})

export type ScrobbleEventDto = typeof ScrobbleEventDtoSchema.infer

export const ScrobbleEventSortFieldSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6').describe(
  'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
)

export type ScrobbleEventSortField = typeof ScrobbleEventSortFieldSchema.infer

export const ScrobbleEventFilterSchema = type({
  'field?': ScrobbleEventSortFieldSchema,
  'isDescending?': 'boolean',
  'query?': 'string | null',
  'includeReviews?': 'boolean',
  '+': 'reject',
})

export type ScrobbleEventFilter = typeof ScrobbleEventFilterSchema.infer

export const ScrobbleHoldDtoSchema = type({
  'seriesName?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ScrobbleHoldDto = typeof ScrobbleHoldDtoSchema.infer

export const ScrobbleProviderSettingsDtoSchema = type({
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
  '+': 'reject',
})

export type ScrobbleProviderSettingsDto = typeof ScrobbleProviderSettingsDtoSchema.infer

export const ScrobbleProviderDtoSchema = type({
  'provider?': ScrobbleProviderSchema,
  'userName?': 'string | null',
  'authenticationToken?': 'string | null',
  'refreshToken?': 'string | null',
  'validUntilUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastSyncedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasRunScrobbleEventGeneration?': 'boolean',
  'scrobbleEventGenerationRan?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'settings?': ScrobbleProviderSettingsDtoSchema,
  '+': 'reject',
})

export type ScrobbleProviderDto = typeof ScrobbleProviderDtoSchema.infer

export const SearchResultDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'originalName?': 'string | null',
  'sortName?': 'string | null',
  'localizedName?': 'string | null',
  'format?': MangaFormatSchema,
  'libraryName?': 'string | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SearchResultDto = typeof SearchResultDtoSchema.infer

export const SearchResultGroupDtoSchema = type({
  'libraries?': type(type(LibraryDtoSchema).array()).or('null'),
  'series?': type(type(SearchResultDtoSchema).array()).or('null'),
  'collections?': type(type(AppUserCollectionDtoSchema).array()).or('null'),
  'readingLists?': type(type(ReadingListDtoSchema).array()).or('null'),
  'persons?': type(type(PersonDtoSchema).array()).or('null'),
  'genres?': type(type(GenreTagDtoSchema).array()).or('null'),
  'tags?': type(type(TagDtoSchema).array()).or('null'),
  'files?': type(type(MangaFileDtoSchema).array()).or('null'),
  'chapters?': type(type(ChapterDtoSchema).array()).or('null'),
  'bookmarks?': type(type(BookmarkSearchResultDtoSchema).array()).or('null'),
  'annotations?': type(type(AnnotationDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type SearchResultGroupDto = typeof SearchResultGroupDtoSchema.infer

export const SendSeriesToEmailDeviceDtoSchema = type({
  'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SendSeriesToEmailDeviceDto = typeof SendSeriesToEmailDeviceDtoSchema.infer

export const SendToEmailDeviceDtoSchema = type({
  'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type SendToEmailDeviceDto = typeof SendToEmailDeviceDtoSchema.infer

export const SeriesByIdsDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type SeriesByIdsDto = typeof SeriesByIdsDtoSchema.infer

export const VolumeDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'name?': 'string | null',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastModifiedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapters?': type(type(ChapterDtoSchema).array()).or('null'),
  'minHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'avgHoursToRead?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'wordCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'coverImageLocked?': 'boolean',
  'hasCoverImage?': 'boolean',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'malId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metronId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type VolumeDto = typeof VolumeDtoSchema.infer

export const SeriesDetailDtoSchema = type({
  'specials?': type(type(ChapterDtoSchema).array()).or('null'),
  'chapters?': type(type(ChapterDtoSchema).array()).or('null'),
  'volumes?': type(type(VolumeDtoSchema).array()).or('null'),
  'storylineChapters?': type(type(ChapterDtoSchema).array()).or('null'),
  'libraryType?': LibraryTypeSchema,
  'unreadCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesDetailDto = typeof SeriesDetailDtoSchema.infer

export const SeriesDetailPlusDtoSchema = type({
  'recommendations?': RecommendationDtoSchema,
  'reviews?': type(type(UserReviewDtoSchema).array()).or('null'),
  'ratings?': type(type(RatingDtoSchema).array()).or('null'),
  'series?': ExternalSeriesDetailDtoSchema,
  '+': 'reject',
})

export type SeriesDetailPlusDto = typeof SeriesDetailPlusDtoSchema.infer

export const SeriesDtoStatCountSchema = type({
  'value?': SeriesDtoSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type SeriesDtoStatCount = typeof SeriesDtoStatCountSchema.infer

export const SeriesFilterFieldSchema = type
  .enumerated(
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
  )
  .describe(
    'Members:\n- `0` — Summary\n- `1` — SeriesName\n- `2` — PublicationStatus\n- `3` — Languages\n- `4` — AgeRating\n- `5` — UserRating\n- `6` — Tags\n- `7` — CollectionTags\n- `8` — Translators\n- `9` — Characters\n- `10` — Publisher\n- `11` — Editor\n- `12` — CoverArtist\n- `13` — Letterer\n- `14` — Colorist\n- `15` — Inker\n- `16` — Penciller\n- `17` — Writers\n- `18` — Genres\n- `19` — Libraries\n- `20` — ReadProgress\n- `21` — Formats\n- `22` — ReleaseYear\n- `23` — ReadTime\n- `24` — Path\n- `25` — FilePath\n- `26` — WantToRead\n- `27` — ReadingDate\n- `28` — AverageRating\n- `29` — Imprint\n- `30` — Team\n- `31` — Location\n- `32` — ReadLast\n- `33` — FileSize\n- `34` — CollapseSeriesRelationships',
  )

export type SeriesFilterField = typeof SeriesFilterFieldSchema.infer

export const SeriesFilterStatementDtoSchema = type({
  'comparison?': FilterComparisonSchema,
  'field?': SeriesFilterFieldSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type SeriesFilterStatementDto = typeof SeriesFilterStatementDtoSchema.infer

export const SeriesSortFieldSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11').describe(
  'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
)

export type SeriesSortField = typeof SeriesSortFieldSchema.infer

export const SeriesSortOptionDtoSchema = type({
  'sortField?': SeriesSortFieldSchema,
  'isAscending?': 'boolean',
  '+': 'reject',
})

export type SeriesSortOptionDto = typeof SeriesSortOptionDtoSchema.infer

export const SeriesFilterV2DtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'statements?': type(type(SeriesFilterStatementDtoSchema).array()).or('null'),
  'combination?': FilterCombinationSchema,
  'sortOptions?': SeriesSortOptionDtoSchema,
  'entityType?': FilterEntityTypeSchema,
  'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesFilterV2Dto = typeof SeriesFilterV2DtoSchema.infer

export const SeriesMetadataDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'summary?': 'string | null',
  'genres?': type(type(GenreTagDtoSchema).array()).or('null'),
  'tags?': type(type(TagDtoSchema).array()).or('null'),
  'writers?': type(type(PersonDtoSchema).array()).or('null'),
  'coverArtists?': type(type(PersonDtoSchema).array()).or('null'),
  'publishers?': type(type(PersonDtoSchema).array()).or('null'),
  'characters?': type(type(PersonDtoSchema).array()).or('null'),
  'pencillers?': type(type(PersonDtoSchema).array()).or('null'),
  'inkers?': type(type(PersonDtoSchema).array()).or('null'),
  'imprints?': type(type(PersonDtoSchema).array()).or('null'),
  'colorists?': type(type(PersonDtoSchema).array()).or('null'),
  'letterers?': type(type(PersonDtoSchema).array()).or('null'),
  'editors?': type(type(PersonDtoSchema).array()).or('null'),
  'translators?': type(type(PersonDtoSchema).array()).or('null'),
  'teams?': type(type(PersonDtoSchema).array()).or('null'),
  'locations?': type(type(PersonDtoSchema).array()).or('null'),
  'ageRating?': AgeRatingSchema,
  'releaseYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'language?': 'string | null',
  'maxCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'publicationStatus?': PublicationStatusSchema,
  'webLinks?': 'string | null',
  'languageLocked?': 'boolean',
  'summaryLocked?': 'boolean',
  'ageRatingLocked?': 'boolean',
  'publicationStatusLocked?': 'boolean',
  'genresLocked?': 'boolean',
  'tagsLocked?': 'boolean',
  'writerLocked?': 'boolean',
  'characterLocked?': 'boolean',
  'coloristLocked?': 'boolean',
  'editorLocked?': 'boolean',
  'inkerLocked?': 'boolean',
  'imprintLocked?': 'boolean',
  'lettererLocked?': 'boolean',
  'pencillerLocked?': 'boolean',
  'publisherLocked?': 'boolean',
  'translatorLocked?': 'boolean',
  'teamLocked?': 'boolean',
  'locationLocked?': 'boolean',
  'coverArtistLocked?': 'boolean',
  'releaseYearLocked?': 'boolean',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesMetadataDto = typeof SeriesMetadataDtoSchema.infer

export const ServerInfoSlimDtoSchema = type({
  installId: 'string | null',
  'isDocker?': 'boolean',
  kavitaVersion: 'string | null',
  'firstInstallDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'firstInstallVersion?': 'string | null',
  '+': 'reject',
})

export type ServerInfoSlimDto = typeof ServerInfoSlimDtoSchema.infer

export const SmtpConfigDtoSchema = type({
  'senderAddress?': 'string | null',
  'senderDisplayName?': 'string | null',
  'userName?': 'string | null',
  'password?': 'string | null',
  'host?': 'string | null',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableSsl?': 'boolean',
  'sizeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customizedTemplates?': 'boolean',
  '+': 'reject',
})

export type SmtpConfigDto = typeof SmtpConfigDtoSchema.infer

export const ServerSettingDtoSchema = type({
  'cacheDirectory?': 'string | null',
  'taskScan?': 'string | null',
  'taskBackup?': 'string | null',
  'taskCleanup?': 'string | null',
  'taskCblSync?': 'string | null',
  'taskCompositeCovers?': 'string | null',
  'loggingLevel?': 'string | null',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ipAddresses?': 'string | null',
  'allowStatCollection?': 'boolean',
  'enableOpds?': 'boolean',
  'baseUrl?': 'string | null',
  'bookmarksDirectory?': 'string | null',
  'installVersion?': 'string | null',
  'installId?': 'string | null',
  'encodeMediaAs?': EncodeFormatSchema,
  'totalBackups?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableFolderWatching?': 'boolean',
  'totalLogs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hostName?': 'string | null',
  'cacheSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'onDeckProgressDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'onDeckUpdateDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'coverImageSize?': CoverImageSizeSchema,
  'pdfRenderResolution?': PdfRenderResolutionSchema,
  'smtpConfig?': SmtpConfigDtoSchema,
  'oidcConfig?': OidcConfigDtoSchema,
  'enableKobo?': 'boolean',
  'enableKepubify?': 'boolean',
  'firstInstallDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'firstInstallVersion?': 'string | null',
  'statsApiHits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ServerSettingDto = typeof ServerSettingDtoSchema.infer

export const ServerStatisticsDtoSchema = type({
  'chapterCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'volumeCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'seriesCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalFiles?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalGenres?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalTags?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPeople?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalReadingTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type ServerStatisticsDto = typeof ServerStatisticsDtoSchema.infer

export const SideNavStreamTypeSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9').describe(
  'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
)

export type SideNavStreamType = typeof SideNavStreamTypeSchema.infer

export const SideNavStreamDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  'isProvided?': 'boolean',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smartFilterEncoded?': 'string | null',
  'smartFilterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'externalSourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'externalSource?': ExternalSourceDtoSchema,
  'streamType?': SideNavStreamTypeSchema,
  'visible?': 'boolean',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'library?': LibraryDtoSchema,
  'entityType?': FilterEntityTypeSchema,
  '+': 'reject',
})

export type SideNavStreamDto = typeof SideNavStreamDtoSchema.infer

export const ThemeProviderSchema = type('1 | 2').describe(
  'Members:\n- `1` — System\n- `2` — Custom',
)

export type ThemeProvider = typeof ThemeProviderSchema.infer

export const SiteThemeDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  normalizedName: 'string | null',
  fileName: 'string | null',
  'isDefault?': 'boolean',
  'provider?': ThemeProviderSchema,
  'previewUrls?': 'string[] | null',
  'description?': 'string | null',
  'author?': 'string | null',
  'compatibleVersion?': 'string | null',
  'selector?': 'string | null',
  '+': 'reject',
})

export type SiteThemeDto = typeof SiteThemeDtoSchema.infer

export const SmartFilterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  filter: 'string | null',
  entityType: FilterEntityTypeSchema,
  '+': 'reject',
})

export type SmartFilterDto = typeof SmartFilterDtoSchema.infer

export const StatBucketDtoSchema = type({
  'rangeStart?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rangeEnd?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'percentage?': 'number',
  '+': 'reject',
})

export type StatBucketDto = typeof StatBucketDtoSchema.infer

export const SpreadStatsDtoSchema = type({
  'buckets?': type(type(StatBucketDtoSchema).array()).or('null'),
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SpreadStatsDto = typeof SpreadStatsDtoSchema.infer

export const StandaloneChapterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'range?': 'string | null',
  'number?': 'string | null',
  'minNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'sortOrder?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSpecial?': 'boolean',
  'title?': 'string | null',
  'files?': type(type(MangaFileDtoSchema).array()).or('null'),
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalReads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastReadingProgressUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastReadingProgress?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'coverImageLocked?': 'boolean',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastModifiedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'titleName?': 'string | null',
  'summary?': 'string | null',
  'ageRating?': AgeRatingSchema,
  'wordCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'minHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'avgHoursToRead?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'webLinks?': 'string | null',
  'isbn?': 'string | null',
  'writers?': type(type(PersonDtoSchema).array()).or('null'),
  'coverArtists?': type(type(PersonDtoSchema).array()).or('null'),
  'publishers?': type(type(PersonDtoSchema).array()).or('null'),
  'characters?': type(type(PersonDtoSchema).array()).or('null'),
  'pencillers?': type(type(PersonDtoSchema).array()).or('null'),
  'inkers?': type(type(PersonDtoSchema).array()).or('null'),
  'imprints?': type(type(PersonDtoSchema).array()).or('null'),
  'colorists?': type(type(PersonDtoSchema).array()).or('null'),
  'letterers?': type(type(PersonDtoSchema).array()).or('null'),
  'editors?': type(type(PersonDtoSchema).array()).or('null'),
  'translators?': type(type(PersonDtoSchema).array()).or('null'),
  'teams?': type(type(PersonDtoSchema).array()).or('null'),
  'locations?': type(type(PersonDtoSchema).array()).or('null'),
  'genres?': type(type(GenreTagDtoSchema).array()).or('null'),
  'tags?': type(type(TagDtoSchema).array()).or('null'),
  'publicationStatus?': PublicationStatusSchema,
  'language?': 'string | null',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'languageLocked?': 'boolean',
  'summaryLocked?': 'boolean',
  'ageRatingLocked?': 'boolean',
  'publicationStatusLocked?': 'boolean',
  'genresLocked?': 'boolean',
  'tagsLocked?': 'boolean',
  'writerLocked?': 'boolean',
  'characterLocked?': 'boolean',
  'coloristLocked?': 'boolean',
  'editorLocked?': 'boolean',
  'inkerLocked?': 'boolean',
  'imprintLocked?': 'boolean',
  'lettererLocked?': 'boolean',
  'pencillerLocked?': 'boolean',
  'publisherLocked?': 'boolean',
  'translatorLocked?': 'boolean',
  'teamLocked?': 'boolean',
  'locationLocked?': 'boolean',
  'coverArtistLocked?': 'boolean',
  'releaseDateLocked?': 'boolean',
  'titleNameLocked?': 'boolean',
  'sortOrderLocked?': 'boolean',
  'hasCoverImage?': 'boolean',
  'format?': MangaFormatSchema,
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'malId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metronId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryType?': LibraryTypeSchema,
  'volumeTitle?': 'string | null',
  '+': 'reject',
})

export type StandaloneChapterDto = typeof StandaloneChapterDtoSchema.infer

export const StringStatCountSchema = type({
  'value?': 'string | null',
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type StringStatCount = typeof StringStatCountSchema.infer

export const StringBreakDownDtoSchema = type({
  'data?': type(type(StringStatCountSchema).array()).or('null'),
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalOptions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'missing?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type StringBreakDownDto = typeof StringBreakDownDtoSchema.infer

export const TachiyomiChapterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'range?': 'string | null',
  'minNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'sortOrder?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSpecial?': 'boolean',
  'title?': 'string | null',
  'files?': type(type(MangaFileDtoSchema).array()).or('null'),
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalReads?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastReadingProgressUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastReadingProgress?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'coverImageLocked?': 'boolean',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastModifiedUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'titleName?': 'string | null',
  'summary?': 'string | null',
  'ageRating?': AgeRatingSchema,
  'wordCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'volumeTitle?': 'string | null',
  'minHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxHoursToRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'avgHoursToRead?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'webLinks?': 'string | null',
  'isbn?': 'string | null',
  'writers?': type(type(PersonDtoSchema).array()).or('null'),
  'coverArtists?': type(type(PersonDtoSchema).array()).or('null'),
  'publishers?': type(type(PersonDtoSchema).array()).or('null'),
  'characters?': type(type(PersonDtoSchema).array()).or('null'),
  'pencillers?': type(type(PersonDtoSchema).array()).or('null'),
  'inkers?': type(type(PersonDtoSchema).array()).or('null'),
  'imprints?': type(type(PersonDtoSchema).array()).or('null'),
  'colorists?': type(type(PersonDtoSchema).array()).or('null'),
  'letterers?': type(type(PersonDtoSchema).array()).or('null'),
  'editors?': type(type(PersonDtoSchema).array()).or('null'),
  'translators?': type(type(PersonDtoSchema).array()).or('null'),
  'teams?': type(type(PersonDtoSchema).array()).or('null'),
  'locations?': type(type(PersonDtoSchema).array()).or('null'),
  'genres?': type(type(GenreTagDtoSchema).array()).or('null'),
  'tags?': type(type(TagDtoSchema).array()).or('null'),
  'publicationStatus?': PublicationStatusSchema,
  'language?': 'string | null',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'languageLocked?': 'boolean',
  'summaryLocked?': 'boolean',
  'ageRatingLocked?': 'boolean',
  'publicationStatusLocked?': 'boolean',
  'genresLocked?': 'boolean',
  'tagsLocked?': 'boolean',
  'writerLocked?': 'boolean',
  'characterLocked?': 'boolean',
  'coloristLocked?': 'boolean',
  'editorLocked?': 'boolean',
  'inkerLocked?': 'boolean',
  'imprintLocked?': 'boolean',
  'lettererLocked?': 'boolean',
  'pencillerLocked?': 'boolean',
  'publisherLocked?': 'boolean',
  'translatorLocked?': 'boolean',
  'teamLocked?': 'boolean',
  'locationLocked?': 'boolean',
  'coverArtistLocked?': 'boolean',
  'releaseDateLocked?': 'boolean',
  'titleNameLocked?': 'boolean',
  'sortOrderLocked?': 'boolean',
  'hasCoverImage?': 'boolean',
  'format?': MangaFormatSchema,
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'malId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metronId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'number?': 'string | null',
  '+': 'reject',
})

export type TachiyomiChapterDto = typeof TachiyomiChapterDtoSchema.infer

export const TagDtoStatCountSchema = type({
  'value?': TagDtoSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type TagDtoStatCount = typeof TagDtoStatCountSchema.infer

export const TokenRequestDtoSchema = type({
  'token?': 'string | null',
  'refreshToken?': 'string | null',
  '+': 'reject',
})

export type TokenRequestDto = typeof TokenRequestDtoSchema.infer

export const TokenValidityInfoDtoSchema = type({
  'provider?': ScrobbleProviderSchema,
  'validUntilUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type TokenValidityInfoDto = typeof TokenValidityInfoDtoSchema.infer

export const TopReadDtoSchema = type({
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'comicsTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'booksTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'mangaTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type TopReadDto = typeof TopReadDtoSchema.infer

export const UndoKoboRemoveBookDtoSchema = type({
  'syncPointId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'undoBookIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type UndoKoboRemoveBookDto = typeof UndoKoboRemoveBookDtoSchema.infer

export const UpdateAgeRestrictionDtoSchema = type({
  ageRating: AgeRatingSchema,
  includeUnknowns: 'boolean',
  '+': 'reject',
})

export type UpdateAgeRestrictionDto = typeof UpdateAgeRestrictionDtoSchema.infer

export const UpdateChapterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'summary?': 'string | null',
  'genres?': type(type(GenreTagDtoSchema).array()).or('null'),
  'tags?': type(type(TagDtoSchema).array()).or('null'),
  'writers?': type(type(PersonDtoSchema).array()).or('null'),
  'coverArtists?': type(type(PersonDtoSchema).array()).or('null'),
  'publishers?': type(type(PersonDtoSchema).array()).or('null'),
  'characters?': type(type(PersonDtoSchema).array()).or('null'),
  'pencillers?': type(type(PersonDtoSchema).array()).or('null'),
  'inkers?': type(type(PersonDtoSchema).array()).or('null'),
  'imprints?': type(type(PersonDtoSchema).array()).or('null'),
  'colorists?': type(type(PersonDtoSchema).array()).or('null'),
  'letterers?': type(type(PersonDtoSchema).array()).or('null'),
  'editors?': type(type(PersonDtoSchema).array()).or('null'),
  'translators?': type(type(PersonDtoSchema).array()).or('null'),
  'teams?': type(type(PersonDtoSchema).array()).or('null'),
  'locations?': type(type(PersonDtoSchema).array()).or('null'),
  'ageRating?': AgeRatingSchema,
  'language?': 'string | null',
  'ageRatingLocked?': 'boolean',
  'titleNameLocked?': 'boolean',
  'genresLocked?': 'boolean',
  'tagsLocked?': 'boolean',
  'writerLocked?': 'boolean',
  'characterLocked?': 'boolean',
  'coloristLocked?': 'boolean',
  'editorLocked?': 'boolean',
  'inkerLocked?': 'boolean',
  'imprintLocked?': 'boolean',
  'lettererLocked?': 'boolean',
  'pencillerLocked?': 'boolean',
  'publisherLocked?': 'boolean',
  'translatorLocked?': 'boolean',
  'teamLocked?': 'boolean',
  'locationLocked?': 'boolean',
  'coverArtistLocked?': 'boolean',
  'languageLocked?': 'boolean',
  'summaryLocked?': 'boolean',
  'isbnLocked?': 'boolean',
  'releaseDateLocked?': 'boolean',
  'sortOrder?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'sortOrderLocked?': 'boolean',
  'webLinks?': 'string | null',
  'isbn?': 'string | null',
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'titleName?': 'string | null',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'malId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'metronId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type UpdateChapterDto = typeof UpdateChapterDtoSchema.infer

export const UpdateClientDeviceNameDtoSchema = type({
  'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type UpdateClientDeviceNameDto = typeof UpdateClientDeviceNameDtoSchema.infer

export const UpdateDefaultThemeDtoSchema = type({
  'themeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UpdateDefaultThemeDto = typeof UpdateDefaultThemeDtoSchema.infer

export const UpdateEmailDeviceDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  platform: EmailDevicePlatformSchema,
  emailAddress: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type UpdateEmailDeviceDto = typeof UpdateEmailDeviceDtoSchema.infer

export const UpdateEmailDtoSchema = type({
  'email?': 'string | null',
  'password?': 'string | null',
  '+': 'reject',
})

export type UpdateEmailDto = typeof UpdateEmailDtoSchema.infer

export const UpdateKepubifyDtoSchema = type({ 'enabled?': 'boolean', '+': 'reject' })

export type UpdateKepubifyDto = typeof UpdateKepubifyDtoSchema.infer

export const UpdateLibraryDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: LibraryTypeSchema,
  folders: 'string[]',
  'folderWatchMode?': FolderWatchModeSchema,
  includeInDashboard: 'boolean',
  includeInSearch: 'boolean',
  manageCollections: 'boolean',
  manageReadingLists: 'boolean',
  allowScrobbling: 'boolean',
  allowMetadataMatching: 'boolean',
  enableMetadata: 'boolean',
  removePrefixForSortName: 'boolean',
  inheritWebLinksFromFirstChapter: 'boolean',
  'defaultLanguage?': 'string | null',
  'metadataProvider?': MetadataProviderSchema,
  fileGroupTypes: type(FileTypeGroupSchema).array(),
  excludePatterns: 'string[]',
  '+': 'reject',
})

export type UpdateLibraryDto = typeof UpdateLibraryDtoSchema.infer

export const UpdateLibraryForUserDtoSchema = type({
  username: 'string | null',
  selectedLibraries: type(type(LibraryDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type UpdateLibraryForUserDto = typeof UpdateLibraryForUserDtoSchema.infer

export const UpdateLicenseDtoSchema = type({
  license: 'string | null',
  email: 'string | null',
  'discordId?': 'string | null',
  '+': 'reject',
})

export type UpdateLicenseDto = typeof UpdateLicenseDtoSchema.infer

export const UpdateNotificationDtoSchema = type({
  currentVersion: 'string | null',
  updateVersion: 'string | null',
  updateBody: 'string | null',
  updateTitle: 'string | null',
  updateUrl: 'string | null',
  'isDocker?': 'boolean',
  'isPrerelease?': 'boolean',
  publishDate: 'string | null',
  'isOnNightlyInRelease?': 'boolean',
  'isReleaseNewer?': 'boolean',
  'isReleaseEqual?': 'boolean',
  'added?': 'string[] | null',
  'removed?': 'string[] | null',
  'changed?': 'string[] | null',
  'fixed?': 'string[] | null',
  'theme?': 'string[] | null',
  'developer?': 'string[] | null',
  'api?': 'string[] | null',
  'featureRequests?': 'string[] | null',
  'knownIssues?': 'string[] | null',
  'blogPart?': 'string | null',
  '+': 'reject',
})

export type UpdateNotificationDto = typeof UpdateNotificationDtoSchema.infer

export const UpdatePersonDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  coverImageLocked: 'boolean',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'aliases?': 'string[] | null',
  'description?': 'string | null',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'malId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hardcoverId?': 'string | null',
  'asin?': 'string | null',
  '+': 'reject',
})

export type UpdatePersonDto = typeof UpdatePersonDtoSchema.infer

export const UpdateRatingDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'userRating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type UpdateRatingDto = typeof UpdateRatingDtoSchema.infer

export const UpdateReadingListByChapterDtoSchema = type({
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UpdateReadingListByChapterDto = typeof UpdateReadingListByChapterDtoSchema.infer

export const UpdateReadingListByMultipleDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'chapterIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type UpdateReadingListByMultipleDto = typeof UpdateReadingListByMultipleDtoSchema.infer

export const UpdateReadingListByMultipleSeriesDtoSchema = type({
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type UpdateReadingListByMultipleSeriesDto =
  typeof UpdateReadingListByMultipleSeriesDtoSchema.infer

export const UpdateReadingListBySeriesDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UpdateReadingListBySeriesDto = typeof UpdateReadingListBySeriesDtoSchema.infer

export const UpdateReadingListByVolumeDtoSchema = type({
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UpdateReadingListByVolumeDto = typeof UpdateReadingListByVolumeDtoSchema.infer

export const UpdateReadingListDtoSchema = type({
  readingListId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'summary?': 'string | null',
  'promoted?': 'boolean',
  'coverImageLocked?': 'boolean',
  'startingMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startingYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endingMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endingYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': 'string[] | null',
  '+': 'reject',
})

export type UpdateReadingListDto = typeof UpdateReadingListDtoSchema.infer

export const UpdateReadingListPositionSchema = type({
  readingListId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  readingListItemId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fromPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  toPosition: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UpdateReadingListPosition = typeof UpdateReadingListPositionSchema.infer

export const UpdateRelatedSeriesDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'adaptations?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'characters?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'contains?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'others?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'prequels?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'sequels?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'sideStories?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'spinOffs?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'alternativeSettings?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'alternativeVersions?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'doujinshis?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'editions?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'annuals?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'cameos?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type UpdateRelatedSeriesDto = typeof UpdateRelatedSeriesDtoSchema.infer

export const UpdateRemapRuleDtoSchema = type({
  'cblSeriesName?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cblVolume?': 'string | null',
  'cblNumber?': 'string | null',
  '+': 'reject',
})

export type UpdateRemapRuleDto = typeof UpdateRemapRuleDtoSchema.infer

export const UpdateScrobbleProviderDtoSchema = type({
  provider: ScrobbleProviderSchema,
  'userName?': 'string | null',
  'authenticationToken?': 'string | null',
  'refreshToken?': 'string | null',
  '+': 'reject',
})

export type UpdateScrobbleProviderDto = typeof UpdateScrobbleProviderDtoSchema.infer

export const UpdateSeriesDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'localizedName?': 'string | null',
  'sortName?': 'string | null',
  'coverImageLocked?': 'boolean',
  'nameLocked?': 'boolean',
  'sortNameLocked?': 'boolean',
  'localizedNameLocked?': 'boolean',
  'metadataProviderOverride?': MetadataProviderSchema,
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'malId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'metronId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type UpdateSeriesDto = typeof UpdateSeriesDtoSchema.infer

export const UpdateSeriesForTagDtoSchema = type({
  'tag?': AppUserCollectionDtoSchema,
  'seriesIdsToRemove?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type UpdateSeriesForTagDto = typeof UpdateSeriesForTagDtoSchema.infer

export const UpdateSeriesMetadataDtoSchema = type({
  'seriesMetadata?': SeriesMetadataDtoSchema,
  '+': 'reject',
})

export type UpdateSeriesMetadataDto = typeof UpdateSeriesMetadataDtoSchema.infer

export const UpdateStreamPositionDtoSchema = type({
  'streamName?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fromPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'toPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'positionIncludesInvisible?': 'boolean',
  '+': 'reject',
})

export type UpdateStreamPositionDto = typeof UpdateStreamPositionDtoSchema.infer

export const UpdateUserDtoSchema = type({
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'roles?': 'string[] | null',
  'libraries?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'ageRestriction?': AgeRestrictionDtoSchema,
  'email?': 'string | null',
  'identityProvider?': IdentityProviderSchema,
  '+': 'reject',
})

export type UpdateUserDto = typeof UpdateUserDtoSchema.infer

export const UpdateUserReviewDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'body?': 'string | null',
  '+': 'reject',
})

export type UpdateUserReviewDto = typeof UpdateUserReviewDtoSchema.infer

export const UpdateUsernameRequestDtoSchema = type({ username: 'string | null', '+': 'reject' })

export type UpdateUsernameRequestDto = typeof UpdateUsernameRequestDtoSchema.infer

export const UpdateVolumeDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'aniListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'malId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hardcoverId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'metronId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'comicVineId?': 'string | null',
  'mangaBakaId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cbrId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type UpdateVolumeDto = typeof UpdateVolumeDtoSchema.infer

export const UpdateWantToReadDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type UpdateWantToReadDto = typeof UpdateWantToReadDtoSchema.infer

export const UploadCoverFileDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  'fileName?': 'string | null',
  'lockCover?': 'boolean',
  '+': 'reject',
})

export type UploadCoverFileDto = typeof UploadCoverFileDtoSchema.infer

export const UploadUrlDtoSchema = type({
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type UploadUrlDto = typeof UploadUrlDtoSchema.infer

export const UserPreferencesDtoSchema = type({
  theme: SiteThemeDtoSchema,
  'globalPageLayoutMode?': PageLayoutModeSchema,
  blurUnreadSummaries: 'boolean',
  promptForDownloadSize: 'boolean',
  noTransitions: 'boolean',
  collapseSeriesRelationships: 'boolean',
  locale: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  colorScapeEnabled: 'boolean',
  dataSaver: 'boolean',
  promptForRereadsAfter: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  onDeckProgressDays: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  onDeckUpdateDays: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  customKeyBinds: type({
    'NavigateToSettings?': type(KeyBindSchema).array(),
    'OpenSearch?': type(KeyBindSchema).array(),
    'NavigateToScrobbling?': type(KeyBindSchema).array(),
    'ToggleFullScreen?': type(KeyBindSchema).array(),
    'BookmarkPage?': type(KeyBindSchema).array(),
    'OpenHelp?': type(KeyBindSchema).array(),
    'GoTo?': type(KeyBindSchema).array(),
    'ToggleMenu?': type(KeyBindSchema).array(),
    'PageLeft?': type(KeyBindSchema).array(),
    'PageRight?': type(KeyBindSchema).array(),
    'Escape?': type(KeyBindSchema).array(),
    'PageUp?': type(KeyBindSchema).array(),
    'PageDown?': type(KeyBindSchema).array(),
    'OffsetDoublePage?': type(KeyBindSchema).array(),
    'NextChapter?': type(KeyBindSchema).array(),
    'PreviousChapter?': type(KeyBindSchema).array(),
    'FirstPage?': type(KeyBindSchema).array(),
    'LastPage?': type(KeyBindSchema).array(),
    'NavigateHome?': type(KeyBindSchema).array(),
    'OpenEventWidget?': type(KeyBindSchema).array(),
    '+': 'reject',
  }),
  'aniListScrobblingEnabled?': 'boolean',
  'wantToReadSync?': 'boolean',
  bookReaderHighlightSlots: type(HighlightSlotSchema).array(),
  socialPreferences: AppUserSocialPreferencesSchema,
  opdsPreferences: AppUserOpdsPreferencesSchema,
  koboSyncPreferences: AppUserKoboSyncPreferencesSchema,
  '+': 'reject',
})

export type UserPreferencesDto = typeof UserPreferencesDtoSchema.infer

export const UserDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'oidcId?': 'string | null',
  'username?': 'string | null',
  'email?': 'string | null',
  'roles?': 'string[] | null',
  'token?': 'string | null',
  'refreshToken?': 'string | null',
  'apiKey?': 'string | null',
  'preferences?': UserPreferencesDtoSchema,
  'ageRestriction?': AgeRestrictionDtoSchema,
  'kavitaVersion?': 'string | null',
  'identityProvider?': IdentityProviderSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'authKeys?': type(type(AuthKeyDtoSchema).array()).or('null'),
  'hasCoverImage?': 'boolean',
  '+': 'reject',
})

export type UserDto = typeof UserDtoSchema.infer

export const UserParamsSchema = type({
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UserParams = typeof UserParamsSchema.infer

export const UserRatingAndReviewDtoSchema = type({
  'rating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'review?': 'string | null',
  'hasBeenRated?': 'boolean',
  '+': 'reject',
})

export type UserRatingAndReviewDto = typeof UserRatingAndReviewDtoSchema.infer

export const UserReadStatisticsSchema = type({
  'totalPagesRead?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalWordsRead?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timeSpentReading?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastActiveUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'avgHoursPerWeekSpentReading?': 'number',
  '+': 'reject',
})

export type UserReadStatistics = typeof UserReadStatisticsSchema.infer

export const WritingStyleSchema = type('0 | 1').describe(
  'Members:\n- `0` — Horizontal\n- `1` — Vertical',
)

export type WritingStyle = typeof WritingStyleSchema.infer

export const UserReadingProfileDtoSchema = type({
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
  '+': 'reject',
})

export type UserReadingProfileDto = typeof UserReadingProfileDtoSchema.infer

export const UserReviewExtendedDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'body?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'rating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'series?': SeriesDtoSchema,
  'chapter?': ChapterDtoSchema,
  'createdUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'writers?': type(type(PersonDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type UserReviewExtendedDto = typeof UserReviewExtendedDtoSchema.infer

export const UserTokenInfoDtoSchema = type({
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'tokens?': type(type(TokenValidityInfoDtoSchema).array()).or('null'),
  '+': 'reject',
})

export type UserTokenInfoDto = typeof UserTokenInfoDtoSchema.infer

export const YearMonthGroupingDtoSchema = type({
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'month?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type YearMonthGroupingDto = typeof YearMonthGroupingDtoSchema.infer

export const YearMonthGroupingDtoStatCountSchema = type({
  'value?': YearMonthGroupingDtoSchema,
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type YearMonthGroupingDtoStatCount = typeof YearMonthGroupingDtoStatCountSchema.infer

export const AuthKeySecurityScheme = {
  type: 'apiKey',
  description: 'Auth Key authentication. Enter your Auth key from your user settings',
  name: 'x-api-key',
  in: 'header',
}

export const getApiAccountOidcAuthenticatedHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiAccountClearOidcLinkHandler = defineHandler({})

export const getApiAccountHandler = defineHandler({
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const postApiAccountResetPasswordHandler = defineHandler({
  json: { '~standard': ResetPasswordDtoSchema['~standard'] },
})

export const postApiAccountRegisterHandler = defineHandler({
  json: { '~standard': RegisterDtoSchema['~standard'] },
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const postApiAccountLoginHandler = defineHandler({
  json: { '~standard': LoginDtoSchema['~standard'] },
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const getApiAccountRefreshAccountHandler = defineHandler({
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const postApiAccountRefreshTokenHandler = defineHandler({
  json: { '~standard': TokenRequestDtoSchema['~standard'] },
  response: { '~standard': TokenRequestDtoSchema['~standard'] },
})

export const getApiAccountRolesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const postApiAccountUpdateUsernameHandler = defineHandler({
  json: { '~standard': UpdateUsernameRequestDtoSchema['~standard'] },
  response: { '~standard': InviteUserResponseSchema['~standard'] },
})

export const postApiAccountUpdateEmailHandler = defineHandler({
  json: { '~standard': UpdateEmailDtoSchema['~standard'] },
  response: { '~standard': InviteUserResponseSchema['~standard'] },
})

export const postApiAccountUpdateAgeRestrictionHandler = defineHandler({
  json: { '~standard': UpdateAgeRestrictionDtoSchema['~standard'] },
})

export const postApiAccountUpdateHandler = defineHandler({
  json: { '~standard': UpdateUserDtoSchema['~standard'] },
})

export const getApiAccountInviteUrlHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'withBaseUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiAccountInviteHandler = defineHandler({
  json: { '~standard': InviteUserDtoSchema['~standard'] },
  response: { '~standard': InviteUserResponseSchema['~standard'] },
})

export const postApiAccountConfirmEmailHandler = defineHandler({
  json: { '~standard': ConfirmEmailDtoSchema['~standard'] },
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const postApiAccountConfirmEmailUpdateHandler = defineHandler({
  json: { '~standard': ConfirmEmailUpdateDtoSchema['~standard'] },
})

export const postApiAccountConfirmPasswordResetHandler = defineHandler({
  json: { '~standard': ConfirmPasswordResetDtoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiAccountForgotPasswordHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiAccountEmailConfirmedHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiAccountConfirmMigrationEmailHandler = defineHandler({
  json: { '~standard': ConfirmMigrationEmailDtoSchema['~standard'] },
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const postApiAccountResendConfirmationEmailHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': InviteUserResponseSchema['~standard'] },
})

export const getApiAccountOpdsUrlHandler = defineHandler({
  query: { '~standard': type({ 'authKeyName?': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiAccountIsEmailValidHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiAccountAuthKeysHandler = defineHandler({
  response: { '~standard': type(AuthKeyDtoSchema).array()['~standard'] },
})

export const postApiAccountRotateAuthKeyHandler = defineHandler({
  query: {
    '~standard': type({
      'authKeyId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': RotateAuthKeyRequestDtoSchema['~standard'] },
  response: { '~standard': AuthKeyDtoSchema['~standard'] },
})

export const postApiAccountCreateAuthKeyHandler = defineHandler({
  json: { '~standard': RotateAuthKeyRequestDtoSchema['~standard'] },
  response: { '~standard': AuthKeyDtoSchema['~standard'] },
})

export const deleteApiAccountAuthKeyHandler = defineHandler({
  query: {
    '~standard': type({
      'authKeyId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiActivityCurrentHandler = defineHandler({
  response: { '~standard': type(ReadingSessionDtoSchema).array()['~standard'] },
})

export const getApiAdminExistsHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiAnnotationAllFilteredHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': AnnotationFilterDtoSchema['~standard'] },
  response: { '~standard': type(AnnotationDtoSchema).array()['~standard'] },
})

export const getApiAnnotationAllHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(AnnotationDtoSchema).array()['~standard'] },
})

export const getApiAnnotationAllForSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AnnotationDtoSchema['~standard'] },
})

export const getApiAnnotationAnnotationIdHandler = defineHandler({
  param: {
    '~standard': type({
      annotationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AnnotationDtoSchema['~standard'] },
})

export const postApiAnnotationCreateHandler = defineHandler({
  json: { '~standard': AnnotationDtoSchema['~standard'] },
  response: { '~standard': AnnotationDtoSchema['~standard'] },
})

export const postApiAnnotationUpdateHandler = defineHandler({
  json: { '~standard': AnnotationDtoSchema['~standard'] },
  response: { '~standard': AnnotationDtoSchema['~standard'] },
})

export const postApiAnnotationLikeHandler = defineHandler({
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const postApiAnnotationUnlikeHandler = defineHandler({
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const deleteApiAnnotationHandler = defineHandler({
  query: {
    '~standard': type({
      'annotationId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiAnnotationBulkDeleteHandler = defineHandler({
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const postApiAnnotationExportFilterHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': AnnotationFilterDtoSchema['~standard'] },
})

export const postApiAnnotationExportHandler = defineHandler({
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getApiBookChapterIdBookInfoHandler = defineHandler({
  param: {
    '~standard': type({
      chapterId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BookInfoDtoSchema['~standard'] },
})

export const getApiBookChapterIdBookResourcesHandler = defineHandler({
  param: {
    '~standard': type({
      chapterId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'file?': 'string' })['~standard'] },
})

export const getApiBookChapterIdChaptersHandler = defineHandler({
  param: {
    '~standard': type({
      chapterId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BookChapterItemSchema).array()['~standard'] },
})

export const getApiBookChapterIdBookPageHandler = defineHandler({
  param: {
    '~standard': type({
      chapterId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiCblSyncHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiCblFileImportHandler = defineHandler({
  form: { '~standard': type({ 'cblFile?': 'File' })['~standard'] },
  response: { '~standard': CblSavedFileDtoSchema['~standard'] },
})

export const postApiCblUploadCblFileHandler = defineHandler({
  json: { '~standard': UploadUrlDtoSchema['~standard'] },
  response: { '~standard': CblSavedFileDtoSchema['~standard'] },
})

export const postApiCblRepoImportHandler = defineHandler({
  json: { '~standard': CblRepoImportRequestDtoSchema['~standard'] },
  response: { '~standard': type(CblSavedFileDtoSchema).array()['~standard'] },
})

export const postApiCblReValidateHandler = defineHandler({
  json: { '~standard': CblReValidateRequestDtoSchema['~standard'] },
  response: { '~standard': CblImportSummaryDtoSchema['~standard'] },
})

export const postApiCblFinalizeImportHandler = defineHandler({
  json: { '~standard': CblFinalizeRequestDtoSchema['~standard'] },
  response: { '~standard': CblImportSummaryDtoSchema['~standard'] },
})

export const getApiCblRemapRulesHandler = defineHandler({
  response: { '~standard': type(RemapRuleDtoSchema).array()['~standard'] },
})

export const postApiCblRemapRulesHandler = defineHandler({
  json: { '~standard': CreateRemapRuleDtoSchema['~standard'] },
  response: { '~standard': RemapRuleDtoSchema['~standard'] },
})

export const getApiCblRemapRulesAllHandler = defineHandler({
  response: { '~standard': type(RemapRuleDtoSchema).array()['~standard'] },
})

export const postApiCblRemapRulesIdPromoteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RemapRuleDtoSchema['~standard'] },
})

export const postApiCblRemapRulesIdDemoteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RemapRuleDtoSchema['~standard'] },
})

export const postApiCblRemapRulesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': UpdateRemapRuleDtoSchema['~standard'] },
  response: { '~standard': RemapRuleDtoSchema['~standard'] },
})

export const deleteApiCblRemapRulesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiCblBrowseHandler = defineHandler({
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
  response: { '~standard': CblRepoBrowseResultDtoSchema['~standard'] },
})

export const getApiChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ChapterDtoSchema['~standard'] },
})

export const deleteApiChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiChapterRestoreInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'syncPointId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ChapterRestoreInfoDtoSchema).array()['~standard'] },
})

export const postApiChapterDeleteMultipleHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': DeleteChaptersDtoSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiChapterUpdateHandler = defineHandler({
  json: { '~standard': UpdateChapterDtoSchema['~standard'] },
  response: { '~standard': ChapterDtoSchema['~standard'] },
})

export const getApiChapterChapterDetailPlusHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ChapterDetailPlusDtoSchema['~standard'] },
})

export const getApiCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      'ownedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortByLastModified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AppUserCollectionDtoSchema).array()['~standard'] },
})

export const deleteApiCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      'tagId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiCollectionSingleHandler = defineHandler({
  query: {
    '~standard': type({
      'collectionId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AppUserCollectionDtoSchema['~standard'] },
})

export const getApiCollectionAllSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ownedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AppUserCollectionDtoSchema).array()['~standard'] },
})

export const getApiCollectionNameExistsHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiCollectionUpdateHandler = defineHandler({
  json: { '~standard': AppUserCollectionDtoSchema['~standard'] },
  response: { '~standard': AppUserCollectionDtoSchema['~standard'] },
})

export const postApiCollectionPromoteMultipleHandler = defineHandler({
  json: { '~standard': PromoteCollectionsDtoSchema['~standard'] },
})

export const postApiCollectionDeleteMultipleHandler = defineHandler({
  json: { '~standard': DeleteCollectionsDtoSchema['~standard'] },
})

export const postApiCollectionUpdateForSeriesHandler = defineHandler({
  json: { '~standard': CollectionTagBulkAddDtoSchema['~standard'] },
})

export const postApiCollectionUpdateSeriesHandler = defineHandler({
  json: { '~standard': UpdateSeriesForTagDtoSchema['~standard'] },
})

export const getApiCollectionMalStacksHandler = defineHandler({
  response: { '~standard': type(MalStackDtoSchema).array()['~standard'] },
})

export const postApiCollectionImportStackHandler = defineHandler({
  json: { '~standard': MalStackDtoSchema['~standard'] },
})

export const getApiColorScapeSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ColorScapeDtoSchema['~standard'] },
})

export const getApiColorScapeVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ColorScapeDtoSchema['~standard'] },
})

export const getApiColorScapeChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ColorScapeDtoSchema['~standard'] },
})

export const getApiColorScapePersonHandler = defineHandler({
  query: {
    '~standard': type({
      'personId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ColorScapeDtoSchema['~standard'] },
})

export const getApiColorScapeReadingListHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ColorScapeDtoSchema['~standard'] },
})

export const getApiColorScapeCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      'collectionId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ColorScapeDtoSchema['~standard'] },
})

export const postApiDeviceCreateHandler = defineHandler({
  json: { '~standard': CreateEmailDeviceDtoSchema['~standard'] },
  response: { '~standard': EmailDeviceDtoSchema['~standard'] },
})

export const postApiDeviceUpdateHandler = defineHandler({
  json: { '~standard': UpdateEmailDeviceDtoSchema['~standard'] },
  response: { '~standard': EmailDeviceDtoSchema['~standard'] },
})

export const getApiDeviceHandler = defineHandler({
  response: { '~standard': type(EmailDeviceDtoSchema).array()['~standard'] },
})

export const deleteApiDeviceHandler = defineHandler({
  query: {
    '~standard': type({
      'deviceId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiDeviceSendToHandler = defineHandler({
  json: { '~standard': SendToEmailDeviceDtoSchema['~standard'] },
})

export const postApiDeviceSendSeriesToHandler = defineHandler({
  json: { '~standard': SendSeriesToEmailDeviceDtoSchema['~standard'] },
})

export const getApiDeviceClientDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ClientDeviceDtoSchema).array()['~standard'] },
})

export const getApiDeviceClientAllDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ClientDeviceDtoSchema).array()['~standard'] },
})

export const deleteApiDeviceClientDeviceHandler = defineHandler({
  query: {
    '~standard': type({
      'clientDeviceId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiDeviceClientUpdateNameHandler = defineHandler({
  json: { '~standard': UpdateClientDeviceNameDtoSchema['~standard'] },
})

export const getApiDownloadVolumeSizeHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )['~standard'],
  },
})

export const postApiDownloadBulkVolumeSizeHandler = defineHandler({
  json: { '~standard': BulkVolumeSizeRequestSchema['~standard'] },
  response: {
    '~standard': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getApiDownloadChapterSizeHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )['~standard'],
  },
})

export const postApiDownloadBulkChapterSizeHandler = defineHandler({
  json: { '~standard': BulkChapterSizeRequestSchema['~standard'] },
  response: {
    '~standard': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getApiDownloadSeriesSizeHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )['~standard'],
  },
})

export const getApiDownloadReadinglistSizeHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )['~standard'],
  },
})

export const postApiDownloadBulkReadinglistSizeHandler = defineHandler({
  json: { '~standard': BulkReadingListSizeRequestSchema['~standard'] },
  response: {
    '~standard': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postApiDownloadBulkSeriesSizeHandler = defineHandler({
  json: { '~standard': BulkSeriesSizeRequestSchema['~standard'] },
  response: {
    '~standard': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getApiDownloadVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'correlationId?': 'string',
    })['~standard'],
  },
})

export const getApiDownloadChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'correlationId?': 'string',
    })['~standard'],
  },
})

export const getApiDownloadSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'correlationId?': 'string',
    })['~standard'],
  },
})

export const postApiDownloadBookmarksHandler = defineHandler({
  json: { '~standard': DownloadBookmarkDtoSchema['~standard'] },
})

export const getApiEmailAllHandler = defineHandler({
  response: { '~standard': type(EmailHistoryDtoSchema).array()['~standard'] },
})

export const postApiFilterUpdateSeriesHandler = defineHandler({
  json: { '~standard': SeriesFilterV2DtoSchema['~standard'] },
})

export const postApiFilterUpdateReadingListHandler = defineHandler({
  json: { '~standard': ReadingListFilterDtoSchema['~standard'] },
})

export const postApiFilterUpdatePersonHandler = defineHandler({
  json: { '~standard': PersonFilterDtoSchema['~standard'] },
})

export const postApiFilterUpdateAnnotationHandler = defineHandler({
  json: { '~standard': AnnotationFilterDtoSchema['~standard'] },
})

export const getApiFilterHandler = defineHandler({
  response: { '~standard': type(SmartFilterDtoSchema).array()['~standard'] },
})

export const deleteApiFilterHandler = defineHandler({
  query: {
    '~standard': type({
      'filterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiFilterEncodeSeriesHandler = defineHandler({
  json: { '~standard': SeriesFilterV2DtoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiFilterEncodeReadingListHandler = defineHandler({
  json: { '~standard': ReadingListFilterDtoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiFilterEncodePersonHandler = defineHandler({
  json: { '~standard': PersonFilterDtoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiFilterEncodeAnnotationHandler = defineHandler({
  json: { '~standard': AnnotationFilterDtoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiFilterDecodeHandler = defineHandler({
  json: { '~standard': DecodeFilterDtoSchema['~standard'] },
  response: { '~standard': IFilterDtoSchema['~standard'] },
})

export const postApiFilterRenameHandler = defineHandler({
  query: {
    '~standard': type({
      'filterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      name: 'string',
    })['~standard'],
  },
})

export const getApiFontAllHandler = defineHandler({
  response: { '~standard': type(EpubFontDtoSchema).array()['~standard'] },
})

export const getApiFontHandler = defineHandler({
  query: {
    '~standard': type({
      'fontId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiFontHandler = defineHandler({
  query: {
    '~standard': type({
      'fontId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FontDeleteResultDtoSchema['~standard'] },
})

export const postApiFontUploadHandler = defineHandler({
  form: { '~standard': type({ 'formFile?': type('File').describe('') })['~standard'] },
  response: { '~standard': EpubFontDtoSchema['~standard'] },
})

export const postApiFontUploadByUrlHandler = defineHandler({
  query: { '~standard': type({ 'url?': 'string' })['~standard'] },
  response: { '~standard': type(EpubFontDtoSchema).array()['~standard'] },
})

export const getApiHealthHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getApiImageChapterCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageLibraryCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageVolumeCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageSeriesCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageCollectionCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'collectionTagId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageReadinglistCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageBookmarkHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageNum?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'imageOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageWebLinkHandler = defineHandler({
  query: { '~standard': type({ 'url?': 'string' })['~standard'] },
})

export const getApiImagePublisherHandler = defineHandler({
  query: { '~standard': type({ 'publisherName?': 'string' })['~standard'] },
})

export const getApiImagePersonCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'personId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageUserCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiImageCoverUploadHandler = defineHandler({
  query: { '~standard': type({ 'filename?': 'string' })['~standard'] },
})

export const getApiImageExternalSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ExternalCoverResponseDtoSchema).array()['~standard'] },
})

export const getApiImageExternalVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ExternalCoverResponseDtoSchema).array()['~standard'] },
})

export const getApiImageExternalChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ExternalCoverResponseDtoSchema).array()['~standard'] },
})

export const postApiKavitaPlusAuditEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': KavitaPlusAuditFilterDtoSchema['~standard'] },
  response: { '~standard': type(KavitaPlusAuditEntryDtoSchema).array()['~standard'] },
})

export const getApiKavitaPlusAuditEntriesSeriesSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': KavitaPlusAuditSeriesInfoDtoSchema['~standard'] },
})

export const getApiKavitaPlusAuditStatsHandler = defineHandler({
  response: { '~standard': KavitaPlusAuditStatsDtoSchema['~standard'] },
})

export const getApiKavitaPlusAuditMyStatsHandler = defineHandler({
  response: { '~standard': KavitaPlusMyAuditStatsDtoSchema['~standard'] },
})

export const postApiKavitaPlusAuditMyActivityHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': KavitaPlusAuditFilterDtoSchema['~standard'] },
  response: { '~standard': type(KavitaPlusAuditEntryDtoSchema).array()['~standard'] },
})

export const getApiKavitaPlusAuditFailedScrobbleEventsHandler = defineHandler({
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiV3ContentBookIdAnnotationsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchApiV3ContentBookIdAnnotationsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string' })['~standard'] },
})

export const postApiV3ContentCheckforchangesHandler = defineHandler({})

export const getApiKoreaderApiKeyUsersAuthHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const putApiKoreaderApiKeySyncsProgressHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  json: { '~standard': KoreaderBookDtoSchema['~standard'] },
  response: { '~standard': KoreaderProgressUpdateDtoSchema['~standard'] },
})

export const getApiKoreaderApiKeySyncsProgressEbookHashHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string', ebookHash: 'string' })['~standard'] },
})

export const postApiLibraryCreateHandler = defineHandler({
  json: { '~standard': UpdateLibraryDtoSchema['~standard'] },
  response: { '~standard': LibraryDtoSchema['~standard'] },
})

export const getApiLibraryListHandler = defineHandler({
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
  response: { '~standard': type(DirectoryDtoSchema).array()['~standard'] },
})

export const postApiLibraryHasFilesAtRootHandler = defineHandler({
  json: { '~standard': CheckForFilesInFolderRootsDtoSchema['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiLibraryHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': LibraryDtoSchema['~standard'] },
})

export const getApiLibraryLibrariesHandler = defineHandler({
  response: { '~standard': type(LibraryDtoSchema).array()['~standard'] },
})

export const getApiLibraryUserLibrariesHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(LibraryDtoSchema).array()['~standard'] },
})

export const getApiLibraryJumpBarHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(JumpKeyDtoSchema).array()['~standard'] },
})

export const postApiLibraryGrantAccessHandler = defineHandler({
  json: { '~standard': UpdateLibraryForUserDtoSchema['~standard'] },
  response: { '~standard': MemberDtoSchema['~standard'] },
})

export const postApiLibraryScanHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiLibraryFolderWatchRetryHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': FolderWatchStatusDtoSchema['~standard'] },
})

export const getApiLibraryWatchStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': FolderWatchStatusDtoSchema['~standard'] },
})

export const postApiLibraryScanMultipleHandler = defineHandler({
  json: { '~standard': BulkActionDtoSchema['~standard'] },
})

export const postApiLibraryScanAllHandler = defineHandler({
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiLibraryRefreshMetadataHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forceColorscape?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiLibraryRefreshMetadataMultipleHandler = defineHandler({
  query: {
    '~standard': type({
      'forceColorscape?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': BulkActionDtoSchema['~standard'] },
})

export const postApiLibraryCopySettingsFromHandler = defineHandler({
  json: { '~standard': CopySettingsFromLibraryDtoSchema['~standard'] },
})

export const postApiLibraryScanFolderHandler = defineHandler({
  json: { '~standard': ScanFolderDtoSchema['~standard'] },
})

export const deleteApiLibraryDeleteHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteApiLibraryDeleteMultipleHandler = defineHandler({
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getApiLibraryNameExistsHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiLibraryUpdateHandler = defineHandler({
  json: { '~standard': UpdateLibraryDtoSchema['~standard'] },
})

export const getApiLibraryMetadataProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryType?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4 | 5')
        .describe(
          'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
        ),
    })['~standard'],
  },
  response: { '~standard': type(MetadataProviderSchema).array()['~standard'] },
})

export const getApiLibraryMetadataEnabledLibrariesHandler = defineHandler({
  response: { '~standard': type(LibraryTypeSchema).array()['~standard'] },
})

export const getApiLibraryScrobbleEnabledLibrariesHandler = defineHandler({
  response: { '~standard': type(LibraryTypeSchema).array()['~standard'] },
})

export const getApiLibraryTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': LibraryTypeSchema['~standard'] },
})

export const getApiLicenseValidLicenseHandler = defineHandler({
  query: {
    '~standard': type({
      'forceCheck?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiLicenseHasLicenseHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiLicenseInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'forceCheck?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': LicenseInfoDtoSchema['~standard'] },
})

export const postApiLicenseHandler = defineHandler({
  json: { '~standard': UpdateLicenseDtoSchema['~standard'] },
  response: { '~standard': KavitaPlusRegisterResultDtoSchema['~standard'] },
})

export const deleteApiLicenseHandler = defineHandler({})

export const postApiLicenseResetHandler = defineHandler({
  json: { '~standard': UpdateLicenseDtoSchema['~standard'] },
})

export const postApiLicenseResendLicenseHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiLicenseProviderHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'forceCheck?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(KavitaPlusProviderHealthSnapshotDtoSchema).array()['~standard'] },
})

export const getApiLicenseStatsHandler = defineHandler({
  response: { '~standard': KavitaPlusLicenseUsageDtoSchema['~standard'] },
})

export const deleteApiLicenseCancelHandler = defineHandler({
  json: { '~standard': CancelKavitaPlusLicenseDtoSchema['~standard'] },
})

export const getApiLicenseProductsHandler = defineHandler({
  response: { '~standard': type(KavitaPlusProductInfoDtoSchema).array()['~standard'] },
})

export const postApiLicenseRenewHandler = defineHandler({
  json: { '~standard': RenewKavitaPlusLicenseDtoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiLicenseChangeEmailHandler = defineHandler({
  json: { '~standard': ChangeEmailOnLicenseDtoSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiLocaleHandler = defineHandler({
  response: { '~standard': type(KavitaLocaleSchema).array()['~standard'] },
})

export const postApiManageSeriesMetadataHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ManageMatchFilterDtoSchema['~standard'] },
  response: { '~standard': type(ManageMatchSeriesDtoSchema).array()['~standard'] },
})

export const getApiManageMatchedSeriesCountsHandler = defineHandler({
  response: { '~standard': MatchedExternalSeriesCountDtoSchema['~standard'] },
})

export const getApiMetadataGenresHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryIds?': 'string',
      'context?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 4')
        .describe('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard'),
    })['~standard'],
  },
  response: { '~standard': type(GenreTagDtoSchema).array()['~standard'] },
})

export const postApiMetadataGenresWithCountsHandler = defineHandler({
  json: { '~standard': UserParamsSchema['~standard'] },
  response: { '~standard': type(BrowseGenreDtoSchema).array()['~standard'] },
})

export const getApiMetadataPeopleByRoleHandler = defineHandler({
  query: {
    '~standard': type({
      'role?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15))
        .describe(
          'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
        ),
    })['~standard'],
  },
  response: { '~standard': type(PersonDtoSchema).array()['~standard'] },
})

export const getApiMetadataPeopleHandler = defineHandler({
  query: { '~standard': type({ 'libraryIds?': 'string' })['~standard'] },
  response: { '~standard': type(PersonDtoSchema).array()['~standard'] },
})

export const getApiMetadataTagsHandler = defineHandler({
  query: { '~standard': type({ 'libraryIds?': 'string' })['~standard'] },
  response: { '~standard': type(TagDtoSchema).array()['~standard'] },
})

export const getApiMetadataReadinglistTagsHandler = defineHandler({
  response: { '~standard': type(ReadingListTagDtoSchema).array()['~standard'] },
})

export const postApiMetadataTagsWithCountsHandler = defineHandler({
  json: { '~standard': UserParamsSchema['~standard'] },
  response: { '~standard': type(BrowseTagDtoSchema).array()['~standard'] },
})

export const getApiMetadataAgeRatingsHandler = defineHandler({
  query: { '~standard': type({ 'libraryIds?': 'string' })['~standard'] },
  response: { '~standard': type(AgeRatingDtoSchema).array()['~standard'] },
})

export const getApiMetadataPublicationStatusHandler = defineHandler({
  query: { '~standard': type({ 'libraryIds?': 'string' })['~standard'] },
  response: { '~standard': type(AgeRatingDtoSchema).array()['~standard'] },
})

export const getApiMetadataLanguagesHandler = defineHandler({
  query: { '~standard': type({ 'libraryIds?': 'string' })['~standard'] },
  response: { '~standard': type(LanguageDtoSchema).array()['~standard'] },
})

export const getApiMetadataAllLanguagesHandler = defineHandler({
  response: { '~standard': type(LanguageDtoSchema).array()['~standard'] },
})

export const getApiMetadataAllBcp47LanguagesHandler = defineHandler({
  response: { '~standard': type(LanguageDtoSchema).array()['~standard'] },
})

export const getApiMetadataLanguageTitleHandler = defineHandler({
  query: { '~standard': type({ 'code?': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiMetadataSeriesDetailPlusHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'libraryType?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4 | 5')
        .describe(
          'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
        ),
    })['~standard'],
  },
  response: { '~standard': SeriesDetailPlusDtoSchema['~standard'] },
})

export const getApiOAuthStartHandler = defineHandler({
  query: {
    '~standard': type({
      'upstream?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4')
        .describe(
          'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
        ),
    })['~standard'],
  },
})

export const getApiOAuthCallbackHandler = defineHandler({
  query: {
    '~standard': type({
      'upstream?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4')
        .describe(
          'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
        ),
      'token?': 'string',
      'apiKey?': 'string',
      'refreshToken?': 'string',
      'expiresIn?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const postApiOpdsApiKeyHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const getApiOpdsApiKeySmartFiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiKey: 'string',
      filterId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeySmartFiltersHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyLibrariesHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyWantToReadHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyCollectionsHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyCollectionsCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collectionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      apiKey: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyReadingListHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyReadingListReadingListIdHandler = defineHandler({
  param: {
    '~standard': type({
      readingListId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      apiKey: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyLibrariesLibraryIdHandler = defineHandler({
  param: {
    '~standard': type({
      libraryId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      apiKey: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyRecentlyAddedHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyRecentlyUpdatedHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyOnDeckHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeySeriesHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
})

export const getApiOpdsApiKeySearchHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const getApiOpdsApiKeySeriesSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiKey: 'string',
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiKey: 'string',
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      volumeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdHandler = defineHandler({
  param: {
    '~standard': type({
      apiKey: 'string',
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      volumeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      chapterId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilenameHandler =
  defineHandler({
    param: {
      '~standard': type({
        apiKey: 'string',
        seriesId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        volumeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        chapterId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        filename: 'string',
      })['~standard'],
    },
  })

export const getApiOpdsApiKeyImageHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'saveProgress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiOpdsApiKeyFaviconHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const postApiPanelsSaveProgressHandler = defineHandler({
  query: { '~standard': type({ 'apiKey?': 'string' })['~standard'] },
  json: { '~standard': ProgressDtoSchema['~standard'] },
})

export const getApiPanelsGetProgressHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProgressDtoSchema['~standard'] },
})

export const getApiPersonHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': PersonDtoSchema['~standard'] },
})

export const getApiPersonSearchHandler = defineHandler({
  query: { '~standard': type({ 'queryString?': 'string' })['~standard'] },
  response: { '~standard': type(PersonDtoSchema).array()['~standard'] },
})

export const getApiPersonRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'personId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(PersonRoleSchema).array()['~standard'] },
})

export const postApiPersonAllHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': PersonFilterDtoSchema['~standard'] },
  response: { '~standard': type(BrowsePersonDtoSchema).array()['~standard'] },
})

export const postApiPersonUpdateHandler = defineHandler({
  json: { '~standard': UpdatePersonDtoSchema['~standard'] },
  response: { '~standard': PersonDtoSchema['~standard'] },
})

export const getApiPersonCoversdbImageHandler = defineHandler({
  query: {
    '~standard': type({
      'personId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiPersonSeriesKnownForHandler = defineHandler({
  query: {
    '~standard': type({
      'personId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const getApiPersonChaptersByRoleHandler = defineHandler({
  query: {
    '~standard': type({
      'personId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'role?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15))
        .describe(
          'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
        ),
    })['~standard'],
  },
  response: { '~standard': type(StandaloneChapterDtoSchema).array()['~standard'] },
})

export const postApiPersonMergeHandler = defineHandler({
  json: { '~standard': PersonMergeDtoSchema['~standard'] },
  response: { '~standard': PersonDtoSchema['~standard'] },
})

export const postApiPersonValidAliasHandler = defineHandler({
  json: { '~standard': PersonAliasCheckDtoSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiPluginAuthenticateHandler = defineHandler({
  query: { '~standard': type({ apiKey: 'string', pluginName: 'string' })['~standard'] },
  response: { '~standard': UserDtoSchema['~standard'] },
})

export const getApiPluginVersionHandler = defineHandler({
  query: { '~standard': type({ apiKey: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiPluginAuthkeyExpiresHandler = defineHandler({
  response: { '~standard': AuthKeyExpiresAtDtoSchema['~standard'] },
})

export const getApiPluginParseHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'libraryType?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4 | 5')
        .describe(
          'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
        ),
    })['~standard'],
  },
  response: { '~standard': ParseResultDtoSchema['~standard'] },
})

export const postApiPluginParseBulkHandler = defineHandler({
  json: { '~standard': ParseBulkRequestDtoSchema['~standard'] },
  response: { '~standard': ParseBulkResponseDtoSchema['~standard'] },
})

export const postApiRatingSeriesHandler = defineHandler({
  json: { '~standard': UpdateRatingDtoSchema['~standard'] },
})

export const postApiRatingChapterHandler = defineHandler({
  json: { '~standard': UpdateRatingDtoSchema['~standard'] },
})

export const getApiRatingOverallSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RatingDtoSchema['~standard'] },
})

export const getApiRatingOverallChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RatingDtoSchema['~standard'] },
})

export const getApiReaderPdfHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
      'extractPdf?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiReaderImageHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
      'extractPdf?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiReaderThumbnailHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageNum?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
})

export const getApiReaderBookmarkImageHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiReaderFileDimensionsHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'extractPdf?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(FileDimensionDtoSchema).array()['~standard'] },
})

export const getApiReaderChapterInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'extractPdf?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeDimensions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ChapterInfoDtoSchema['~standard'] },
})

export const getApiReaderBookmarkInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeDimensions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BookmarkInfoDtoSchema['~standard'] },
})

export const postApiReaderMarkChapterReadHandler = defineHandler({
  json: { '~standard': MarkChapterReadDtoSchema['~standard'] },
})

export const postApiReaderMarkReadHandler = defineHandler({
  json: { '~standard': MarkReadDtoSchema['~standard'] },
})

export const postApiReaderMarkUnreadHandler = defineHandler({
  json: { '~standard': MarkReadDtoSchema['~standard'] },
})

export const postApiReaderMarkVolumeUnreadHandler = defineHandler({
  json: { '~standard': MarkVolumeReadDtoSchema['~standard'] },
})

export const postApiReaderMarkVolumeReadHandler = defineHandler({
  json: { '~standard': MarkVolumeReadDtoSchema['~standard'] },
})

export const postApiReaderMarkMultipleReadHandler = defineHandler({
  json: { '~standard': MarkVolumesReadDtoSchema['~standard'] },
})

export const postApiReaderMarkMultipleUnreadHandler = defineHandler({
  json: { '~standard': MarkVolumesReadDtoSchema['~standard'] },
})

export const postApiReaderMarkMultipleSeriesReadHandler = defineHandler({
  json: { '~standard': MarkMultipleSeriesAsReadDtoSchema['~standard'] },
})

export const postApiReaderMarkMultipleSeriesUnreadHandler = defineHandler({
  json: { '~standard': MarkMultipleSeriesAsReadDtoSchema['~standard'] },
})

export const getApiReaderGetProgressHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ProgressDtoSchema['~standard'] },
})

export const postApiReaderProgressHandler = defineHandler({
  json: { '~standard': ProgressDtoSchema['~standard'] },
})

export const getApiReaderContinuePointHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ChapterDtoSchema['~standard'] },
})

export const getApiReaderHasProgressHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiReaderChapterBookmarksHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BookmarkDtoSchema).array()['~standard'] },
})

export const postApiReaderAllBookmarksHandler = defineHandler({
  json: { '~standard': SeriesFilterV2DtoSchema['~standard'] },
  response: { '~standard': type(BookmarkDtoSchema).array()['~standard'] },
})

export const postApiReaderRemoveBookmarksHandler = defineHandler({
  json: { '~standard': RemoveBookmarkForSeriesDtoSchema['~standard'] },
})

export const postApiReaderBulkRemoveBookmarksHandler = defineHandler({
  json: { '~standard': BulkRemoveBookmarkForSeriesDtoSchema['~standard'] },
})

export const getApiReaderVolumeBookmarksHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BookmarkDtoSchema).array()['~standard'] },
})

export const getApiReaderSeriesBookmarksHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BookmarkDtoSchema).array()['~standard'] },
})

export const postApiReaderBookmarkHandler = defineHandler({
  json: { '~standard': BookmarkDtoSchema['~standard'] },
})

export const postApiReaderUnbookmarkHandler = defineHandler({
  json: { '~standard': BookmarkDtoSchema['~standard'] },
})

export const getApiReaderNextChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'currentChapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiReaderPrevChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'currentChapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiReaderTimeLeftHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HourEstimateRangeDtoSchema['~standard'] },
})

export const getApiReaderTimeLeftForChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HourEstimateRangeDtoSchema['~standard'] },
})

export const getApiReaderPtocHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(PersonalToCDtoSchema).array()['~standard'] },
})

export const deleteApiReaderPtocHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageNum?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'title?': 'string',
    })['~standard'],
  },
})

export const postApiReaderCreatePtocHandler = defineHandler({
  json: { '~standard': CreatePersonalToCDtoSchema['~standard'] },
})

export const getApiReaderPromptRereadSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RereadDtoSchema['~standard'] },
})

export const getApiReaderPromptRereadVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RereadDtoSchema['~standard'] },
})

export const getApiReaderPromptRereadChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RereadDtoSchema['~standard'] },
})

export const getApiReaderFirstProgressDateHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )['~standard'],
  },
})

export const getApiReadingListHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ReadingListDtoSchema['~standard'] },
})

export const deleteApiReadingListHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiReadingListListsHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includePromoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortByLastModified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ReadingListDtoSchema).array()['~standard'] },
})

export const postApiReadingListAllHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ReadingListFilterDtoSchema['~standard'] },
  response: { '~standard': type(ReadingListDtoSchema).array()['~standard'] },
})

export const getApiReadingListListsForSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ReadingListDtoSchema).array()['~standard'] },
})

export const getApiReadingListListsForChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ReadingListDtoSchema).array()['~standard'] },
})

export const getApiReadingListItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ReadingListItemDtoSchema).array()['~standard'] },
})

export const postApiReadingListUpdatePositionHandler = defineHandler({
  json: { '~standard': UpdateReadingListPositionSchema['~standard'] },
})

export const postApiReadingListDeleteItemHandler = defineHandler({
  json: { '~standard': UpdateReadingListPositionSchema['~standard'] },
})

export const postApiReadingListRemoveReadHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiReadingListCreateHandler = defineHandler({
  json: { '~standard': CreateReadingListDtoSchema['~standard'] },
  response: { '~standard': ReadingListDtoSchema['~standard'] },
})

export const postApiReadingListUpdateHandler = defineHandler({
  json: { '~standard': UpdateReadingListDtoSchema['~standard'] },
  response: { '~standard': ReadingListDtoSchema['~standard'] },
})

export const postApiReadingListUpdateBySeriesHandler = defineHandler({
  json: { '~standard': UpdateReadingListBySeriesDtoSchema['~standard'] },
})

export const postApiReadingListUpdateByMultipleHandler = defineHandler({
  json: { '~standard': UpdateReadingListByMultipleDtoSchema['~standard'] },
})

export const postApiReadingListUpdateByMultipleSeriesHandler = defineHandler({
  json: { '~standard': UpdateReadingListByMultipleSeriesDtoSchema['~standard'] },
})

export const postApiReadingListUpdateByVolumeHandler = defineHandler({
  json: { '~standard': UpdateReadingListByVolumeDtoSchema['~standard'] },
})

export const postApiReadingListUpdateByChapterHandler = defineHandler({
  json: { '~standard': UpdateReadingListByChapterDtoSchema['~standard'] },
})

export const getApiReadingListPeopleHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'role?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15))
        .describe(
          'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
        ),
    })['~standard'],
  },
  response: { '~standard': type(PersonDtoSchema).array()['~standard'] },
})

export const getApiReadingListAllPeopleHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(PersonDtoSchema).array()['~standard'] },
})

export const getApiReadingListNextChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'currentChapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiReadingListPrevChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'currentChapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiReadingListNameExistsHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiReadingListPromoteMultipleHandler = defineHandler({
  json: { '~standard': PromoteReadingListsDtoSchema['~standard'] },
})

export const postApiReadingListDeleteMultipleHandler = defineHandler({
  json: { '~standard': DeleteReadingListsDtoSchema['~standard'] },
})

export const getApiReadingListInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ReadingListInfoDtoSchema['~standard'] },
})

export const postApiReadingListExportAsCblHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'asV2?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiReadingListRegenerateCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'readingListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiReadingProfileAllHandler = defineHandler({
  response: { '~standard': type(UserReadingProfileDtoSchema).array()['~standard'] },
})

export const getApiReadingProfileLibraryIdSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      libraryId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'skipImplicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'deviceId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UserReadingProfileDtoSchema['~standard'] },
})

export const getApiReadingProfileSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserReadingProfileDtoSchema).array()['~standard'] },
})

export const postApiReadingProfileSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'deviceId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': UserReadingProfileDtoSchema['~standard'] },
  response: { '~standard': UserReadingProfileDtoSchema['~standard'] },
})

export const getApiReadingProfileLibraryHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserReadingProfileDtoSchema).array()['~standard'] },
})

export const postApiReadingProfileCreateHandler = defineHandler({
  json: { '~standard': UserReadingProfileDtoSchema['~standard'] },
  response: { '~standard': UserReadingProfileDtoSchema['~standard'] },
})

export const postApiReadingProfilePromoteHandler = defineHandler({
  query: {
    '~standard': type({
      'profileId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'deviceId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UserReadingProfileDtoSchema['~standard'] },
})

export const postApiReadingProfileUpdateParentHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'deviceId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': UserReadingProfileDtoSchema['~standard'] },
  response: { '~standard': UserReadingProfileDtoSchema['~standard'] },
})

export const postApiReadingProfileHandler = defineHandler({
  json: { '~standard': UserReadingProfileDtoSchema['~standard'] },
  response: { '~standard': UserReadingProfileDtoSchema['~standard'] },
})

export const deleteApiReadingProfileHandler = defineHandler({
  query: {
    '~standard': type({
      'profileId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiReadingProfileSeriesSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const deleteApiReadingProfileSeriesSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiReadingProfileLibraryLibraryIdHandler = defineHandler({
  param: {
    '~standard': type({
      libraryId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const deleteApiReadingProfileLibraryLibraryIdHandler = defineHandler({
  param: {
    '~standard': type({
      libraryId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiReadingProfileBulkHandler = defineHandler({
  json: { '~standard': BulkSetSeriesProfilesSchema['~standard'] },
})

export const postApiReadingProfileSetDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'profileId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const postApiReviewSeriesHandler = defineHandler({
  json: { '~standard': UpdateUserReviewDtoSchema['~standard'] },
  response: { '~standard': UserReviewDtoSchema['~standard'] },
})

export const deleteApiReviewSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiReviewChapterHandler = defineHandler({
  json: { '~standard': UpdateUserReviewDtoSchema['~standard'] },
  response: { '~standard': UserReviewDtoSchema['~standard'] },
})

export const deleteApiReviewChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiReviewAllHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rating?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'filterQuery?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserReviewExtendedDtoSchema).array()['~standard'] },
})

export const getApiReviewMySeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UserRatingAndReviewDtoSchema['~standard'] },
})

export const getApiScrobblingScrobbleSettingsHandler = defineHandler({
  response: { '~standard': type(ScrobbleProviderDtoSchema).array()['~standard'] },
})

export const postApiScrobblingUpdateScrobbleSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'provider?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 5 | 6')
        .describe(
          'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
        ),
    })['~standard'],
  },
  json: { '~standard': ScrobbleProviderSettingsDtoSchema['~standard'] },
})

export const postApiScrobblingUpdateUserScrobbleProviderHandler = defineHandler({
  json: { '~standard': UpdateScrobbleProviderDtoSchema['~standard'] },
})

export const postApiScrobblingGenerateScrobbleEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'scrobbleProvider?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 5 | 6')
        .describe(
          'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
        ),
    })['~standard'],
  },
})

export const postApiScrobblingGenerateScrobbleEventsAllHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiScrobblingTokenExpiredHandler = defineHandler({
  query: {
    '~standard': type({
      'provider?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 5 | 6')
        .describe(
          'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
        ),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiScrobblingExpiredTokensHandler = defineHandler({
  response: { '~standard': type(ScrobbleProviderSchema).array()['~standard'] },
})

export const getApiScrobblingScrobbleErrorsHandler = defineHandler({
  response: { '~standard': type(ScrobbleErrorDtoSchema).array()['~standard'] },
})

export const postApiScrobblingClearErrorsHandler = defineHandler({})

export const postApiScrobblingScrobbleEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ScrobbleEventFilterSchema['~standard'] },
  response: { '~standard': type(ScrobbleEventDtoSchema).array()['~standard'] },
})

export const getApiScrobblingHoldsHandler = defineHandler({
  response: { '~standard': type(ScrobbleHoldDtoSchema).array()['~standard'] },
})

export const getApiScrobblingHasHoldHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiScrobblingLibraryAllowsScrobblingHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiScrobblingAddHoldHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiScrobblingRemoveHoldHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiScrobblingBulkRemoveEventsHandler = defineHandler({
  json: {
    '~standard': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array()['~standard'],
  },
})

export const deleteApiScrobblingRemoveErrorIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiScrobblingRetryScrobbleHandler = defineHandler({
  json: { '~standard': KavitaPlusAuditEntryDtoSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiScrobblingNextScrobbleTimeHandler = defineHandler({
  response: {
    '~standard': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null')['~standard'],
  },
})

export const getApiSearchSeriesForMangafileHandler = defineHandler({
  query: {
    '~standard': type({
      'mangaFileId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SeriesDtoSchema['~standard'] },
})

export const getApiSearchSeriesForChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SeriesDtoSchema['~standard'] },
})

export const getApiSearchSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'queryString?': 'string',
      'includeChapterAndFiles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': SearchResultGroupDtoSchema['~standard'] },
})

export const getApiSearchChaptersBySeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ChapterDtoSchema).array()['~standard'] },
})

export const postApiSeriesV2Handler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SeriesFilterV2DtoSchema['~standard'] },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const getApiSeriesSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SeriesDtoSchema['~standard'] },
})

export const deleteApiSeriesSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiSeriesDeleteMultipleHandler = defineHandler({
  json: { '~standard': DeleteSeriesDtoSchema['~standard'] },
})

export const getApiSeriesVolumesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(VolumeDtoSchema).array()['~standard'] },
})

export const getApiSeriesVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': VolumeDtoSchema['~standard'] },
})

export const getApiSeriesChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ChapterDtoSchema['~standard'] },
})

export const postApiSeriesUpdateHandler = defineHandler({
  json: { '~standard': UpdateSeriesDtoSchema['~standard'] },
  response: { '~standard': SeriesDtoSchema['~standard'] },
})

export const postApiSeriesRecentlyAddedV2Handler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SeriesFilterV2DtoSchema['~standard'] },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const postApiSeriesRecentlyUpdatedSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GroupedSeriesDtoSchema).array()['~standard'] },
})

export const postApiSeriesAllV2Handler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'context?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 4')
        .describe('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard'),
    })['~standard'],
  },
  json: { '~standard': SeriesFilterV2DtoSchema['~standard'] },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const postApiSeriesOnDeckHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const postApiSeriesRemoveFromOnDeckHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiSeriesCurrentlyReadingHandler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const postApiSeriesRefreshMetadataHandler = defineHandler({
  json: { '~standard': RefreshSeriesDtoSchema['~standard'] },
})

export const postApiSeriesScanHandler = defineHandler({
  json: { '~standard': RefreshSeriesDtoSchema['~standard'] },
})

export const postApiSeriesAnalyzeHandler = defineHandler({
  json: { '~standard': RefreshSeriesDtoSchema['~standard'] },
})

export const getApiSeriesMetadataHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SeriesMetadataDtoSchema['~standard'] },
})

export const postApiSeriesMetadataHandler = defineHandler({
  json: { '~standard': UpdateSeriesMetadataDtoSchema['~standard'] },
})

export const getApiSeriesSeriesByCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      'collectionId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const postApiSeriesSeriesByIdsHandler = defineHandler({
  json: { '~standard': SeriesByIdsDtoSchema['~standard'] },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const getApiSeriesAgeRatingHandler = defineHandler({
  query: {
    '~standard': type({
      'ageRating?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiSeriesSeriesDetailHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SeriesDetailDtoSchema['~standard'] },
})

export const getApiSeriesRelatedHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'relation?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16))
        .describe(
          'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
        ),
    })['~standard'],
  },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const getApiSeriesAllRelatedHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RelatedSeriesDtoSchema['~standard'] },
})

export const postApiSeriesUpdateRelatedHandler = defineHandler({
  json: { '~standard': UpdateRelatedSeriesDtoSchema['~standard'] },
})

export const getApiSeriesExternalSeriesDetailHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'aniListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'malId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'mangaBakaId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'hardcoverId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'recommendedSeriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ExternalSeriesDetailDtoSchema['~standard'] },
})

export const getApiSeriesNextExpectedHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': NextExpectedChapterDtoSchema['~standard'] },
})

export const postApiSeriesMatchHandler = defineHandler({
  json: { '~standard': MatchSeriesDtoSchema['~standard'] },
  response: { '~standard': MatchSeriesResultDtoSchema['~standard'] },
})

export const postApiSeriesUpdateMatchHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'provider?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('2 | 3 | 4')
        .describe('Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup'),
    })['~standard'],
  },
  json: { '~standard': ExternalMetadataIdsDtoSchema['~standard'] },
})

export const postApiSeriesDontMatchHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'dontMatch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiSeriesMatchInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MatchSeriesInfoDtoSchema['~standard'] },
})

export const getApiSeriesSeriesWithAnnotationsHandler = defineHandler({
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const postApiServerClearCacheHandler = defineHandler({})

export const postApiServerCleanupWantToReadHandler = defineHandler({})

export const postApiServerCleanupHandler = defineHandler({})

export const postApiServerBackupDbHandler = defineHandler({})

export const postApiServerAnalyzeFilesHandler = defineHandler({})

export const getApiServerServerInfoSlimHandler = defineHandler({
  response: { '~standard': ServerInfoSlimDtoSchema['~standard'] },
})

export const postApiServerConvertMediaHandler = defineHandler({})

export const getApiServerLogsHandler = defineHandler({})

export const postApiServerDebugExportHandler = defineHandler({})

export const getApiServerDebugExportExportIdHandler = defineHandler({
  param: { '~standard': type({ exportId: 'string' })['~standard'] },
})

export const getApiServerCheckForUpdatesHandler = defineHandler({})

export const getApiServerCheckUpdateHandler = defineHandler({
  query: {
    '~standard': type({
      'forceRefresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateNotificationDtoSchema['~standard'] },
})

export const getApiServerCheckOutOfDateHandler = defineHandler({
  query: {
    '~standard': type({
      'stableOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiServerChangelogHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UpdateNotificationDtoSchema).array()['~standard'] },
})

export const getApiServerJobsHandler = defineHandler({
  response: { '~standard': type(JobDtoSchema).array()['~standard'] },
})

export const getApiServerActivityHandler = defineHandler({
  response: { '~standard': ActivitySnapshotDtoSchema['~standard'] },
})

export const getApiServerMediaErrorsHandler = defineHandler({
  response: { '~standard': type(MediaErrorDtoSchema).array()['~standard'] },
})

export const postApiServerMediaErrorsDismissHandler = defineHandler({
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const postApiServerMediaErrorsUndismissHandler = defineHandler({
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getApiServerMediaErrorsForSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(MediaErrorDtoSchema).array()['~standard'] },
})

export const postApiServerClearMediaAlertsHandler = defineHandler({})

export const postApiServerBustKavitaplusCacheHandler = defineHandler({})

export const postApiServerSyncThemesHandler = defineHandler({})

export const getApiServerIsTaskRunningHandler = defineHandler({
  query: { '~standard': type({ 'methodName?': 'string', 'queue?': 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiSettingsBaseUrlHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getApiSettingsHandler = defineHandler({
  response: { '~standard': ServerSettingDtoSchema['~standard'] },
})

export const postApiSettingsHandler = defineHandler({
  json: { '~standard': ServerSettingDtoSchema['~standard'] },
  response: { '~standard': ServerSettingDtoSchema['~standard'] },
})

export const postApiSettingsResetHandler = defineHandler({
  response: { '~standard': ServerSettingDtoSchema['~standard'] },
})

export const postApiSettingsResetIpAddressesHandler = defineHandler({
  response: { '~standard': ServerSettingDtoSchema['~standard'] },
})

export const postApiSettingsResetBaseUrlHandler = defineHandler({
  response: { '~standard': ServerSettingDtoSchema['~standard'] },
})

export const getApiSettingsIsEmailSetupHandler = defineHandler({
  query: {
    '~standard': type({
      'forDevice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiSettingsTaskFrequenciesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiSettingsLibraryTypesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiSettingsLogLevelsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiSettingsOpdsEnabledHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiSettingsKoboEnabledHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiSettingsKepubifySupportedHandler = defineHandler({
  response: { '~standard': KepubifyStatusDtoSchema['~standard'] },
})

export const postApiSettingsKepubifyHandler = defineHandler({
  json: { '~standard': UpdateKepubifyDtoSchema['~standard'] },
  response: { '~standard': KepubifyStatusDtoSchema['~standard'] },
})

export const getApiSettingsIsValidCronHandler = defineHandler({
  query: { '~standard': type({ 'cronExpression?': 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiSettingsTestEmailUrlHandler = defineHandler({
  response: { '~standard': EmailTestResultDtoSchema['~standard'] },
})

export const getApiSettingsMetadataSettingsHandler = defineHandler({
  response: { '~standard': MetadataSettingsDtoSchema['~standard'] },
})

export const postApiSettingsMetadataSettingsHandler = defineHandler({
  json: { '~standard': MetadataSettingsDtoSchema['~standard'] },
  response: { '~standard': MetadataSettingsDtoSchema['~standard'] },
})

export const postApiSettingsRunMetadataMappingsHandler = defineHandler({
  json: { '~standard': RunMetadataMappingsRequestDtoSchema['~standard'] },
})

export const postApiSettingsImportFieldMappingsHandler = defineHandler({
  json: { '~standard': ImportFieldMappingsDtoSchema['~standard'] },
  response: { '~standard': FieldMappingsImportResultDtoSchema['~standard'] },
})

export const getApiSettingsOidcHandler = defineHandler({
  response: { '~standard': OidcPublicConfigDtoSchema['~standard'] },
})

export const postApiSettingsResetExternalIdsHandler = defineHandler({})

export const postApiSettingsIsValidAuthorityHandler = defineHandler({
  json: { '~standard': AuthorityValidationDtoSchema['~standard'] },
  response: { '~standard': AuthorityValidationResultSchema['~standard'] },
})

export const getApiStatsServerStatsHandler = defineHandler({
  response: { '~standard': ServerStatisticsDtoSchema['~standard'] },
})

export const getApiStatsServerCountPublicationStatusHandler = defineHandler({
  response: { '~standard': type(PublicationStatusStatCountSchema).array()['~standard'] },
})

export const getApiStatsServerCountMangaFormatHandler = defineHandler({
  response: { '~standard': type(MangaFormatStatCountSchema).array()['~standard'] },
})

export const getApiStatsPopularDecadesHandler = defineHandler({
  response: { '~standard': type(StatBucketDtoSchema).array()['~standard'] },
})

export const getApiStatsPopularLibrariesHandler = defineHandler({
  response: { '~standard': type(LibraryDtoStatCountSchema).array()['~standard'] },
})

export const getApiStatsPopularSeriesHandler = defineHandler({
  response: { '~standard': type(SeriesDtoStatCountSchema).array()['~standard'] },
})

export const getApiStatsPopularReadingListHandler = defineHandler({
  response: { '~standard': type(SeriesDtoStatCountSchema).array()['~standard'] },
})

export const getApiStatsPopularGenresHandler = defineHandler({
  response: { '~standard': type(GenreTagDtoStatCountSchema).array()['~standard'] },
})

export const getApiStatsPopularTagsHandler = defineHandler({
  response: { '~standard': type(TagDtoStatCountSchema).array()['~standard'] },
})

export const getApiStatsPopularPeopleHandler = defineHandler({
  query: {
    '~standard': type({
      'role?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15))
        .describe(
          'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
        ),
    })['~standard'],
  },
  response: { '~standard': type(PersonDtoStatCountSchema).array()['~standard'] },
})

export const getApiStatsMostActiveUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TopReadDtoSchema).array()['~standard'] },
})

export const getApiStatsServerFileBreakdownHandler = defineHandler({
  response: { '~standard': type(FileExtensionBreakdownDtoSchema).array()['~standard'] },
})

export const getApiStatsServerFileExtensionHandler = defineHandler({
  query: { '~standard': type({ 'fileExtension?': 'string' })['~standard'] },
})

export const getApiStatsReadingCountsHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(DateTimeStatCountWithFormatSchema).array()['~standard'] },
})

export const getApiStatsDayBreakdownHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(DayOfWeekStatCountSchema).array()['~standard'] },
})

export const getApiStatsPagesPerYearHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(Int32StatCountSchema).array()['~standard'] },
})

export const getApiStatsWordsPerYearHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(Int32StatCountSchema).array()['~standard'] },
})

export const getApiStatsFilesAddedOverTimeHandler = defineHandler({
  response: { '~standard': type(DateTimeStatCountWithFormatSchema).array()['~standard'] },
})

export const getApiStatsDeviceClientTypeHandler = defineHandler({
  response: { '~standard': DeviceClientBreakdownDtoSchema['~standard'] },
})

export const getApiStatsDeviceDeviceTypeHandler = defineHandler({
  response: { '~standard': StringStatCountSchema['~standard'] },
})

export const getApiStatsReadingActivityHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': ReadingActivityGraphEntryDtoSchema })['~standard'] },
})

export const getApiStatsReadingPaceHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'booksOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ReadingPaceDtoSchema['~standard'] },
})

export const getApiStatsGenreBreakdownHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': StringBreakDownDtoSchema['~standard'] },
})

export const getApiStatsTagBreakdownHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': StringBreakDownDtoSchema['~standard'] },
})

export const getApiStatsPageSpreadHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SpreadStatsDtoSchema['~standard'] },
})

export const getApiStatsWordSpreadHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SpreadStatsDtoSchema['~standard'] },
})

export const getApiStatsFavoriteAuthorsHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MostReadAuthorsDtoSchema['~standard'] },
})

export const getApiStatsAvgTimeByHourHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ReadTimeByHourDtoSchema['~standard'] },
})

export const getApiStatsReadsByMonthHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(YearMonthGroupingDtoStatCountSchema).array()['~standard'] },
})

export const getApiStatsTotalReadsHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getApiStatsUserStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ProfileStatBarDtoSchema['~standard'] },
})

export const getApiStatsUserReadHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UserReadStatisticsSchema['~standard'] },
})

export const getApiStatsReadingHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'TimeZoneId?': 'string',
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Libraries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ReadingHistoryItemDtoSchema).array()['~standard'] },
})

export const getApiStatsReadingHistorySeriesSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      seriesId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'tzId?': 'string',
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ReadingHistoryItemDtoSchema).array()['~standard'] },
})

export const getApiStreamDashboardHandler = defineHandler({
  query: {
    '~standard': type({
      'visibleOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(DashboardStreamDtoSchema).array()['~standard'] },
})

export const getApiStreamSidenavHandler = defineHandler({
  query: {
    '~standard': type({
      'visibleOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SideNavStreamDtoSchema).array()['~standard'] },
})

export const getApiStreamExternalSourcesHandler = defineHandler({
  response: { '~standard': type(ExternalSourceDtoSchema).array()['~standard'] },
})

export const postApiStreamCreateExternalSourceHandler = defineHandler({
  json: { '~standard': ExternalSourceDtoSchema['~standard'] },
  response: { '~standard': ExternalSourceDtoSchema['~standard'] },
})

export const postApiStreamUpdateExternalSourceHandler = defineHandler({
  json: { '~standard': ExternalSourceDtoSchema['~standard'] },
  response: { '~standard': ExternalSourceDtoSchema['~standard'] },
})

export const postApiStreamExternalSourceExistsHandler = defineHandler({
  json: { '~standard': ExternalSourceDtoSchema['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteApiStreamDeleteExternalSourceHandler = defineHandler({
  query: {
    '~standard': type({
      'externalSourceId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiStreamAddDashboardStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'smartFilterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DashboardStreamDtoSchema['~standard'] },
})

export const postApiStreamUpdateDashboardStreamHandler = defineHandler({
  json: { '~standard': DashboardStreamDtoSchema['~standard'] },
})

export const postApiStreamUpdateDashboardPositionHandler = defineHandler({
  json: { '~standard': UpdateStreamPositionDtoSchema['~standard'] },
})

export const postApiStreamAddSidenavStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'smartFilterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SideNavStreamDtoSchema['~standard'] },
})

export const postApiStreamAddSidenavStreamFromExternalSourceHandler = defineHandler({
  query: {
    '~standard': type({
      'externalSourceId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SideNavStreamDtoSchema['~standard'] },
})

export const postApiStreamUpdateSidenavStreamHandler = defineHandler({
  json: { '~standard': SideNavStreamDtoSchema['~standard'] },
})

export const postApiStreamUpdateSidenavPositionHandler = defineHandler({
  json: { '~standard': UpdateStreamPositionDtoSchema['~standard'] },
})

export const postApiStreamBulkSidenavStreamVisibilityHandler = defineHandler({
  json: { '~standard': BulkUpdateSideNavStreamVisibilityDtoSchema['~standard'] },
})

export const deleteApiStreamSmartFilterSideNavStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'sideNavStreamId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiStreamSmartFilterDashboardStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'dashboardStreamId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiTachiyomiLatestChapterHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TachiyomiChapterDtoSchema['~standard'] },
})

export const postApiTachiyomiMarkChapterUntilAsReadHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'chapterNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'generateReadingSessions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiThemeHandler = defineHandler({
  response: { '~standard': type(SiteThemeDtoSchema).array()['~standard'] },
})

export const deleteApiThemeHandler = defineHandler({
  query: {
    '~standard': type({
      'themeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(DownloadableSiteThemeDtoSchema).array()['~standard'] },
})

export const postApiThemeUpdateDefaultHandler = defineHandler({
  json: { '~standard': UpdateDefaultThemeDtoSchema['~standard'] },
})

export const getApiThemeDownloadContentHandler = defineHandler({
  query: {
    '~standard': type({
      'themeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiThemeBrowseHandler = defineHandler({
  response: { '~standard': type(DownloadableSiteThemeDtoSchema).array()['~standard'] },
})

export const postApiThemeDownloadThemeHandler = defineHandler({
  json: { '~standard': DownloadableSiteThemeDtoSchema['~standard'] },
  response: { '~standard': SiteThemeDtoSchema['~standard'] },
})

export const postApiThemeUploadThemeHandler = defineHandler({
  form: { '~standard': type({ 'formFile?': type('File').describe('') })['~standard'] },
  response: { '~standard': SiteThemeDtoSchema['~standard'] },
})

export const postApiUploadUploadByUrlHandler = defineHandler({
  json: { '~standard': UploadUrlDtoSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiUploadUploadChapterCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'chapterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiUploadUploadVolumeCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiUploadUploadSeriesCoverHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiUploadUploadByFileHandler = defineHandler({
  form: {
    '~standard': type({ 'file?': type('File').describe('The image file to stage') })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postApiUploadSeriesHandler = defineHandler({
  json: { '~standard': UploadCoverFileDtoSchema['~standard'] },
})

export const postApiUploadCollectionHandler = defineHandler({
  json: { '~standard': UploadCoverFileDtoSchema['~standard'] },
})

export const postApiUploadReadingListHandler = defineHandler({
  json: { '~standard': UploadCoverFileDtoSchema['~standard'] },
})

export const postApiUploadChapterHandler = defineHandler({
  json: { '~standard': UploadCoverFileDtoSchema['~standard'] },
})

export const postApiUploadVolumeHandler = defineHandler({
  json: { '~standard': UploadCoverFileDtoSchema['~standard'] },
})

export const postApiUploadLibraryHandler = defineHandler({
  json: { '~standard': UploadCoverFileDtoSchema['~standard'] },
})

export const postApiUploadPersonHandler = defineHandler({
  json: { '~standard': UploadCoverFileDtoSchema['~standard'] },
})

export const postApiUploadUserHandler = defineHandler({
  json: { '~standard': UploadCoverFileDtoSchema['~standard'] },
})

export const deleteApiUsersDeleteUserHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'includePending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(MemberDtoSchema).array()['~standard'] },
})

export const getApiUsersProfileInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MemberInfoDtoSchema['~standard'] },
})

export const getApiUsersHasProfileSharedHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiUsersHasReadingProgressHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getApiUsersHasLibraryAccessHandler = defineHandler({
  query: {
    '~standard': type({
      'libraryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiUsersUpdatePreferencesHandler = defineHandler({
  json: { '~standard': UserPreferencesDtoSchema['~standard'] },
  response: { '~standard': UserPreferencesDtoSchema['~standard'] },
})

export const getApiUsersGetPreferencesHandler = defineHandler({
  response: { '~standard': UserPreferencesDtoSchema['~standard'] },
})

export const getApiUsersKoboSyncPointsHandler = defineHandler({
  response: { '~standard': type(KoboSyncPointDtoSchema).array()['~standard'] },
})

export const deleteApiUsersKoboSyncPointHandler = defineHandler({
  query: {
    '~standard': type({
      'syncPointId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiUsersKoboSyncPointUndoRemoveBooksHandler = defineHandler({
  json: { '~standard': UndoKoboRemoveBookDtoSchema['~standard'] },
})

export const getApiUsersNamesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiUsersTokensHandler = defineHandler({
  response: { '~standard': type(UserTokenInfoDtoSchema).array()['~standard'] },
})

export const getApiVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': VolumeDtoSchema['~standard'] },
})

export const deleteApiVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      'volumeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiVolumeUpdateHandler = defineHandler({
  json: { '~standard': UpdateVolumeDtoSchema['~standard'] },
  response: { '~standard': VolumeDtoSchema['~standard'] },
})

export const postApiVolumeMultipleHandler = defineHandler({
  json: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiWantToReadV2Handler = defineHandler({
  query: {
    '~standard': type({
      'PageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SeriesFilterV2DtoSchema['~standard'] },
  response: { '~standard': type(SeriesDtoSchema).array()['~standard'] },
})

export const getApiWantToReadHandler = defineHandler({
  query: {
    '~standard': type({
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postApiWantToReadAddSeriesHandler = defineHandler({
  json: { '~standard': UpdateWantToReadDtoSchema['~standard'] },
})

export const postApiWantToReadRemoveSeriesHandler = defineHandler({
  json: { '~standard': UpdateWantToReadDtoSchema['~standard'] },
})

export const getKoboApiKeyV1InitializationHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1LibrarySyncHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1LibraryBookIdMetadataHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1LibraryBookIdStateHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const putKoboApiKeyV1LibraryBookIdStateHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1LibraryBookIdFileEpubHandler = defineHandler({
  param: {
    '~standard': type({
      bookId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      apiKey: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'convert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpgHandler =
  defineHandler({
    param: {
      '~standard': type({
        thumbnailId: 'string',
        width: 'string',
        height: 'string',
        isGreyScale: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        apiKey: 'string',
      })['~standard'],
    },
  })

export const getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpgHandler =
  defineHandler({
    param: {
      '~standard': type({
        thumbnailId: 'string',
        width: 'string',
        height: 'string',
        quality: 'string',
        isGreyScale: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        apiKey: 'string',
      })['~standard'],
    },
  })

export const postKoboApiKeyV1LibraryBookIdHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const deleteKoboApiKeyV1LibraryBookIdHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1ProductsBookIdReviewsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const putKoboApiKeyV1ProductsBookIdReviewsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1ProductsBookIdRecommendationsHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1ProductsBooksBookIdHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1ProductsBookIdNextreadHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1ProductsBooksSeriesBookIdHandler = defineHandler({
  param: { '~standard': type({ bookId: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1ProductsBookIdsPricesHandler = defineHandler({
  param: { '~standard': type({ bookIds: 'string', apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1UserReviewsHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ProductIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getKoboApiKeyV1UserWishlistHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const getKoboApiKeyV1AnalyticsGettestsHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const postKoboApiKeyV1AnalyticsGettestsHandler = defineHandler({
  param: { '~standard': type({ apiKey: 'string' })['~standard'] },
})

export const getOidcLoginHandler = defineHandler({
  query: { '~standard': type({ 'returnUrl?': 'string' })['~standard'] },
})

export const getOidcLogoutHandler = defineHandler({})
