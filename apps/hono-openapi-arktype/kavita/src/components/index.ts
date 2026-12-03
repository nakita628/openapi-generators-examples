import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ALMediaTitleSchema = type({
  'englishTitle?': 'string | null',
  'romajiTitle?': 'string | null',
  'nativeTitle?': 'string | null',
  'preferredTitle?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ALMediaTitle' })

export type ALMediaTitle = typeof ALMediaTitleSchema.infer

export const MessageEventPrioritySchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
  )
  .configure({ ref: 'MessageEventPriority' })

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
}).configure({ ref: 'SignalRMessageDto' })

export type SignalRMessageDto = typeof SignalRMessageDtoSchema.infer

export const ScheduledScanDtoSchema = type({
  jobId: 'string | null',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'runAtUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'ScheduledScanDto' })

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
}).configure({ ref: 'ScheduledFolderScanDto' })

export type ScheduledFolderScanDto = typeof ScheduledFolderScanDtoSchema.infer

export const UpcomingTaskDtoSchema = type({
  taskId: 'string | null',
  cron: 'string | null',
  'nextRunUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'UpcomingTaskDto' })

export type UpcomingTaskDto = typeof UpcomingTaskDtoSchema.infer

export const MediaErrorReasonSchema = type
  .enumerated(0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13)
  .describe(
    'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
  )
  .configure({ ref: 'MediaErrorReason' })

export type MediaErrorReason = typeof MediaErrorReasonSchema.infer

export const ScanIssueSummaryItemDtoSchema = type({
  'filePath?': 'string | null',
  'reason?': MediaErrorReasonSchema,
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seriesName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ScanIssueSummaryItemDto' })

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
}).configure({ ref: 'LibraryScanEndedEventBodyDto' })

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
}).configure({ ref: 'RecentJobDto' })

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
}).configure({ ref: 'ActivitySnapshotDto' })

export type ActivitySnapshotDto = typeof ActivitySnapshotDtoSchema.infer

export const AgeRatingSchema = type
  .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, -1)
  .describe(
    'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
  )
  .configure({ ref: 'AgeRating' })

export type AgeRating = typeof AgeRatingSchema.infer

export const AgeRatingDtoSchema = type({
  'value?': AgeRatingSchema,
  title: 'string | null',
  '+': 'reject',
}).configure({ ref: 'AgeRatingDto' })

export type AgeRatingDto = typeof AgeRatingDtoSchema.infer

export const AgeRestrictionDtoSchema = type({
  ageRating: AgeRatingSchema,
  includeUnknowns: 'boolean',
  '+': 'reject',
}).configure({ ref: 'AgeRestrictionDto' })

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
}).configure({ ref: 'AnnotationDto' })

export type AnnotationDto = typeof AnnotationDtoSchema.infer

export const FilterComparisonSchema = type
  .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17)
  .describe(
    'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
  )
  .configure({ ref: 'FilterComparison' })

export type FilterComparison = typeof FilterComparisonSchema.infer

export const AnnotationFilterFieldSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9')
  .describe(
    'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
  )
  .configure({ ref: 'AnnotationFilterField' })

export type AnnotationFilterField = typeof AnnotationFilterFieldSchema.infer

export const AnnotationFilterStatementDtoSchema = type({
  'comparison?': FilterComparisonSchema,
  'field?': AnnotationFilterFieldSchema,
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AnnotationFilterStatementDto' })

export type AnnotationFilterStatementDto = typeof AnnotationFilterStatementDtoSchema.infer

export const FilterCombinationSchema = type('0 | 1')
  .describe('Members:\n- `0` — Or\n- `1` — And')
  .configure({ ref: 'FilterCombination' })

export type FilterCombination = typeof FilterCombinationSchema.infer

export const AnnotationSortFieldSchema = type('1 | 2 | 3 | 4')
  .describe('Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color')
  .configure({ ref: 'AnnotationSortField' })

export type AnnotationSortField = typeof AnnotationSortFieldSchema.infer

export const AnnotationSortOptionDtoSchema = type({
  'sortField?': AnnotationSortFieldSchema,
  'isAscending?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'AnnotationSortOptionDto' })

export type AnnotationSortOptionDto = typeof AnnotationSortOptionDtoSchema.infer

export const FilterEntityTypeSchema = type('0 | 1 | 2 | 3')
  .describe(
    'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
  )
  .configure({ ref: 'FilterEntityType' })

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
}).configure({ ref: 'AnnotationFilterDto' })

export type AnnotationFilterDto = typeof AnnotationFilterDtoSchema.infer

export const KavitaPlusApiNameSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8')
  .describe(
    'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
  )
  .configure({ ref: 'KavitaPlusApiName' })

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
}).configure({ ref: 'DailyBucketDto' })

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
}).configure({ ref: 'ApiUsageDto' })

export type ApiUsageDto = typeof ApiUsageDtoSchema.infer

export const ScrobbleProviderSchema = type('0 | 1 | 2 | 4 | 5 | 6')
  .describe(
    'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
  )
  .configure({ ref: 'ScrobbleProvider' })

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
}).configure({ ref: 'AppUserCollectionDto' })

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
}).configure({ ref: 'AppUserKoboSyncPreferences' })

export type AppUserKoboSyncPreferences = typeof AppUserKoboSyncPreferencesSchema.infer

export const AppUserOpdsPreferencesSchema = type({
  'embedProgressIndicator?': 'boolean',
  'includeContinueFrom?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'AppUserOpdsPreferences' })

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
}).configure({ ref: 'AppUserSocialPreferences' })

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
}).configure({ ref: 'AuditLogMatchExternalIdsParamsDto' })

export type AuditLogMatchExternalIdsParamsDto = typeof AuditLogMatchExternalIdsParamsDtoSchema.infer

export const AuditStatusSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info')
  .configure({ ref: 'AuditStatus' })

export type AuditStatus = typeof AuditStatusSchema.infer

export const AuditSubjectTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5')
  .describe(
    'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
  )
  .configure({ ref: 'AuditSubjectType' })

export type AuditSubjectType = typeof AuditSubjectTypeSchema.infer

export const AuthKeyProviderSchema = type('0 | 1')
  .describe('Members:\n- `0` — User\n- `1` — System')
  .configure({ ref: 'AuthKeyProvider' })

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
}).configure({ ref: 'AuthKeyDto' })

export type AuthKeyDto = typeof AuthKeyDtoSchema.infer

export const AuthKeyExpiresAtDtoSchema = type({
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'AuthKeyExpiresAtDto' })

export type AuthKeyExpiresAtDto = typeof AuthKeyExpiresAtDtoSchema.infer

export const AuthenticationTypeSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
  )
  .configure({ ref: 'AuthenticationType' })

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const AuthorChapterDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AuthorChapterDto' })

export type AuthorChapterDto = typeof AuthorChapterDtoSchema.infer

export const AuthorityValidationDtoSchema = type({
  'authority?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AuthorityValidationDto' })

export type AuthorityValidationDto = typeof AuthorityValidationDtoSchema.infer

export const AuthorityValidationResultSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
  )
  .configure({ ref: 'AuthorityValidationResult' })

export type AuthorityValidationResult = typeof AuthorityValidationResultSchema.infer

export const BookChapterItemSchema = scope({
  BookChapterItemSchema: {
    'title?': 'string | null',
    'part?': 'string | null',
    'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'children?': 'BookChapterItemSchema[] | null',
    '+': 'reject',
  },
})
  .export()
  .BookChapterItemSchema.configure({ ref: 'BookChapterItem' })

export type BookChapterItem = typeof BookChapterItemSchema.infer

export const MangaFormatSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
  )
  .configure({ ref: 'MangaFormat' })

export type MangaFormat = typeof MangaFormatSchema.infer

export const PublicationStatusSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
  )
  .configure({ ref: 'PublicationStatus' })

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
}).configure({ ref: 'BookInfoDto' })

export type BookInfoDto = typeof BookInfoDtoSchema.infer

export const BookPageLayoutModeSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)')
  .configure({ ref: 'BookPageLayoutMode' })

export type BookPageLayoutMode = typeof BookPageLayoutModeSchema.infer

export const MetadataProviderSchema = type('2 | 3 | 4')
  .describe('Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup')
  .configure({ ref: 'MetadataProvider' })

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
}).configure({ ref: 'SeriesDto' })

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
}).configure({ ref: 'BookmarkDto' })

export type BookmarkDto = typeof BookmarkDtoSchema.infer

export const LibraryTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5')
  .describe(
    'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
  )
  .configure({ ref: 'LibraryType' })

export type LibraryType = typeof LibraryTypeSchema.infer

export const FileDimensionDtoSchema = type({
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fileName?': 'string | null',
  'isWide?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'FileDimensionDto' })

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
}).configure({ ref: 'BookmarkInfoDto' })

export type BookmarkInfoDto = typeof BookmarkInfoDtoSchema.infer

export const BookmarkSearchResultDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesName?': 'string | null',
  'localizedSeriesName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'BookmarkSearchResultDto' })

export type BookmarkSearchResultDto = typeof BookmarkSearchResultDtoSchema.infer

export const BreakPointSchema = type('0 | 768 | 1280 | 1440')
  .describe('Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop')
  .configure({ ref: 'BreakPoint' })

export type BreakPoint = typeof BreakPointSchema.infer

export const BrowseGenreDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  'seriesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'BrowseGenreDto' })

export type BrowseGenreDto = typeof BrowseGenreDtoSchema.infer

export const PersonRoleSchema = type
  .enumerated(3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15)
  .describe(
    'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
  )
  .configure({ ref: 'PersonRole' })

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
}).configure({ ref: 'BrowsePersonDto' })

export type BrowsePersonDto = typeof BrowsePersonDtoSchema.infer

export const BrowseTagDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  'seriesCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'BrowseTagDto' })

export type BrowseTagDto = typeof BrowseTagDtoSchema.infer

export const BulkActionDtoSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'force?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'BulkActionDto' })

export type BulkActionDto = typeof BulkActionDtoSchema.infer

export const BulkChapterSizeRequestSchema = type({
  'chapterIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'BulkChapterSizeRequest' })

export type BulkChapterSizeRequest = typeof BulkChapterSizeRequestSchema.infer

export const BulkReadingListSizeRequestSchema = type({
  'readingListIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'BulkReadingListSizeRequest' })

export type BulkReadingListSizeRequest = typeof BulkReadingListSizeRequestSchema.infer

export const BulkRemoveBookmarkForSeriesDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'BulkRemoveBookmarkForSeriesDto' })

export type BulkRemoveBookmarkForSeriesDto = typeof BulkRemoveBookmarkForSeriesDtoSchema.infer

export const BulkSeriesSizeRequestSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'BulkSeriesSizeRequest' })

export type BulkSeriesSizeRequest = typeof BulkSeriesSizeRequestSchema.infer

export const BulkSetSeriesProfilesSchema = type({
  'profileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'BulkSetSeriesProfiles' })

export type BulkSetSeriesProfiles = typeof BulkSetSeriesProfilesSchema.infer

export const BulkUpdateSideNavStreamVisibilityDtoSchema = type({
  ids: type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  visibility: 'boolean',
  '+': 'reject',
}).configure({ ref: 'BulkUpdateSideNavStreamVisibilityDto' })

export type BulkUpdateSideNavStreamVisibilityDto =
  typeof BulkUpdateSideNavStreamVisibilityDtoSchema.infer

export const BulkVolumeSizeRequestSchema = type({
  'volumeIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'BulkVolumeSizeRequest' })

export type BulkVolumeSizeRequest = typeof BulkVolumeSizeRequestSchema.infer

export const CancelKavitaPlusLicenseDtoSchema = type({
  email: 'string | null',
  'comment?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CancelKavitaPlusLicenseDto' })

export type CancelKavitaPlusLicenseDto = typeof CancelKavitaPlusLicenseDtoSchema.infer

export const CblImportReasonSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9')
  .describe(
    'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
  )
  .configure({ ref: 'CblImportReason' })

export type CblImportReason = typeof CblImportReasonSchema.infer

export const CblMatchTierSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | -1')
  .describe(
    'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
  )
  .configure({ ref: 'CblMatchTier' })

export type CblMatchTier = typeof CblMatchTierSchema.infer

export const CblSeriesCandidateSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CblSeriesCandidate' })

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
}).configure({ ref: 'CblBookResult' })

export type CblBookResult = typeof CblBookResultSchema.infer

export const CblItemDecisionSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'CblItemDecision' })

export type CblItemDecision = typeof CblItemDecisionSchema.infer

export const CblImportDecisionsSchema = type({
  'itemResolutions?': type(type({ '[string]': CblItemDecisionSchema })).or('null'),
  'saveAsRemapRules?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'CblImportDecisions' })

export type CblImportDecisions = typeof CblImportDecisionsSchema.infer

export const ReadingListProviderSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url')
  .configure({ ref: 'ReadingListProvider' })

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
}).configure({ ref: 'CblFinalizeRequestDto' })

export type CblFinalizeRequestDto = typeof CblFinalizeRequestDtoSchema.infer

export const CblImportResultSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success')
  .configure({ ref: 'CblImportResult' })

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
}).configure({ ref: 'CblImportSummaryDto' })

export type CblImportSummaryDto = typeof CblImportSummaryDtoSchema.infer

export const CblReValidateRequestDtoSchema = type({
  'fileName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CblReValidateRequestDto' })

export type CblReValidateRequestDto = typeof CblReValidateRequestDtoSchema.infer

export const CblRemapRuleKindSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter')
  .configure({ ref: 'CblRemapRuleKind' })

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
}).configure({ ref: 'CblRepoItemDto' })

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
}).configure({ ref: 'GithubRateLimitDto' })

export type GithubRateLimitDto = typeof GithubRateLimitDtoSchema.infer

export const CblRepoBrowseResultDtoSchema = type({
  'items?': type(type(CblRepoItemDtoSchema).array()).or('null'),
  'rateLimit?': GithubRateLimitDtoSchema,
  'fromCache?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'CblRepoBrowseResultDto' })

export type CblRepoBrowseResultDto = typeof CblRepoBrowseResultDtoSchema.infer

export const CblRepoImportRequestDtoSchema = type({
  'items?': type(type(CblRepoItemDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'CblRepoImportRequestDto' })

export type CblRepoImportRequestDto = typeof CblRepoImportRequestDtoSchema.infer

export const CblSavedFileDtoSchema = type({
  'name?': 'string | null',
  'fileName?': 'string | null',
  'provider?': ReadingListProviderSchema,
  'repoPath?': 'string | null',
  'downloadUrl?': 'string | null',
  'sha?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CblSavedFileDto' })

export type CblSavedFileDto = typeof CblSavedFileDtoSchema.infer

export const ChangeEmailOnLicenseDtoSchema = type({
  oldEmail: 'string | null',
  newEmail: 'string | null',
  '+': 'reject',
}).configure({ ref: 'ChangeEmailOnLicenseDto' })

export type ChangeEmailOnLicenseDto = typeof ChangeEmailOnLicenseDtoSchema.infer

export const RatingAuthoritySchema = type('0 | 1')
  .describe('Members:\n- `0` — User\n- `1` — Critic')
  .configure({ ref: 'RatingAuthority' })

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
}).configure({ ref: 'UserReviewDto' })

export type UserReviewDto = typeof UserReviewDtoSchema.infer

export const RatingDtoSchema = type({
  'averageScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'provider?': ScrobbleProviderSchema,
  'authority?': RatingAuthoritySchema,
  'providerUrl?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RatingDto' })

export type RatingDto = typeof RatingDtoSchema.infer

export const ChapterDetailPlusDtoSchema = type({
  'rating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'hasBeenRated?': 'boolean',
  'reviews?': type(type(UserReviewDtoSchema).array()).or('null'),
  'ratings?': type(type(RatingDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ChapterDetailPlusDto' })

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
}).configure({ ref: 'MangaFileDto' })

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
}).configure({ ref: 'PersonDto' })

export type PersonDto = typeof PersonDtoSchema.infer

export const GenreTagDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  '+': 'reject',
}).configure({ ref: 'GenreTagDto' })

export type GenreTagDto = typeof GenreTagDtoSchema.infer

export const TagDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  '+': 'reject',
}).configure({ ref: 'TagDto' })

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
}).configure({ ref: 'ChapterDto' })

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
}).configure({ ref: 'ChapterInfoDto' })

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
}).configure({ ref: 'ChapterRestoreInfoDto' })

export type ChapterRestoreInfoDto = typeof ChapterRestoreInfoDtoSchema.infer

export const CharacterRoleSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background')
  .configure({ ref: 'CharacterRole' })

export type CharacterRole = typeof CharacterRoleSchema.infer

export const CheckForFilesInFolderRootsDtoSchema = type({
  'roots?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'CheckForFilesInFolderRootsDto' })

export type CheckForFilesInFolderRootsDto = typeof CheckForFilesInFolderRootsDtoSchema.infer

export const ClientDeviceTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7')
  .describe(
    'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
  )
  .configure({ ref: 'ClientDeviceType' })

export type ClientDeviceType = typeof ClientDeviceTypeSchema.infer

export const ClientDevicePlatformSchema = type('0 | 1 | 2 | 3 | 4 | 5')
  .describe(
    'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
  )
  .configure({ ref: 'ClientDevicePlatform' })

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
}).configure({ ref: 'ClientInfoDto' })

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
}).configure({ ref: 'ClientDeviceDto' })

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
}).configure({ ref: 'ClientDeviceTypeStatCount' })

export type ClientDeviceTypeStatCount = typeof ClientDeviceTypeStatCountSchema.infer

export const CollectionTagBulkAddDtoSchema = type({
  'collectionTagId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'collectionTagTitle?': 'string | null',
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'CollectionTagBulkAddDto' })

export type CollectionTagBulkAddDto = typeof CollectionTagBulkAddDtoSchema.infer

export const ColorScapeDtoSchema = type({
  'primary?': 'string | null',
  'secondary?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ColorScapeDto' })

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
}).configure({ ref: 'ConfirmEmailDto' })

export type ConfirmEmailDto = typeof ConfirmEmailDtoSchema.infer

export const ConfirmEmailUpdateDtoSchema = type({
  email: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'ConfirmEmailUpdateDto' })

export type ConfirmEmailUpdateDto = typeof ConfirmEmailUpdateDtoSchema.infer

export const ConfirmMigrationEmailDtoSchema = type({
  'email?': 'string | null',
  'token?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ConfirmMigrationEmailDto' })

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
}).configure({ ref: 'ConfirmPasswordResetDto' })

export type ConfirmPasswordResetDto = typeof ConfirmPasswordResetDtoSchema.infer

export const ConflictResolutionSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace')
  .configure({ ref: 'ConflictResolution' })

export type ConflictResolution = typeof ConflictResolutionSchema.infer

export const CopySettingsFromLibraryDtoSchema = type({
  'sourceLibraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'targetLibraryIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'includeType?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'CopySettingsFromLibraryDto' })

export type CopySettingsFromLibraryDto = typeof CopySettingsFromLibraryDtoSchema.infer

export const CoverImageSizeSchema = type('1 | 2 | 3 | 4')
  .describe('Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge')
  .configure({ ref: 'CoverImageSize' })

export type CoverImageSize = typeof CoverImageSizeSchema.infer

export const EmailDevicePlatformSchema = type('0 | 1 | 2 | 3')
  .describe('Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo')
  .configure({ ref: 'EmailDevicePlatform' })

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
}).configure({ ref: 'CreateEmailDeviceDto' })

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
}).configure({ ref: 'CreatePersonalToCDto' })

export type CreatePersonalToCDto = typeof CreatePersonalToCDtoSchema.infer

export const CreateReadingListDtoSchema = type({
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'CreateReadingListDto' })

export type CreateReadingListDto = typeof CreateReadingListDtoSchema.infer

export const CreateRemapRuleDtoSchema = type({
  'cblSeriesName?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cblVolume?': 'string | null',
  'cblNumber?': 'string | null',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).configure({ ref: 'CreateRemapRuleDto' })

export type CreateRemapRuleDto = typeof CreateRemapRuleDtoSchema.infer

export const DashboardStreamTypeSchema = type('1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
  )
  .configure({ ref: 'DashboardStreamType' })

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
}).configure({ ref: 'DashboardStreamDto' })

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
}).configure({ ref: 'DateTimeStatCountWithFormat' })

export type DateTimeStatCountWithFormat = typeof DateTimeStatCountWithFormatSchema.infer

export const DayOfWeekSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6')
  .describe(
    'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
  )
  .configure({ ref: 'DayOfWeek' })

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
}).configure({ ref: 'DayOfWeekStatCount' })

export type DayOfWeekStatCount = typeof DayOfWeekStatCountSchema.infer

export const DecodeFilterDtoSchema = type({
  'encodedFilter?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DecodeFilterDto' })

export type DecodeFilterDto = typeof DecodeFilterDtoSchema.infer

export const DeleteChaptersDtoSchema = type({
  'chapterIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'DeleteChaptersDto' })

export type DeleteChaptersDto = typeof DeleteChaptersDtoSchema.infer

export const DeleteCollectionsDtoSchema = type({
  collectionIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  '+': 'reject',
}).configure({ ref: 'DeleteCollectionsDto' })

export type DeleteCollectionsDto = typeof DeleteCollectionsDtoSchema.infer

export const DeleteReadingListsDtoSchema = type({
  readingListIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  '+': 'reject',
}).configure({ ref: 'DeleteReadingListsDto' })

export type DeleteReadingListsDto = typeof DeleteReadingListsDtoSchema.infer

export const DeleteSeriesDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'DeleteSeriesDto' })

export type DeleteSeriesDto = typeof DeleteSeriesDtoSchema.infer

export const DeviceClientBreakdownDtoSchema = type({
  'records?': type(type(ClientDeviceTypeStatCountSchema).array()).or('null'),
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'DeviceClientBreakdownDto' })

export type DeviceClientBreakdownDto = typeof DeviceClientBreakdownDtoSchema.infer

export const DirectoryDtoSchema = type({
  'name?': 'string | null',
  'fullPath?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'DirectoryDto' })

export type DirectoryDto = typeof DirectoryDtoSchema.infer

export const DownloadBookmarkDtoSchema = type({
  bookmarks: type(BookmarkDtoSchema).array(),
  '+': 'reject',
}).configure({ ref: 'DownloadBookmarkDto' })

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
}).configure({ ref: 'DownloadableSiteThemeDto' })

export type DownloadableSiteThemeDto = typeof DownloadableSiteThemeDtoSchema.infer

export const EditionEntryTypeSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other')
  .configure({ ref: 'EditionEntryType' })

export type EditionEntryType = typeof EditionEntryTypeSchema.infer

export const EmailDeviceDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'emailAddress?': 'string | null',
  'platform?': EmailDevicePlatformSchema,
  '+': 'reject',
}).configure({ ref: 'EmailDeviceDto' })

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
}).configure({ ref: 'EmailHistoryDto' })

export type EmailHistoryDto = typeof EmailHistoryDtoSchema.infer

export const EmailTestResultDtoSchema = type({
  'successful?': 'boolean',
  'errorMessage?': 'string | null',
  'emailAddress?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'EmailTestResultDto' })

export type EmailTestResultDto = typeof EmailTestResultDtoSchema.infer

export const EncodeFormatSchema = type('0 | 1 | 2 | 3')
  .describe('Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG')
  .configure({ ref: 'EncodeFormat' })

export type EncodeFormat = typeof EncodeFormatSchema.infer

export const FontProviderSchema = type('1 | 2')
  .describe('Members:\n- `1` — System\n- `2` — User')
  .configure({ ref: 'FontProvider' })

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
}).configure({ ref: 'EpubFontDto' })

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
}).configure({ ref: 'ExternalChapterDto' })

export type ExternalChapterDto = typeof ExternalChapterDtoSchema.infer

export const ExternalCoverImageTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8')
  .describe(
    'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
  )
  .configure({ ref: 'ExternalCoverImageType' })

export type ExternalCoverImageType = typeof ExternalCoverImageTypeSchema.infer

export const ExternalCoverResponseDtoSchema = type({
  url: 'string | null',
  'type?': ExternalCoverImageTypeSchema,
  'number?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  'language?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ExternalCoverResponseDto' })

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
}).configure({ ref: 'ExternalEditionDto' })

export type ExternalEditionDto = typeof ExternalEditionDtoSchema.infer

export const PlusMediaFormatSchema = type('1 | 2 | 3 | 4 | 5')
  .describe(
    'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
  )
  .configure({ ref: 'PlusMediaFormat' })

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
}).configure({ ref: 'ExternalMetadataIdsDto' })

export type ExternalMetadataIdsDto = typeof ExternalMetadataIdsDtoSchema.infer

export const LocalizedTitleDtoSchema = type({
  'title?': 'string | null',
  'isPrimary?': 'boolean',
  'isOfficial?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'LocalizedTitleDto' })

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
}).configure({ ref: 'SeriesStaffDto' })

export type SeriesStaffDto = typeof SeriesStaffDtoSchema.infer

export const TagWeightSchema = type('1 | 2 | 3 | 4 | 5')
  .describe(
    'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
  )
  .configure({ ref: 'TagWeight' })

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
}).configure({ ref: 'MetadataTagDto' })

export type MetadataTagDto = typeof MetadataTagDtoSchema.infer

export const RelationKindSchema = type
  .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16)
  .describe(
    'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
  )
  .configure({ ref: 'RelationKind' })

export type RelationKind = typeof RelationKindSchema.infer

export const SeriesCharacterSchema = type({
  'name?': 'string | null',
  description: 'string | null',
  url: 'string | null',
  'imageUrl?': 'string | null',
  'role?': CharacterRoleSchema,
  '+': 'reject',
}).configure({ ref: 'SeriesCharacter' })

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
})
  .export()
  .ExternalSeriesDetailDtoSchema.configure({ ref: 'ExternalSeriesDetailDto' })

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
})
  .export()
  .SeriesRelationshipSchema.configure({ ref: 'SeriesRelationship' })

export type SeriesRelationship = typeof SeriesRelationshipSchema.infer

export const RecommendationSourceSchema = type('1 | 2 | 3')
  .describe('Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized')
  .configure({ ref: 'RecommendationSource' })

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
}).configure({ ref: 'ExternalSeriesDto' })

export type ExternalSeriesDto = typeof ExternalSeriesDtoSchema.infer

export const ExternalSeriesMatchDtoSchema = type({
  'series?': ExternalSeriesDetailDtoSchema,
  'matchRating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
}).configure({ ref: 'ExternalSeriesMatchDto' })

export type ExternalSeriesMatchDto = typeof ExternalSeriesMatchDtoSchema.infer

export const ExternalSourceDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  host: 'string | null',
  apiKey: 'string | null',
  '+': 'reject',
}).configure({ ref: 'ExternalSourceDto' })

export type ExternalSourceDto = typeof ExternalSourceDtoSchema.infer

export const MetadataFieldTypeSchema = type('0 | 1')
  .describe('Members:\n- `0` — Genre\n- `1` — Tag')
  .configure({ ref: 'MetadataFieldType' })

export type MetadataFieldType = typeof MetadataFieldTypeSchema.infer

export const MetadataFieldMappingDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceType?': MetadataFieldTypeSchema,
  'destinationType?': MetadataFieldTypeSchema,
  'sourceValue?': 'string | null',
  'destinationValue?': 'string | null',
  'excludeFromSource?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MetadataFieldMappingDto' })

export type MetadataFieldMappingDto = typeof MetadataFieldMappingDtoSchema.infer

export const FieldMappingsDtoSchema = type({
  'blacklist?': 'string[] | null',
  'whitelist?': 'string[] | null',
  'ageRatingMappings?': type(type({ '[string]': AgeRatingSchema })).or('null'),
  'fieldMappings?': type(type(MetadataFieldMappingDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'FieldMappingsDto' })

export type FieldMappingsDto = typeof FieldMappingsDtoSchema.infer

export const SeriesNameLanguageDtoSchema = type({
  'name?': 'string | null',
  'localizedName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SeriesNameLanguageDto' })

export type SeriesNameLanguageDto = typeof SeriesNameLanguageDtoSchema.infer

export const MetadataSettingFieldSchema = type
  .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 20, 21, 22, 23, 24, 25, 40)
  .describe(
    'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
  )
  .configure({ ref: 'MetadataSettingField' })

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
}).configure({ ref: 'MetadataSettingsDto' })

export type MetadataSettingsDto = typeof MetadataSettingsDtoSchema.infer

export const FieldMappingsImportResultDtoSchema = type({
  'success?': 'boolean',
  'resultingMetadataSettings?': MetadataSettingsDtoSchema,
  'ageRatingConflicts?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'FieldMappingsImportResultDto' })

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
}).configure({ ref: 'FileExtensionDto' })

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
}).configure({ ref: 'FileExtensionBreakdownDto' })

export type FileExtensionBreakdownDto = typeof FileExtensionBreakdownDtoSchema.infer

export const FileTypeGroupSchema = type('1 | 2 | 3 | 4')
  .describe('Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images')
  .configure({ ref: 'FileTypeGroup' })

export type FileTypeGroup = typeof FileTypeGroupSchema.infer

export const FolderWatchFallbackReasonSchema = type('0 | 1')
  .describe('Members:\n- `0` — Errors\n- `1` — MissedChange')
  .configure({ ref: 'FolderWatchFallbackReason' })

export type FolderWatchFallbackReason = typeof FolderWatchFallbackReasonSchema.infer

export const FolderWatchMethodSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
  )
  .configure({ ref: 'FolderWatchMethod' })

export type FolderWatchMethod = typeof FolderWatchMethodSchema.infer

export const FolderWatchModeSchema = type('0 | 1 | 2 | 3')
  .describe(
    'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
  )
  .configure({ ref: 'FolderWatchMode' })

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
}).configure({ ref: 'FolderWatchStatusDto' })

export type FolderWatchStatusDto = typeof FolderWatchStatusDtoSchema.infer

export const FontDeleteResultDtoSchema = type({
  'deleted?': 'boolean',
  'inUse?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'FontDeleteResultDto' })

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
}).configure({ ref: 'GenreTagDtoStatCount' })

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
}).configure({ ref: 'GroupedSeriesDto' })

export type GroupedSeriesDto = typeof GroupedSeriesDtoSchema.infer

export const RgbaColorSchema = type({
  'r?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'g?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'b?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'a?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
}).configure({ ref: 'RgbaColor' })

export type RgbaColor = typeof RgbaColorSchema.infer

export const HighlightSlotSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'slotNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'color?': RgbaColorSchema,
  '+': 'reject',
}).configure({ ref: 'HighlightSlot' })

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
}).configure({ ref: 'HourEstimateRangeDto' })

export type HourEstimateRangeDto = typeof HourEstimateRangeDtoSchema.infer

export const IFilterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'combination?': FilterCombinationSchema,
  'limitTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'entityType?': FilterEntityTypeSchema,
  '+': 'reject',
}).configure({ ref: 'IFilterDto' })

export type IFilterDto = typeof IFilterDtoSchema.infer

export const IdentityProviderSchema = type('0 | 1')
  .describe('Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)')
  .configure({ ref: 'IdentityProvider' })

export type IdentityProvider = typeof IdentityProviderSchema.infer

export const ImportModeSchema = type('0 | 1')
  .describe('Members:\n- `0` — Replace\n- `1` — Merge')
  .configure({ ref: 'ImportMode' })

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
}).configure({ ref: 'ImportSettingsDto' })

export type ImportSettingsDto = typeof ImportSettingsDtoSchema.infer

export const ImportFieldMappingsDtoSchema = type({
  'settings?': ImportSettingsDtoSchema,
  'data?': FieldMappingsDtoSchema,
  '+': 'reject',
}).configure({ ref: 'ImportFieldMappingsDto' })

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
}).configure({ ref: 'Int32StatCount' })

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
}).configure({ ref: 'InviteUserDto' })

export type InviteUserDto = typeof InviteUserDtoSchema.infer

export const InviteUserResponseSchema = type({
  'emailLink?': 'string | null',
  'emailSent?': 'boolean',
  'invalidEmail?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'InviteUserResponse' })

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
}).configure({ ref: 'JobDto' })

export type JobDto = typeof JobDtoSchema.infer

export const JumpKeyDtoSchema = type({
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'key?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'JumpKeyDto' })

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
}).configure({ ref: 'KavitaLocale' })

export type KavitaLocale = typeof KavitaLocaleSchema.infer

export const KavitaPlusAuditCategorySchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
  )
  .configure({ ref: 'KavitaPlusAuditCategory' })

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
  .configure({ ref: 'KavitaPlusEventType' })

export type KavitaPlusEventType = typeof KavitaPlusEventTypeSchema.infer

export const MetadataFieldChangeKindSchema = type
  .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15)
  .describe(
    'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
  )
  .configure({ ref: 'MetadataFieldChangeKind' })

export type MetadataFieldChangeKind = typeof MetadataFieldChangeKindSchema.infer

export const MetadataFieldChangeDtoSchema = type({
  'field?': MetadataFieldChangeKindSchema,
  'from?': 'unknown',
  'to?': 'unknown',
  'note?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MetadataFieldChangeDto' })

export type MetadataFieldChangeDto = typeof MetadataFieldChangeDtoSchema.infer

export const ScrobbleEventTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5')
  .describe(
    'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
  )
  .configure({ ref: 'ScrobbleEventType' })

export type ScrobbleEventType = typeof ScrobbleEventTypeSchema.infer

export const ScrobbleReadStatusSchema = type('0 | 1 | 2 | 3 | 4 | 5')
  .describe(
    'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
  )
  .configure({ ref: 'ScrobbleReadStatus' })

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
}).configure({ ref: 'KavitaPlusScrobbleDetailsDto' })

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
}).configure({ ref: 'KavitaPlusAuditMatchDetailsDto' })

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
}).configure({ ref: 'KavitaPlusAuditSyncDetailsDto' })

export type KavitaPlusAuditSyncDetailsDto = typeof KavitaPlusAuditSyncDetailsDtoSchema.infer

export const MetadataFetchTriggerSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
  )
  .configure({ ref: 'MetadataFetchTrigger' })

export type MetadataFetchTrigger = typeof MetadataFetchTriggerSchema.infer

export const KavitaPlusAuditMetadataExtrasDtoSchema = type({
  'coverUrl?': 'string | null',
  'issueNumber?': 'string | null',
  'volumeNumber?': 'string | null',
  'personName?': 'string | null',
  'aliasAdded?': 'string | null',
  'fetchTrigger?': MetadataFetchTriggerSchema,
  '+': 'reject',
}).configure({ ref: 'KavitaPlusAuditMetadataExtrasDto' })

export type KavitaPlusAuditMetadataExtrasDto = typeof KavitaPlusAuditMetadataExtrasDtoSchema.infer

export const KavitaPlusUserInfoSchema = type({
  username: 'string | null',
  '+': 'reject',
}).configure({ ref: 'KavitaPlusUserInfo' })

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
}).configure({ ref: 'KavitaPlusAuditSystemDetailsDto' })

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
}).configure({ ref: 'KavitaPlusAuditEntryDto' })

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
}).configure({ ref: 'KavitaPlusAuditFilterDto' })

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
}).configure({ ref: 'KavitaPlusAuditSeriesInfoDto' })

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
}).configure({ ref: 'KavitaPlusAuditStatsDto' })

export type KavitaPlusAuditStatsDto = typeof KavitaPlusAuditStatsDtoSchema.infer

export const KavitaPlusBillingIntervalSchema = type('0 | 1 | 2 | 3')
  .describe('Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year')
  .configure({ ref: 'KavitaPlusBillingInterval' })

export type KavitaPlusBillingInterval = typeof KavitaPlusBillingIntervalSchema.infer

export const KavitaPlusLicenseUsageDtoSchema = type({
  'generatedAtUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'stats?': type(type(ApiUsageDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'KavitaPlusLicenseUsageDto' })

export type KavitaPlusLicenseUsageDto = typeof KavitaPlusLicenseUsageDtoSchema.infer

export const KavitaPlusMyAuditStatsDtoSchema = type({
  'events24H?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'failures24H?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'scrobbleQueueCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'KavitaPlusMyAuditStatsDto' })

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
}).configure({ ref: 'KavitaPlusProductInfoDto' })

export type KavitaPlusProductInfoDto = typeof KavitaPlusProductInfoDtoSchema.infer

export const KavitaPlusProviderHealthIncidentTypeSchema = type('1 | 2')
  .describe('Members:\n- `1` — Degraded\n- `2` — Down')
  .configure({ ref: 'KavitaPlusProviderHealthIncidentType' })

export type KavitaPlusProviderHealthIncidentType =
  typeof KavitaPlusProviderHealthIncidentTypeSchema.infer

export const KavitaPlusProviderHealthStatusSchema = type('0 | 1 | 2 | 3')
  .describe('Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down')
  .configure({ ref: 'KavitaPlusProviderHealthStatus' })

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
}).configure({ ref: 'KavitaPlusProviderIncidentDto' })

export type KavitaPlusProviderIncidentDto = typeof KavitaPlusProviderIncidentDtoSchema.infer

export const KavitaPlusProviderHealthSnapshotDtoSchema = type({
  'provider?': ScrobbleProviderSchema,
  'avgLatencyMs?': 'number',
  'status?': KavitaPlusProviderHealthStatusSchema,
  'lastIncident?': KavitaPlusProviderIncidentDtoSchema,
  '+': 'reject',
}).configure({ ref: 'KavitaPlusProviderHealthSnapshotDto' })

export type KavitaPlusProviderHealthSnapshotDto =
  typeof KavitaPlusProviderHealthSnapshotDtoSchema.infer

export const KavitaPlusRegistrationErrorCodeSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
  )
  .configure({ ref: 'KavitaPlusRegistrationErrorCode' })

export type KavitaPlusRegistrationErrorCode = typeof KavitaPlusRegistrationErrorCodeSchema.infer

export const KavitaPlusRegisterResultDtoSchema = type({
  'success?': 'boolean',
  'isSubscriptionActive?': 'boolean',
  'errorCode?': KavitaPlusRegistrationErrorCodeSchema,
  '+': 'reject',
}).configure({ ref: 'KavitaPlusRegisterResultDto' })

export type KavitaPlusRegisterResultDto = typeof KavitaPlusRegisterResultDtoSchema.infer

export const KavitaPlusSubscriptionStateSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
  )
  .configure({ ref: 'KavitaPlusSubscriptionState' })

export type KavitaPlusSubscriptionState = typeof KavitaPlusSubscriptionStateSchema.infer

export const KepubifyCheckStatusSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported')
  .configure({ ref: 'KepubifyCheckStatus' })

export type KepubifyCheckStatus = typeof KepubifyCheckStatusSchema.infer

export const KepubifyOffReasonSchema = type('0 | 1 | 2 | 3')
  .describe(
    'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
  )
  .configure({ ref: 'KepubifyOffReason' })

export type KepubifyOffReason = typeof KepubifyOffReasonSchema.infer

export const KepubifySourceSchema = type('0 | 1')
  .describe('Members:\n- `0` — Shipped\n- `1` — Custom')
  .configure({ ref: 'KepubifySource' })

export type KepubifySource = typeof KepubifySourceSchema.infer

export const KepubifyStatusDtoSchema = type({
  'status?': KepubifyCheckStatusSchema,
  'source?': KepubifySourceSchema,
  'path?': 'string | null',
  'reason?': KepubifyOffReasonSchema,
  '+': 'reject',
}).configure({ ref: 'KepubifyStatusDto' })

export type KepubifyStatusDto = typeof KepubifyStatusDtoSchema.infer

export const KeyBindSchema = type({
  key: 'string | null',
  'control?': 'boolean',
  'shift?': 'boolean',
  'meta?': 'boolean',
  'alt?': 'boolean',
  'controllerSequence?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'KeyBind' })

export type KeyBind = typeof KeyBindSchema.infer

export const KoboSyncPointDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deviceId?': 'string | null',
  'removedChapterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastSync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'KoboSyncPointDto' })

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
}).configure({ ref: 'KoreaderBookDto' })

export type KoreaderBookDto = typeof KoreaderBookDtoSchema.infer

export const KoreaderProgressUpdateDtoSchema = type({
  'document?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'KoreaderProgressUpdateDto' })

export type KoreaderProgressUpdateDto = typeof KoreaderProgressUpdateDtoSchema.infer

export const LanguageDtoSchema = type({
  isoCode: 'string | null',
  title: 'string | null',
  '+': 'reject',
}).configure({ ref: 'LanguageDto' })

export type LanguageDto = typeof LanguageDtoSchema.infer

export const LayoutModeSchema = type('1 | 2 | 3')
  .describe('Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)')
  .configure({ ref: 'LayoutMode' })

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
}).configure({ ref: 'LibraryDto' })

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
}).configure({ ref: 'LibraryDtoStatCount' })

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
}).configure({ ref: 'LicenseInfoDto' })

export type LicenseInfoDto = typeof LicenseInfoDtoSchema.infer

export const LoginDtoSchema = type({
  'username?': 'string | null',
  'password?': 'string | null',
  'apiKey?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LoginDto' })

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
}).configure({ ref: 'MalStackDto' })

export type MalStackDto = typeof MalStackDtoSchema.infer

export const MatchStateOptionSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
  )
  .configure({ ref: 'MatchStateOption' })

export type MatchStateOption = typeof MatchStateOptionSchema.infer

export const ManageMatchFilterDtoSchema = type({
  'matchStateOption?': MatchStateOptionSchema,
  'libraryType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'searchTerm?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ManageMatchFilterDto' })

export type ManageMatchFilterDto = typeof ManageMatchFilterDtoSchema.infer

export const ManageMatchSeriesDtoSchema = type({
  'series?': SeriesDtoSchema,
  'isMatched?': 'boolean',
  'validUntilUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'ManageMatchSeriesDto' })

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
}).configure({ ref: 'MangaFormatStatCount' })

export type MangaFormatStatCount = typeof MangaFormatStatCountSchema.infer

export const MarkChapterReadDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'generateReadingSession?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MarkChapterReadDto' })

export type MarkChapterReadDto = typeof MarkChapterReadDtoSchema.infer

export const MarkMultipleSeriesAsReadDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'generateReadingSession?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MarkMultipleSeriesAsReadDto' })

export type MarkMultipleSeriesAsReadDto = typeof MarkMultipleSeriesAsReadDtoSchema.infer

export const MarkReadDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'generateReadingSession?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MarkReadDto' })

export type MarkReadDto = typeof MarkReadDtoSchema.infer

export const MarkVolumeReadDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'generateReadingSession?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MarkVolumeReadDto' })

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
}).configure({ ref: 'MarkVolumesReadDto' })

export type MarkVolumesReadDto = typeof MarkVolumesReadDtoSchema.infer

export const MatchSeriesDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'query?': 'string | null',
  'isStandAlone?': 'boolean',
  'provider?': MetadataProviderSchema,
  '+': 'reject',
}).configure({ ref: 'MatchSeriesDto' })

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
}).configure({ ref: 'MatchSeriesInfoDto' })

export type MatchSeriesInfoDto = typeof MatchSeriesInfoDtoSchema.infer

export const MatchSeriesResultDtoSchema = type({
  'provider?': MetadataProviderSchema,
  'matches?': type(type(ExternalSeriesMatchDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'MatchSeriesResultDto' })

export type MatchSeriesResultDto = typeof MatchSeriesResultDtoSchema.infer

export const MatchedExternalSeriesCountDtoSchema = type({
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'dontMatchCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'notMatchedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'erroredCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'MatchedExternalSeriesCountDto' })

export type MatchedExternalSeriesCountDto = typeof MatchedExternalSeriesCountDtoSchema.infer

export const MediaErrorProducerSchema = type('0 | 1 | 2 | 3')
  .describe(
    'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
  )
  .configure({ ref: 'MediaErrorProducer' })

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
}).configure({ ref: 'MediaErrorDto' })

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
}).configure({ ref: 'MemberDto' })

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
}).configure({ ref: 'MemberInfoDto' })

export type MemberInfoDto = typeof MemberInfoDtoSchema.infer

export const MostReadAuthorsDtoSchema = type({
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorName?': 'string | null',
  'totalChaptersRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapters?': type(type(AuthorChapterDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'MostReadAuthorsDto' })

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
}).configure({ ref: 'NextExpectedChapterDto' })

export type NextExpectedChapterDto = typeof NextExpectedChapterDtoSchema.infer

export const OAuthUpstreamSchema = type('0 | 1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
  )
  .configure({ ref: 'OAuthUpstream' })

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
}).configure({ ref: 'OidcConfigDto' })

export type OidcConfigDto = typeof OidcConfigDtoSchema.infer

export const OidcPublicConfigDtoSchema = type({
  'autoLogin?': 'boolean',
  'disablePasswordAuthentication?': 'boolean',
  'providerName?': 'string | null',
  'enabled?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'OidcPublicConfigDto' })

export type OidcPublicConfigDto = typeof OidcPublicConfigDtoSchema.infer

export const PageLayoutModeSchema = type('0 | 1')
  .describe('Members:\n- `0` — Cards\n- `1` — List')
  .configure({ ref: 'PageLayoutMode' })

export type PageLayoutMode = typeof PageLayoutModeSchema.infer

export const PageSplitOptionSchema = type('0 | 1 | 2 | 3')
  .describe(
    'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
  )
  .configure({ ref: 'PageSplitOption' })

export type PageSplitOption = typeof PageSplitOptionSchema.infer

export const ParseBulkRequestDtoSchema = type({
  'names?': 'string[] | null',
  'libraryType?': LibraryTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ParseBulkRequestDto' })

export type ParseBulkRequestDto = typeof ParseBulkRequestDtoSchema.infer

export const ParseResultDtoSchema = type({
  'seriesName?': 'string | null',
  'seriesYear?': 'string | null',
  'minChapterNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxChapterNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'minVolumeNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxVolumeNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
}).configure({ ref: 'ParseResultDto' })

export type ParseResultDto = typeof ParseResultDtoSchema.infer

export const ParseBulkResponseDtoSchema = type({
  'results?': type(type({ '[string]': ParseResultDtoSchema })).or('null'),
  'errors?': type(type({ '[string]': 'string | null' })).or('null'),
  'errorCounts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ParseBulkResponseDto' })

export type ParseBulkResponseDto = typeof ParseBulkResponseDtoSchema.infer

export const PdfRenderResolutionSchema = type('1 | 2 | 3')
  .describe('Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra')
  .configure({ ref: 'PdfRenderResolution' })

export type PdfRenderResolution = typeof PdfRenderResolutionSchema.infer

export const PdfScrollModeSchema = type('0 | 1 | 3')
  .describe('Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page')
  .configure({ ref: 'PdfScrollMode' })

export type PdfScrollMode = typeof PdfScrollModeSchema.infer

export const PdfSpreadModeSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even')
  .configure({ ref: 'PdfSpreadMode' })

export type PdfSpreadMode = typeof PdfSpreadModeSchema.infer

export const PdfThemeSchema = type('0 | 1')
  .describe('Members:\n- `0` — Dark\n- `1` — Light')
  .configure({ ref: 'PdfTheme' })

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
}).configure({ ref: 'PersonAliasCheckDto' })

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
}).configure({ ref: 'PersonDtoStatCount' })

export type PersonDtoStatCount = typeof PersonDtoStatCountSchema.infer

export const PersonFilterFieldSchema = type('1 | 2 | 3 | 4 | 5')
  .describe(
    'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
  )
  .configure({ ref: 'PersonFilterField' })

export type PersonFilterField = typeof PersonFilterFieldSchema.infer

export const PersonFilterStatementDtoSchema = type({
  'comparison?': FilterComparisonSchema,
  'field?': PersonFilterFieldSchema,
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PersonFilterStatementDto' })

export type PersonFilterStatementDto = typeof PersonFilterStatementDtoSchema.infer

export const PersonSortFieldSchema = type('1 | 2 | 3')
  .describe('Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount')
  .configure({ ref: 'PersonSortField' })

export type PersonSortField = typeof PersonSortFieldSchema.infer

export const PersonSortOptionDtoSchema = type({
  'sortField?': PersonSortFieldSchema,
  'isAscending?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'PersonSortOptionDto' })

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
}).configure({ ref: 'PersonFilterDto' })

export type PersonFilterDto = typeof PersonFilterDtoSchema.infer

export const PersonMergeDtoSchema = type({
  destId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  srcId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'PersonMergeDto' })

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
}).configure({ ref: 'PersonalToCDto' })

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
}).configure({ ref: 'ProfileStatBarDto' })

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
}).configure({ ref: 'ProgressDto' })

export type ProgressDto = typeof ProgressDtoSchema.infer

export const PromoteCollectionsDtoSchema = type({
  'collectionIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'promoted?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'PromoteCollectionsDto' })

export type PromoteCollectionsDto = typeof PromoteCollectionsDtoSchema.infer

export const PromoteReadingListsDtoSchema = type({
  'readingListIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'promoted?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'PromoteReadingListsDto' })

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
}).configure({ ref: 'PublicationStatusStatCount' })

export type PublicationStatusStatCount = typeof PublicationStatusStatCountSchema.infer

export const QueryContextSchema = type('1 | 2 | 4')
  .describe('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard')
  .configure({ ref: 'QueryContext' })

export type QueryContext = typeof QueryContextSchema.infer

export const ReadStatusTransitionRuleSchema = type({
  'enabled?': 'boolean',
  'days?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'transitionStatus?': ScrobbleReadStatusSchema,
  'excludedPublicationStatus?': type(type(PublicationStatusSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ReadStatusTransitionRule' })

export type ReadStatusTransitionRule = typeof ReadStatusTransitionRuleSchema.infer

export const ReadTimeByHourDtoSchema = type({
  'dataSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'stats?': type(type(Int32StatCountSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'ReadTimeByHourDto' })

export type ReadTimeByHourDto = typeof ReadTimeByHourDtoSchema.infer

export const ReaderModeSchema = type('0 | 1 | 2')
  .describe(
    'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
  )
  .configure({ ref: 'ReaderMode' })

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
}).configure({ ref: 'ReadingActivityDataDto' })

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
}).configure({ ref: 'ReadingActivityGraphEntryDto' })

export type ReadingActivityGraphEntryDto = typeof ReadingActivityGraphEntryDtoSchema.infer

export const ReadingDirectionSchema = type('0 | 1')
  .describe('Members:\n- `0` — LeftToRight\n- `1` — RightToLeft')
  .configure({ ref: 'ReadingDirection' })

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
}).configure({ ref: 'ReadingHistoryChapterItemDto' })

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
}).configure({ ref: 'ReadingHistoryItemDto' })

export type ReadingHistoryItemDto = typeof ReadingHistoryItemDtoSchema.infer

export const ReadingListTagDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  title: 'string | null',
  normalizedTitle: 'string | null',
  '+': 'reject',
}).configure({ ref: 'ReadingListTagDto' })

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
}).configure({ ref: 'ReadingListDto' })

export type ReadingListDto = typeof ReadingListDtoSchema.infer

export const ReadingListFilterFieldSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8')
  .describe(
    'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
  )
  .configure({ ref: 'ReadingListFilterField' })

export type ReadingListFilterField = typeof ReadingListFilterFieldSchema.infer

export const ReadingListFilterStatementDtoSchema = type({
  'comparison?': FilterComparisonSchema,
  'field?': ReadingListFilterFieldSchema,
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ReadingListFilterStatementDto' })

export type ReadingListFilterStatementDto = typeof ReadingListFilterStatementDtoSchema.infer

export const ReadingListSortFieldSchema = type('1 | 2 | 3 | 4')
  .describe(
    'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
  )
  .configure({ ref: 'ReadingListSortField' })

export type ReadingListSortField = typeof ReadingListSortFieldSchema.infer

export const ReadingListSortOptionDtoSchema = type({
  'sortField?': ReadingListSortFieldSchema,
  'isAscending?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ReadingListSortOptionDto' })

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
}).configure({ ref: 'ReadingListFilterDto' })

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
}).configure({ ref: 'ReadingListInfoDto' })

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
}).configure({ ref: 'ReadingListItemChapterDto' })

export type ReadingListItemChapterDto = typeof ReadingListItemChapterDtoSchema.infer

export const ReadingListItemVolumeDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'minNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'maxNumber?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ReadingListItemVolumeDto' })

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
}).configure({ ref: 'ReadingListItemDto' })

export type ReadingListItemDto = typeof ReadingListItemDtoSchema.infer

export const ReadingPaceDtoSchema = type({
  'hoursRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pagesRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wordsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'booksRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'comicsRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'daysInRange?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ReadingPaceDto' })

export type ReadingPaceDto = typeof ReadingPaceDtoSchema.infer

export const ReadingProfileKindSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit')
  .configure({ ref: 'ReadingProfileKind' })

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
}).configure({ ref: 'ReadingSessionDto' })

export type ReadingSessionDto = typeof ReadingSessionDtoSchema.infer

export const RecommendedSeriesDtoSchema = type({
  series: SeriesDtoSchema,
  'source?': RecommendationSourceSchema,
  '+': 'reject',
}).configure({ ref: 'RecommendedSeriesDto' })

export type RecommendedSeriesDto = typeof RecommendedSeriesDtoSchema.infer

export const RecommendationDtoSchema = type({
  'ownedSeries?': type(type(RecommendedSeriesDtoSchema).array()).or('null'),
  'externalSeries?': type(type(ExternalSeriesDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'RecommendationDto' })

export type RecommendationDto = typeof RecommendationDtoSchema.infer

export const RefreshSeriesDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'forceUpdate?': 'boolean',
  'forceColorscape?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'RefreshSeriesDto' })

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
}).configure({ ref: 'RegisterDto' })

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
}).configure({ ref: 'RelatedSeriesDto' })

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
}).configure({ ref: 'RemapRuleDto' })

export type RemapRuleDto = typeof RemapRuleDtoSchema.infer

export const RemoveBookmarkForSeriesDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'RemoveBookmarkForSeriesDto' })

export type RemoveBookmarkForSeriesDto = typeof RemoveBookmarkForSeriesDtoSchema.infer

export const RenewKavitaPlusLicenseDtoSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  billingInterval: KavitaPlusBillingIntervalSchema,
  '+': 'reject',
}).configure({ ref: 'RenewKavitaPlusLicenseDto' })

export type RenewKavitaPlusLicenseDto = typeof RenewKavitaPlusLicenseDtoSchema.infer

export const RereadChapterDtoSchema = type({
  'libraryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  'format?': MangaFormatSchema,
  '+': 'reject',
}).configure({ ref: 'RereadChapterDto' })

export type RereadChapterDto = typeof RereadChapterDtoSchema.infer

export const RereadDtoSchema = type({
  shouldPrompt: 'boolean',
  'timePrompt?': 'boolean',
  'fullReread?': 'boolean',
  'daysSinceLastRead?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterOnContinue?': RereadChapterDtoSchema,
  'chapterOnReread?': RereadChapterDtoSchema,
  '+': 'reject',
}).configure({ ref: 'RereadDto' })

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
}).configure({ ref: 'ResetPasswordDto' })

export type ResetPasswordDto = typeof ResetPasswordDtoSchema.infer

export const ReviewScrobbleTargetSchema = type('0 | 1 | 2')
  .describe('Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public')
  .configure({ ref: 'ReviewScrobbleTarget' })

export type ReviewScrobbleTarget = typeof ReviewScrobbleTargetSchema.infer

export const RotateAuthKeyRequestDtoSchema = type({
  keyLength:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 8 & number.integer <= 32',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expiresUtc?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RotateAuthKeyRequestDto' })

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
}).configure({ ref: 'RunMetadataMappingsRequestDto' })

export type RunMetadataMappingsRequestDto = typeof RunMetadataMappingsRequestDtoSchema.infer

export const ScalingOptionSchema = type('0 | 1 | 2 | 3')
  .describe(
    'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
  )
  .configure({ ref: 'ScalingOption' })

export type ScalingOption = typeof ScalingOptionSchema.infer

export const ScanFolderDtoSchema = type({
  'apiKey?': 'string | null',
  'folderPath?': 'string | null',
  'abortOnNoSeriesMatch?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ScanFolderDto' })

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
}).configure({ ref: 'ScrobbleErrorDto' })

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
}).configure({ ref: 'ScrobbleEventDto' })

export type ScrobbleEventDto = typeof ScrobbleEventDtoSchema.infer

export const ScrobbleEventSortFieldSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6')
  .describe(
    'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
  )
  .configure({ ref: 'ScrobbleEventSortField' })

export type ScrobbleEventSortField = typeof ScrobbleEventSortFieldSchema.infer

export const ScrobbleEventFilterSchema = type({
  'field?': ScrobbleEventSortFieldSchema,
  'isDescending?': 'boolean',
  'query?': 'string | null',
  'includeReviews?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ScrobbleEventFilter' })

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
}).configure({ ref: 'ScrobbleHoldDto' })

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
}).configure({ ref: 'ScrobbleProviderSettingsDto' })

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
}).configure({ ref: 'ScrobbleProviderDto' })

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
}).configure({ ref: 'SearchResultDto' })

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
}).configure({ ref: 'SearchResultGroupDto' })

export type SearchResultGroupDto = typeof SearchResultGroupDtoSchema.infer

export const SendSeriesToEmailDeviceDtoSchema = type({
  'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SendSeriesToEmailDeviceDto' })

export type SendSeriesToEmailDeviceDto = typeof SendSeriesToEmailDeviceDtoSchema.infer

export const SendToEmailDeviceDtoSchema = type({
  'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'SendToEmailDeviceDto' })

export type SendToEmailDeviceDto = typeof SendToEmailDeviceDtoSchema.infer

export const SeriesByIdsDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'SeriesByIdsDto' })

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
}).configure({ ref: 'VolumeDto' })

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
}).configure({ ref: 'SeriesDetailDto' })

export type SeriesDetailDto = typeof SeriesDetailDtoSchema.infer

export const SeriesDetailPlusDtoSchema = type({
  'recommendations?': RecommendationDtoSchema,
  'reviews?': type(type(UserReviewDtoSchema).array()).or('null'),
  'ratings?': type(type(RatingDtoSchema).array()).or('null'),
  'series?': ExternalSeriesDetailDtoSchema,
  '+': 'reject',
}).configure({ ref: 'SeriesDetailPlusDto' })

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
}).configure({ ref: 'SeriesDtoStatCount' })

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
  .configure({ ref: 'SeriesFilterField' })

export type SeriesFilterField = typeof SeriesFilterFieldSchema.infer

export const SeriesFilterStatementDtoSchema = type({
  'comparison?': FilterComparisonSchema,
  'field?': SeriesFilterFieldSchema,
  'value?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SeriesFilterStatementDto' })

export type SeriesFilterStatementDto = typeof SeriesFilterStatementDtoSchema.infer

export const SeriesSortFieldSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11')
  .describe(
    'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
  )
  .configure({ ref: 'SeriesSortField' })

export type SeriesSortField = typeof SeriesSortFieldSchema.infer

export const SeriesSortOptionDtoSchema = type({
  'sortField?': SeriesSortFieldSchema,
  'isAscending?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'SeriesSortOptionDto' })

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
}).configure({ ref: 'SeriesFilterV2Dto' })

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
}).configure({ ref: 'SeriesMetadataDto' })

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
}).configure({ ref: 'ServerInfoSlimDto' })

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
}).configure({ ref: 'SmtpConfigDto' })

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
}).configure({ ref: 'ServerSettingDto' })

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
}).configure({ ref: 'ServerStatisticsDto' })

export type ServerStatisticsDto = typeof ServerStatisticsDtoSchema.infer

export const SideNavStreamTypeSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9')
  .describe(
    'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
  )
  .configure({ ref: 'SideNavStreamType' })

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
}).configure({ ref: 'SideNavStreamDto' })

export type SideNavStreamDto = typeof SideNavStreamDtoSchema.infer

export const ThemeProviderSchema = type('1 | 2')
  .describe('Members:\n- `1` — System\n- `2` — Custom')
  .configure({ ref: 'ThemeProvider' })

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
}).configure({ ref: 'SiteThemeDto' })

export type SiteThemeDto = typeof SiteThemeDtoSchema.infer

export const SmartFilterDtoSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string | null',
  filter: 'string | null',
  entityType: FilterEntityTypeSchema,
  '+': 'reject',
}).configure({ ref: 'SmartFilterDto' })

export type SmartFilterDto = typeof SmartFilterDtoSchema.infer

export const StatBucketDtoSchema = type({
  'rangeStart?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rangeEnd?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'percentage?': 'number',
  '+': 'reject',
}).configure({ ref: 'StatBucketDto' })

export type StatBucketDto = typeof StatBucketDtoSchema.infer

export const SpreadStatsDtoSchema = type({
  'buckets?': type(type(StatBucketDtoSchema).array()).or('null'),
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SpreadStatsDto' })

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
}).configure({ ref: 'StandaloneChapterDto' })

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
}).configure({ ref: 'StringStatCount' })

export type StringStatCount = typeof StringStatCountSchema.infer

export const StringBreakDownDtoSchema = type({
  'data?': type(type(StringStatCountSchema).array()).or('null'),
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalOptions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'missing?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'StringBreakDownDto' })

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
}).configure({ ref: 'TachiyomiChapterDto' })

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
}).configure({ ref: 'TagDtoStatCount' })

export type TagDtoStatCount = typeof TagDtoStatCountSchema.infer

export const TokenRequestDtoSchema = type({
  'token?': 'string | null',
  'refreshToken?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TokenRequestDto' })

export type TokenRequestDto = typeof TokenRequestDtoSchema.infer

export const TokenValidityInfoDtoSchema = type({
  'provider?': ScrobbleProviderSchema,
  'validUntilUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'TokenValidityInfoDto' })

export type TokenValidityInfoDto = typeof TokenValidityInfoDtoSchema.infer

export const TopReadDtoSchema = type({
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'comicsTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'booksTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'mangaTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
}).configure({ ref: 'TopReadDto' })

export type TopReadDto = typeof TopReadDtoSchema.infer

export const UndoKoboRemoveBookDtoSchema = type({
  'syncPointId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'undoBookIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'UndoKoboRemoveBookDto' })

export type UndoKoboRemoveBookDto = typeof UndoKoboRemoveBookDtoSchema.infer

export const UpdateAgeRestrictionDtoSchema = type({
  ageRating: AgeRatingSchema,
  includeUnknowns: 'boolean',
  '+': 'reject',
}).configure({ ref: 'UpdateAgeRestrictionDto' })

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
}).configure({ ref: 'UpdateChapterDto' })

export type UpdateChapterDto = typeof UpdateChapterDtoSchema.infer

export const UpdateClientDeviceNameDtoSchema = type({
  'deviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateClientDeviceNameDto' })

export type UpdateClientDeviceNameDto = typeof UpdateClientDeviceNameDtoSchema.infer

export const UpdateDefaultThemeDtoSchema = type({
  'themeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UpdateDefaultThemeDto' })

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
}).configure({ ref: 'UpdateEmailDeviceDto' })

export type UpdateEmailDeviceDto = typeof UpdateEmailDeviceDtoSchema.infer

export const UpdateEmailDtoSchema = type({
  'email?': 'string | null',
  'password?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateEmailDto' })

export type UpdateEmailDto = typeof UpdateEmailDtoSchema.infer

export const UpdateKepubifyDtoSchema = type({ 'enabled?': 'boolean', '+': 'reject' }).configure({
  ref: 'UpdateKepubifyDto',
})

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
}).configure({ ref: 'UpdateLibraryDto' })

export type UpdateLibraryDto = typeof UpdateLibraryDtoSchema.infer

export const UpdateLibraryForUserDtoSchema = type({
  username: 'string | null',
  selectedLibraries: type(type(LibraryDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'UpdateLibraryForUserDto' })

export type UpdateLibraryForUserDto = typeof UpdateLibraryForUserDtoSchema.infer

export const UpdateLicenseDtoSchema = type({
  license: 'string | null',
  email: 'string | null',
  'discordId?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateLicenseDto' })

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
}).configure({ ref: 'UpdateNotificationDto' })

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
}).configure({ ref: 'UpdatePersonDto' })

export type UpdatePersonDto = typeof UpdatePersonDtoSchema.infer

export const UpdateRatingDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'userRating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
}).configure({ ref: 'UpdateRatingDto' })

export type UpdateRatingDto = typeof UpdateRatingDtoSchema.infer

export const UpdateReadingListByChapterDtoSchema = type({
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UpdateReadingListByChapterDto' })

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
}).configure({ ref: 'UpdateReadingListByMultipleDto' })

export type UpdateReadingListByMultipleDto = typeof UpdateReadingListByMultipleDtoSchema.infer

export const UpdateReadingListByMultipleSeriesDtoSchema = type({
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'UpdateReadingListByMultipleSeriesDto' })

export type UpdateReadingListByMultipleSeriesDto =
  typeof UpdateReadingListByMultipleSeriesDtoSchema.infer

export const UpdateReadingListBySeriesDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UpdateReadingListBySeriesDto' })

export type UpdateReadingListBySeriesDto = typeof UpdateReadingListBySeriesDtoSchema.infer

export const UpdateReadingListByVolumeDtoSchema = type({
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'readingListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UpdateReadingListByVolumeDto' })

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
}).configure({ ref: 'UpdateReadingListDto' })

export type UpdateReadingListDto = typeof UpdateReadingListDtoSchema.infer

export const UpdateReadingListPositionSchema = type({
  readingListId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  readingListItemId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fromPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  toPosition: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UpdateReadingListPosition' })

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
}).configure({ ref: 'UpdateRelatedSeriesDto' })

export type UpdateRelatedSeriesDto = typeof UpdateRelatedSeriesDtoSchema.infer

export const UpdateRemapRuleDtoSchema = type({
  'cblSeriesName?': 'string | null',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'volumeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cblVolume?': 'string | null',
  'cblNumber?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateRemapRuleDto' })

export type UpdateRemapRuleDto = typeof UpdateRemapRuleDtoSchema.infer

export const UpdateScrobbleProviderDtoSchema = type({
  provider: ScrobbleProviderSchema,
  'userName?': 'string | null',
  'authenticationToken?': 'string | null',
  'refreshToken?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateScrobbleProviderDto' })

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
}).configure({ ref: 'UpdateSeriesDto' })

export type UpdateSeriesDto = typeof UpdateSeriesDtoSchema.infer

export const UpdateSeriesForTagDtoSchema = type({
  'tag?': AppUserCollectionDtoSchema,
  'seriesIdsToRemove?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'UpdateSeriesForTagDto' })

export type UpdateSeriesForTagDto = typeof UpdateSeriesForTagDtoSchema.infer

export const UpdateSeriesMetadataDtoSchema = type({
  'seriesMetadata?': SeriesMetadataDtoSchema,
  '+': 'reject',
}).configure({ ref: 'UpdateSeriesMetadataDto' })

export type UpdateSeriesMetadataDto = typeof UpdateSeriesMetadataDtoSchema.infer

export const UpdateStreamPositionDtoSchema = type({
  'streamName?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fromPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'toPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'positionIncludesInvisible?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'UpdateStreamPositionDto' })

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
}).configure({ ref: 'UpdateUserDto' })

export type UpdateUserDto = typeof UpdateUserDtoSchema.infer

export const UpdateUserReviewDtoSchema = type({
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'chapterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'body?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateUserReviewDto' })

export type UpdateUserReviewDto = typeof UpdateUserReviewDtoSchema.infer

export const UpdateUsernameRequestDtoSchema = type({
  username: 'string | null',
  '+': 'reject',
}).configure({ ref: 'UpdateUsernameRequestDto' })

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
}).configure({ ref: 'UpdateVolumeDto' })

export type UpdateVolumeDto = typeof UpdateVolumeDtoSchema.infer

export const UpdateWantToReadDtoSchema = type({
  'seriesIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'UpdateWantToReadDto' })

export type UpdateWantToReadDto = typeof UpdateWantToReadDtoSchema.infer

export const UploadCoverFileDtoSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  'fileName?': 'string | null',
  'lockCover?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'UploadCoverFileDto' })

export type UploadCoverFileDto = typeof UploadCoverFileDtoSchema.infer

export const UploadUrlDtoSchema = type({
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'UploadUrlDto' })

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
}).configure({ ref: 'UserPreferencesDto' })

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
}).configure({ ref: 'UserDto' })

export type UserDto = typeof UserDtoSchema.infer

export const UserParamsSchema = type({
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'UserParams' })

export type UserParams = typeof UserParamsSchema.infer

export const UserRatingAndReviewDtoSchema = type({
  'rating?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'review?': 'string | null',
  'hasBeenRated?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'UserRatingAndReviewDto' })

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
}).configure({ ref: 'UserReadStatistics' })

export type UserReadStatistics = typeof UserReadStatisticsSchema.infer

export const WritingStyleSchema = type('0 | 1')
  .describe('Members:\n- `0` — Horizontal\n- `1` — Vertical')
  .configure({ ref: 'WritingStyle' })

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
}).configure({ ref: 'UserReadingProfileDto' })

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
}).configure({ ref: 'UserReviewExtendedDto' })

export type UserReviewExtendedDto = typeof UserReviewExtendedDtoSchema.infer

export const UserTokenInfoDtoSchema = type({
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string | null',
  'tokens?': type(type(TokenValidityInfoDtoSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'UserTokenInfoDto' })

export type UserTokenInfoDto = typeof UserTokenInfoDtoSchema.infer

export const YearMonthGroupingDtoSchema = type({
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'month?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'YearMonthGroupingDto' })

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
}).configure({ ref: 'YearMonthGroupingDtoStatCount' })

export type YearMonthGroupingDtoStatCount = typeof YearMonthGroupingDtoStatCountSchema.infer

export const AuthKeySecurityScheme = {
  type: 'apiKey',
  description: 'Auth Key authentication. Enter your Auth key from your user settings',
  name: 'x-api-key',
  in: 'header',
}
