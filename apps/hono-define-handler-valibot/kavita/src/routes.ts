import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ALMediaTitleSchema = v.partial(
  v.strictObject({
    englishTitle: v.nullable(v.string()),
    romajiTitle: v.nullable(v.string()),
    nativeTitle: v.nullable(v.string()),
    preferredTitle: v.nullable(v.string()),
  }),
)

export type ALMediaTitle = v.InferOutput<typeof ALMediaTitleSchema>

export const MessageEventPrioritySchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
  ),
)

export type MessageEventPriority = v.InferOutput<typeof MessageEventPrioritySchema>

export const SignalRMessageDtoSchema = v.strictObject({
  body: v.optional(v.any()),
  name: v.nullable(v.string()),
  title: v.optional(v.nullable(v.string())),
  subTitle: v.optional(v.nullable(v.string())),
  eventType: v.optional(v.nullable(v.string())),
  progress: v.optional(v.nullable(v.string())),
  eventTimeUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  priority: v.optional(MessageEventPrioritySchema),
  code: v.optional(v.nullable(v.string())),
  correlationId: v.optional(v.nullable(v.string())),
})

export type SignalRMessageDto = v.InferOutput<typeof SignalRMessageDtoSchema>

export const ScheduledScanDtoSchema = v.strictObject({
  jobId: v.nullable(v.string()),
  libraryId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  seriesId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  runAtUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ScheduledScanDto = v.InferOutput<typeof ScheduledScanDtoSchema>

export const ScheduledFolderScanDtoSchema = v.strictObject({
  libraryId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  fromFolderWatcher: v.optional(v.boolean()),
  runAtUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  folders: v.nullable(v.array(v.string())),
  folderCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type ScheduledFolderScanDto = v.InferOutput<typeof ScheduledFolderScanDtoSchema>

export const UpcomingTaskDtoSchema = v.strictObject({
  taskId: v.nullable(v.string()),
  cron: v.nullable(v.string()),
  nextRunUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type UpcomingTaskDto = v.InferOutput<typeof UpcomingTaskDtoSchema>

export const MediaErrorReasonSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
  ]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
  ),
)

export type MediaErrorReason = v.InferOutput<typeof MediaErrorReasonSchema>

export const ScanIssueSummaryItemDtoSchema = v.partial(
  v.strictObject({
    filePath: v.nullable(v.string()),
    reason: MediaErrorReasonSchema,
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesName: v.nullable(v.string()),
  }),
)

export type ScanIssueSummaryItemDto = v.InferOutput<typeof ScanIssueSummaryItemDtoSchema>

export const LibraryScanEndedEventBodyDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryName: v.nullable(v.string()),
    seriesAdded: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesRemoved: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesFailed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chaptersAdded: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chaptersUpdated: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    chaptersRemoved: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    problemFiles: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    newProblemFiles: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    recentProblemFiles: v.nullable(v.array(ScanIssueSummaryItemDtoSchema)),
    endsJob: v.boolean(),
  }),
)

export type LibraryScanEndedEventBodyDto = v.InferOutput<typeof LibraryScanEndedEventBodyDtoSchema>

export const RecentJobDtoSchema = v.strictObject({
  correlationId: v.nullable(v.string()),
  startedUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  endedUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  steps: v.optional(v.nullable(v.array(SignalRMessageDtoSchema))),
  completed: v.optional(v.boolean()),
  scanSummaries: v.optional(v.nullable(v.array(LibraryScanEndedEventBodyDtoSchema))),
})

export type RecentJobDto = v.InferOutput<typeof RecentJobDtoSchema>

export const ActivitySnapshotDtoSchema = v.partial(
  v.strictObject({
    bootId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    startedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    running: v.nullable(v.array(SignalRMessageDtoSchema)),
    scheduled: v.nullable(v.array(ScheduledScanDtoSchema)),
    scheduledTotal: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    scheduledFolderScans: v.nullable(v.array(ScheduledFolderScanDtoSchema)),
    upcoming: v.nullable(v.array(UpcomingTaskDtoSchema)),
    recentJobs: v.nullable(v.array(RecentJobDtoSchema)),
    recentEntries: v.nullable(v.array(SignalRMessageDtoSchema)),
  }),
)

export type ActivitySnapshotDto = v.InferOutput<typeof ActivitySnapshotDtoSchema>

export const AgeRatingSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(-1),
  ]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
  ),
)

export type AgeRating = v.InferOutput<typeof AgeRatingSchema>

export const AgeRatingDtoSchema = v.strictObject({
  value: v.optional(AgeRatingSchema),
  title: v.nullable(v.string()),
})

export type AgeRatingDto = v.InferOutput<typeof AgeRatingDtoSchema>

export const AgeRestrictionDtoSchema = v.strictObject({
  ageRating: AgeRatingSchema,
  includeUnknowns: v.boolean(),
})

export type AgeRestrictionDto = v.InferOutput<typeof AgeRestrictionDtoSchema>

export const AnnotationDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  xPath: v.nullable(v.string()),
  endingXPath: v.optional(v.nullable(v.string())),
  selectedText: v.optional(v.nullable(v.string())),
  comment: v.optional(v.nullable(v.string())),
  commentHtml: v.optional(v.nullable(v.string())),
  commentPlainText: v.optional(v.nullable(v.string())),
  chapterTitle: v.optional(v.nullable(v.string())),
  context: v.optional(v.nullable(v.string())),
  highlightCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  containsSpoiler: v.optional(v.boolean()),
  pageNumber: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  selectedSlotIndex: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  likes: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  seriesName: v.optional(v.nullable(v.string())),
  libraryName: v.optional(v.nullable(v.string())),
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ownerUserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ownerUsername: v.optional(v.nullable(v.string())),
  ageRating: v.optional(AgeRatingSchema),
  createdUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastModifiedUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AnnotationDto = v.InferOutput<typeof AnnotationDtoSchema>

export const FilterComparisonSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
    v.literal(16),
    v.literal(17),
  ]),
  v.description(
    'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
  ),
)

export type FilterComparison = v.InferOutput<typeof FilterComparisonSchema>

export const AnnotationFilterFieldSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
  ]),
  v.description(
    'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
  ),
)

export type AnnotationFilterField = v.InferOutput<typeof AnnotationFilterFieldSchema>

export const AnnotationFilterStatementDtoSchema = v.partial(
  v.strictObject({
    comparison: FilterComparisonSchema,
    field: AnnotationFilterFieldSchema,
    value: v.nullable(v.string()),
  }),
)

export type AnnotationFilterStatementDto = v.InferOutput<typeof AnnotationFilterStatementDtoSchema>

export const FilterCombinationSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Or\n- `1` — And'),
)

export type FilterCombination = v.InferOutput<typeof FilterCombinationSchema>

export const AnnotationSortFieldSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color'),
)

export type AnnotationSortField = v.InferOutput<typeof AnnotationSortFieldSchema>

export const AnnotationSortOptionDtoSchema = v.partial(
  v.strictObject({ sortField: AnnotationSortFieldSchema, isAscending: v.boolean() }),
)

export type AnnotationSortOptionDto = v.InferOutput<typeof AnnotationSortOptionDtoSchema>

export const FilterEntityTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
  ),
)

export type FilterEntityType = v.InferOutput<typeof FilterEntityTypeSchema>

export const AnnotationFilterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    statements: v.nullable(v.array(AnnotationFilterStatementDtoSchema)),
    combination: FilterCombinationSchema,
    sortOptions: AnnotationSortOptionDtoSchema,
    entityType: FilterEntityTypeSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AnnotationFilterDto = v.InferOutput<typeof AnnotationFilterDtoSchema>

export const KavitaPlusApiNameSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
  ]),
  v.description(
    'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
  ),
)

export type KavitaPlusApiName = v.InferOutput<typeof KavitaPlusApiNameSchema>

export const DailyBucketDtoSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DailyBucketDto = v.InferOutput<typeof DailyBucketDtoSchema>

export const ApiUsageDtoSchema = v.partial(
  v.strictObject({
    apiName: KavitaPlusApiNameSchema,
    lifetimeCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    last30DaysCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dailyBuckets: v.nullable(v.array(DailyBucketDtoSchema)),
  }),
)

export type ApiUsageDto = v.InferOutput<typeof ApiUsageDtoSchema>

export const ScrobbleProviderSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(5), v.literal(6)]),
  v.description(
    'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
  ),
)

export type ScrobbleProvider = v.InferOutput<typeof ScrobbleProviderSchema>

export const AppUserCollectionDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    summary: v.nullable(v.string()),
    promoted: v.boolean(),
    ageRating: AgeRatingSchema,
    itemCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    owner: v.nullable(v.string()),
    lastSyncUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    source: ScrobbleProviderSchema,
    sourceUrl: v.nullable(v.string()),
    totalSourceCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    missingSeriesFromSource: v.nullable(v.string()),
    hasCoverImage: v.boolean(),
    coverImageLocked: v.boolean(),
  }),
)

export type AppUserCollectionDto = v.InferOutput<typeof AppUserCollectionDtoSchema>

export const AppUserKoboSyncPreferencesSchema = v.partial(
  v.strictObject({
    syncItemLimit: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(25),
      v.maxValue(100),
    ),
    forwardToKoboStore: v.boolean(),
    librarySyncEnabled: v.boolean(),
    syncLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    readingListSyncEnabled: v.boolean(),
    syncReadingLists: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    collectionSyncEnabled: v.boolean(),
    syncCollections: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    managedCollection: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    hasManagedCollection: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type AppUserKoboSyncPreferences = v.InferOutput<typeof AppUserKoboSyncPreferencesSchema>

export const AppUserOpdsPreferencesSchema = v.partial(
  v.strictObject({ embedProgressIndicator: v.boolean(), includeContinueFrom: v.boolean() }),
)

export type AppUserOpdsPreferences = v.InferOutput<typeof AppUserOpdsPreferencesSchema>

export const AppUserSocialPreferencesSchema = v.partial(
  v.strictObject({
    shareReviews: v.boolean(),
    shareAnnotations: v.boolean(),
    viewOtherAnnotations: v.boolean(),
    socialLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    socialMaxAgeRating: AgeRatingSchema,
    socialIncludeUnknowns: v.boolean(),
    shareProfile: v.boolean(),
  }),
)

export type AppUserSocialPreferences = v.InferOutput<typeof AppUserSocialPreferencesSchema>

export const AuditLogMatchExternalIdsParamsDtoSchema = v.partial(
  v.strictObject({
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mangaBakaId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mangaBakaEditionId: v.nullable(v.string()),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AuditLogMatchExternalIdsParamsDto = v.InferOutput<
  typeof AuditLogMatchExternalIdsParamsDtoSchema
>

export const AuditStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info'),
)

export type AuditStatus = v.InferOutput<typeof AuditStatusSchema>

export const AuditSubjectTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
  ),
)

export type AuditSubjectType = v.InferOutput<typeof AuditSubjectTypeSchema>

export const AuthKeyProviderSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — User\n- `1` — System'),
)

export type AuthKeyProvider = v.InferOutput<typeof AuthKeyProviderSchema>

export const AuthKeyDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  key: v.nullable(v.string()),
  name: v.nullable(v.string()),
  createdAtUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expiresAtUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  lastAccessedAtUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  provider: v.optional(AuthKeyProviderSchema),
})

export type AuthKeyDto = v.InferOutput<typeof AuthKeyDtoSchema>

export const AuthKeyExpiresAtDtoSchema = v.strictObject({
  expiresAt: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AuthKeyExpiresAtDto = v.InferOutput<typeof AuthKeyExpiresAtDtoSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
  ),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const AuthorChapterDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
  }),
)

export type AuthorChapterDto = v.InferOutput<typeof AuthorChapterDtoSchema>

export const AuthorityValidationDtoSchema = v.partial(
  v.strictObject({ authority: v.nullable(v.string()) }),
)

export type AuthorityValidationDto = v.InferOutput<typeof AuthorityValidationDtoSchema>

export const AuthorityValidationResultSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
  ),
)

export type AuthorityValidationResult = v.InferOutput<typeof AuthorityValidationResultSchema>

type BookChapterItemType = {
  title?: (string | null) | undefined
  part?: (string | null) | undefined
  page?: number | undefined
  children?: (BookChapterItemType[] | null) | undefined
}

export const BookChapterItemSchema: v.GenericSchema<BookChapterItemType> = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    part: v.nullable(v.string()),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    children: v.nullable(v.array(v.lazy(() => BookChapterItemSchema))),
  }),
)

export type BookChapterItem = v.InferOutput<typeof BookChapterItemSchema>

export const MangaFormatSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
  ),
)

export type MangaFormat = v.InferOutput<typeof MangaFormatSchema>

export const PublicationStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
  ),
)

export type PublicationStatus = v.InferOutput<typeof PublicationStatusSchema>

export const BookInfoDtoSchema = v.partial(
  v.strictObject({
    bookTitle: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesFormat: MangaFormatSchema,
    seriesName: v.nullable(v.string()),
    chapterNumber: v.nullable(v.string()),
    volumeNumber: v.nullable(v.string()),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    chapterTitle: v.nullable(v.string()),
    seriesPublicationStatus: PublicationStatusSchema,
  }),
)

export type BookInfoDto = v.InferOutput<typeof BookInfoDtoSchema>

export const BookPageLayoutModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description(
    'Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)',
  ),
)

export type BookPageLayoutMode = v.InferOutput<typeof BookPageLayoutModeSchema>

export const MetadataProviderSchema = v.pipe(
  v.union([v.literal(2), v.literal(3), v.literal(4)]),
  v.description('Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup'),
)

export type MetadataProvider = v.InferOutput<typeof MetadataProviderSchema>

export const SeriesDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    originalName: v.nullable(v.string()),
    localizedName: v.nullable(v.string()),
    sortName: v.nullable(v.string()),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    coverImageLocked: v.boolean(),
    lastChapterAdded: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastChapterAddedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userRating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    hasUserRated: v.boolean(),
    totalReads: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latestReadDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    format: MangaFormatSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    sortNameLocked: v.boolean(),
    localizedNameLocked: v.boolean(),
    nameLocked: v.boolean(),
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryName: v.nullable(v.string()),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    folderPath: v.nullable(v.string()),
    lowestFolderPath: v.nullable(v.string()),
    lastFolderScanned: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hasCoverImage: v.boolean(),
    dontMatch: v.boolean(),
    isBlacklisted: v.boolean(),
    isStandAlone: v.boolean(),
    metadataProviderOverride: MetadataProviderSchema,
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mangaBakaEditionId: v.nullable(v.string()),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesDto = v.InferOutput<typeof SeriesDtoSchema>

export const BookmarkDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  imageOffset: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  xPath: v.optional(v.nullable(v.string())),
  series: v.optional(SeriesDtoSchema),
  chapterTitle: v.optional(v.nullable(v.string())),
})

export type BookmarkDto = v.InferOutput<typeof BookmarkDtoSchema>

export const LibraryTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
  ),
)

export type LibraryType = v.InferOutput<typeof LibraryTypeSchema>

export const FileDimensionDtoSchema = v.partial(
  v.strictObject({
    width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fileName: v.nullable(v.string()),
    isWide: v.boolean(),
  }),
)

export type FileDimensionDto = v.InferOutput<typeof FileDimensionDtoSchema>

export const BookmarkInfoDtoSchema = v.partial(
  v.strictObject({
    seriesName: v.nullable(v.string()),
    seriesFormat: MangaFormatSchema,
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryType: LibraryTypeSchema,
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageDimensions: v.nullable(v.array(FileDimensionDtoSchema)),
    doublePairs: v.nullable(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    ),
  }),
)

export type BookmarkInfoDto = v.InferOutput<typeof BookmarkInfoDtoSchema>

export const BookmarkSearchResultDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    localizedSeriesName: v.nullable(v.string()),
  }),
)

export type BookmarkSearchResultDto = v.InferOutput<typeof BookmarkSearchResultDtoSchema>

export const BreakPointSchema = v.pipe(
  v.union([v.literal(0), v.literal(768), v.literal(1280), v.literal(1440)]),
  v.description('Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop'),
)

export type BreakPoint = v.InferOutput<typeof BreakPointSchema>

export const BrowseGenreDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
  seriesCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  chapterCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type BrowseGenreDto = v.InferOutput<typeof BrowseGenreDtoSchema>

export const PersonRoleSchema = v.pipe(
  v.union([
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
  ]),
  v.description(
    'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
  ),
)

export type PersonRole = v.InferOutput<typeof PersonRoleSchema>

export const BrowsePersonDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  hasCoverImage: v.optional(v.boolean()),
  coverImageLocked: v.optional(v.boolean()),
  aliases: v.optional(v.nullable(v.array(v.string()))),
  description: v.optional(v.nullable(v.string())),
  asin: v.optional(v.nullable(v.string())),
  aniListId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  malId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hardcoverId: v.optional(v.nullable(v.string())),
  webLinks: v.optional(v.nullable(v.array(v.string()))),
  roles: v.optional(v.nullable(v.array(PersonRoleSchema))),
  seriesCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  chapterCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type BrowsePersonDto = v.InferOutput<typeof BrowsePersonDtoSchema>

export const BrowseTagDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
  seriesCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  chapterCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type BrowseTagDto = v.InferOutput<typeof BrowseTagDtoSchema>

export const BulkActionDtoSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    force: v.nullable(v.boolean()),
  }),
)

export type BulkActionDto = v.InferOutput<typeof BulkActionDtoSchema>

export const BulkChapterSizeRequestSchema = v.partial(
  v.strictObject({
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkChapterSizeRequest = v.InferOutput<typeof BulkChapterSizeRequestSchema>

export const BulkReadingListSizeRequestSchema = v.partial(
  v.strictObject({
    readingListIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkReadingListSizeRequest = v.InferOutput<typeof BulkReadingListSizeRequestSchema>

export const BulkRemoveBookmarkForSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkRemoveBookmarkForSeriesDto = v.InferOutput<
  typeof BulkRemoveBookmarkForSeriesDtoSchema
>

export const BulkSeriesSizeRequestSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkSeriesSizeRequest = v.InferOutput<typeof BulkSeriesSizeRequestSchema>

export const BulkSetSeriesProfilesSchema = v.partial(
  v.strictObject({
    profileIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkSetSeriesProfiles = v.InferOutput<typeof BulkSetSeriesProfilesSchema>

export const BulkUpdateSideNavStreamVisibilityDtoSchema = v.strictObject({
  ids: v.nullable(
    v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  visibility: v.boolean(),
})

export type BulkUpdateSideNavStreamVisibilityDto = v.InferOutput<
  typeof BulkUpdateSideNavStreamVisibilityDtoSchema
>

export const BulkVolumeSizeRequestSchema = v.partial(
  v.strictObject({
    volumeIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkVolumeSizeRequest = v.InferOutput<typeof BulkVolumeSizeRequestSchema>

export const CancelKavitaPlusLicenseDtoSchema = v.strictObject({
  email: v.nullable(v.string()),
  comment: v.optional(v.nullable(v.string())),
})

export type CancelKavitaPlusLicenseDto = v.InferOutput<typeof CancelKavitaPlusLicenseDtoSchema>

export const CblImportReasonSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
  ]),
  v.description(
    'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
  ),
)

export type CblImportReason = v.InferOutput<typeof CblImportReasonSchema>

export const CblMatchTierSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(-1),
  ]),
  v.description(
    'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
  ),
)

export type CblMatchTier = v.InferOutput<typeof CblMatchTierSchema>

export const CblSeriesCandidateSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
  }),
)

export type CblSeriesCandidate = v.InferOutput<typeof CblSeriesCandidateSchema>

export const CblBookResultSchema = v.partial(
  v.strictObject({
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    series: v.nullable(v.string()),
    volume: v.nullable(v.string()),
    number: v.nullable(v.string()),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListName: v.nullable(v.string()),
    reason: CblImportReasonSchema,
    matchTier: CblMatchTierSchema,
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterTitle: v.nullable(v.string()),
    matchedSeriesName: v.nullable(v.string()),
    libraryType: LibraryTypeSchema,
    chapterNumber: v.nullable(v.string()),
    candidates: v.nullable(v.array(CblSeriesCandidateSchema)),
  }),
)

export type CblBookResult = v.InferOutput<typeof CblBookResultSchema>

export const CblItemDecisionSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CblItemDecision = v.InferOutput<typeof CblItemDecisionSchema>

export const CblImportDecisionsSchema = v.partial(
  v.strictObject({
    itemResolutions: v.nullable(v.record(v.string(), CblItemDecisionSchema)),
    saveAsRemapRules: v.boolean(),
  }),
)

export type CblImportDecisions = v.InferOutput<typeof CblImportDecisionsSchema>

export const ReadingListProviderSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url'),
)

export type ReadingListProvider = v.InferOutput<typeof ReadingListProviderSchema>

export const CblFinalizeRequestDtoSchema = v.partial(
  v.strictObject({
    fileName: v.nullable(v.string()),
    decisions: CblImportDecisionsSchema,
    provider: ReadingListProviderSchema,
    repoPath: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
    sha: v.nullable(v.string()),
    promote: v.boolean(),
  }),
)

export type CblFinalizeRequestDto = v.InferOutput<typeof CblFinalizeRequestDtoSchema>

export const CblImportResultSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success'),
)

export type CblImportResult = v.InferOutput<typeof CblImportResultSchema>

export const CblImportSummaryDtoSchema = v.partial(
  v.strictObject({
    cblName: v.nullable(v.string()),
    fileName: v.nullable(v.string()),
    results: v.nullable(v.array(CblBookResultSchema)),
    success: CblImportResultSchema,
    successfulInserts: v.nullable(v.array(CblBookResultSchema)),
    isUpdate: v.boolean(),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CblImportSummaryDto = v.InferOutput<typeof CblImportSummaryDtoSchema>

export const CblReValidateRequestDtoSchema = v.partial(
  v.strictObject({ fileName: v.nullable(v.string()) }),
)

export type CblReValidateRequestDto = v.InferOutput<typeof CblReValidateRequestDtoSchema>

export const CblRemapRuleKindSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter'),
)

export type CblRemapRuleKind = v.InferOutput<typeof CblRemapRuleKindSchema>

export const CblRepoItemDtoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    path: v.nullable(v.string()),
    isDirectory: v.boolean(),
    sha: v.nullable(v.string()),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    downloadUrl: v.nullable(v.string()),
    existingReadingListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    alreadySynced: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type CblRepoItemDto = v.InferOutput<typeof CblRepoItemDtoSchema>

export const GithubRateLimitDtoSchema = v.partial(
  v.strictObject({
    remaining: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    limit: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    resetsAtUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isLow: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isExhausted: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type GithubRateLimitDto = v.InferOutput<typeof GithubRateLimitDtoSchema>

export const CblRepoBrowseResultDtoSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(CblRepoItemDtoSchema)),
    rateLimit: GithubRateLimitDtoSchema,
    fromCache: v.boolean(),
  }),
)

export type CblRepoBrowseResultDto = v.InferOutput<typeof CblRepoBrowseResultDtoSchema>

export const CblRepoImportRequestDtoSchema = v.partial(
  v.strictObject({ items: v.nullable(v.array(CblRepoItemDtoSchema)) }),
)

export type CblRepoImportRequestDto = v.InferOutput<typeof CblRepoImportRequestDtoSchema>

export const CblSavedFileDtoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    fileName: v.nullable(v.string()),
    provider: ReadingListProviderSchema,
    repoPath: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
    sha: v.nullable(v.string()),
  }),
)

export type CblSavedFileDto = v.InferOutput<typeof CblSavedFileDtoSchema>

export const ChangeEmailOnLicenseDtoSchema = v.strictObject({
  oldEmail: v.nullable(v.string()),
  newEmail: v.nullable(v.string()),
})

export type ChangeEmailOnLicenseDto = v.InferOutput<typeof ChangeEmailOnLicenseDtoSchema>

export const RatingAuthoritySchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — User\n- `1` — Critic'),
)

export type RatingAuthority = v.InferOutput<typeof RatingAuthoritySchema>

export const UserReviewDtoSchema = v.partial(
  v.strictObject({
    tagline: v.nullable(v.string()),
    body: v.nullable(v.string()),
    bodyJustText: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalVotes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    rawBody: v.nullable(v.string()),
    score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    siteUrl: v.nullable(v.string()),
    isExternal: v.boolean(),
    provider: ScrobbleProviderSchema,
    authority: RatingAuthoritySchema,
  }),
)

export type UserReviewDto = v.InferOutput<typeof UserReviewDtoSchema>

export const RatingDtoSchema = v.partial(
  v.strictObject({
    averageScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    provider: ScrobbleProviderSchema,
    authority: RatingAuthoritySchema,
    providerUrl: v.nullable(v.string()),
  }),
)

export type RatingDto = v.InferOutput<typeof RatingDtoSchema>

export const ChapterDetailPlusDtoSchema = v.partial(
  v.strictObject({
    rating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    hasBeenRated: v.boolean(),
    reviews: v.nullable(v.array(UserReviewDtoSchema)),
    ratings: v.nullable(v.array(RatingDtoSchema)),
  }),
)

export type ChapterDetailPlusDto = v.InferOutput<typeof ChapterDetailPlusDtoSchema>

export const MangaFileDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filePath: v.nullable(v.string()),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    format: MangaFormatSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    extension: v.nullable(v.string()),
    koreaderHash: v.nullable(v.string()),
  }),
)

export type MangaFileDto = v.InferOutput<typeof MangaFileDtoSchema>

export const PersonDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  hasCoverImage: v.optional(v.boolean()),
  coverImageLocked: v.optional(v.boolean()),
  aliases: v.optional(v.nullable(v.array(v.string()))),
  description: v.optional(v.nullable(v.string())),
  asin: v.optional(v.nullable(v.string())),
  aniListId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  malId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hardcoverId: v.optional(v.nullable(v.string())),
  webLinks: v.optional(v.nullable(v.array(v.string()))),
  roles: v.optional(v.nullable(v.array(PersonRoleSchema))),
})

export type PersonDto = v.InferOutput<typeof PersonDtoSchema>

export const GenreTagDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
})

export type GenreTagDto = v.InferOutput<typeof GenreTagDtoSchema>

export const TagDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
})

export type TagDto = v.InferOutput<typeof TagDtoSchema>

export const ChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    range: v.nullable(v.string()),
    number: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    title: v.nullable(v.string()),
    files: v.nullable(v.array(MangaFileDtoSchema)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalReads: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastReadingProgressUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastReadingProgress: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    coverImageLocked: v.boolean(),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    titleName: v.nullable(v.string()),
    summary: v.nullable(v.string()),
    ageRating: AgeRatingSchema,
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    volumeTitle: v.nullable(v.string()),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    webLinks: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    publicationStatus: PublicationStatusSchema,
    language: v.nullable(v.string()),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    ageRatingLocked: v.boolean(),
    publicationStatusLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    releaseDateLocked: v.boolean(),
    titleNameLocked: v.boolean(),
    sortOrderLocked: v.boolean(),
    hasCoverImage: v.boolean(),
    format: MangaFormatSchema,
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ChapterDto = v.InferOutput<typeof ChapterDtoSchema>

export const ChapterInfoDtoSchema = v.partial(
  v.strictObject({
    chapterNumber: v.nullable(v.string()),
    volumeNumber: v.nullable(v.string()),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    seriesFormat: MangaFormatSchema,
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryType: LibraryTypeSchema,
    chapterTitle: v.nullable(v.string()),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fileName: v.nullable(v.string()),
    isSpecial: v.boolean(),
    subtitle: v.nullable(v.string()),
    title: v.nullable(v.string()),
    seriesTotalPages: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    seriesTotalPagesRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    seriesPublicationStatus: PublicationStatusSchema,
    pageDimensions: v.nullable(v.array(FileDimensionDtoSchema)),
    doublePairs: v.nullable(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    ),
  }),
)

export type ChapterInfoDto = v.InferOutput<typeof ChapterInfoDtoSchema>

export const ChapterRestoreInfoDtoSchema = v.partial(
  v.strictObject({
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesTitle: v.nullable(v.string()),
    title: v.nullable(v.string()),
    removedAtUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ChapterRestoreInfoDto = v.InferOutput<typeof ChapterRestoreInfoDtoSchema>

export const CharacterRoleSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background'),
)

export type CharacterRole = v.InferOutput<typeof CharacterRoleSchema>

export const CheckForFilesInFolderRootsDtoSchema = v.partial(
  v.strictObject({ roots: v.nullable(v.array(v.string())) }),
)

export type CheckForFilesInFolderRootsDto = v.InferOutput<
  typeof CheckForFilesInFolderRootsDtoSchema
>

export const ClientDeviceTypeSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
  ]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
  ),
)

export type ClientDeviceType = v.InferOutput<typeof ClientDeviceTypeSchema>

export const ClientDevicePlatformSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
  ),
)

export type ClientDevicePlatform = v.InferOutput<typeof ClientDevicePlatformSchema>

export const ClientInfoDtoSchema = v.partial(
  v.strictObject({
    userAgent: v.nullable(v.string()),
    ipAddress: v.nullable(v.string()),
    authType: AuthenticationTypeSchema,
    clientType: ClientDeviceTypeSchema,
    appVersion: v.nullable(v.string()),
    browser: v.nullable(v.string()),
    browserVersion: v.nullable(v.string()),
    platform: ClientDevicePlatformSchema,
    deviceType: v.nullable(v.string()),
    screenWidth: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    screenHeight: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    orientation: v.nullable(v.string()),
  }),
)

export type ClientInfoDto = v.InferOutput<typeof ClientInfoDtoSchema>

export const ClientDeviceDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    friendlyName: v.nullable(v.string()),
    uiFingerprint: v.nullable(v.string()),
    currentClientInfo: ClientInfoDtoSchema,
    firstSeenUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastSeenUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ownerUsername: v.nullable(v.string()),
    ownerUserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ClientDeviceDto = v.InferOutput<typeof ClientDeviceDtoSchema>

export const ClientDeviceTypeStatCountSchema = v.partial(
  v.strictObject({
    value: ClientDeviceTypeSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ClientDeviceTypeStatCount = v.InferOutput<typeof ClientDeviceTypeStatCountSchema>

export const CollectionTagBulkAddDtoSchema = v.partial(
  v.strictObject({
    collectionTagId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    collectionTagTitle: v.nullable(v.string()),
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type CollectionTagBulkAddDto = v.InferOutput<typeof CollectionTagBulkAddDtoSchema>

export const ColorScapeDtoSchema = v.partial(
  v.strictObject({ primary: v.nullable(v.string()), secondary: v.nullable(v.string()) }),
)

export type ColorScapeDto = v.InferOutput<typeof ColorScapeDtoSchema>

export const ConfirmEmailDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  token: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(256)),
  username: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ConfirmEmailDto = v.InferOutput<typeof ConfirmEmailDtoSchema>

export const ConfirmEmailUpdateDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  token: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ConfirmEmailUpdateDto = v.InferOutput<typeof ConfirmEmailUpdateDtoSchema>

export const ConfirmMigrationEmailDtoSchema = v.partial(
  v.strictObject({ email: v.nullable(v.string()), token: v.nullable(v.string()) }),
)

export type ConfirmMigrationEmailDto = v.InferOutput<typeof ConfirmMigrationEmailDtoSchema>

export const ConfirmPasswordResetDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  token: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(256)),
})

export type ConfirmPasswordResetDto = v.InferOutput<typeof ConfirmPasswordResetDtoSchema>

export const ConflictResolutionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace'),
)

export type ConflictResolution = v.InferOutput<typeof ConflictResolutionSchema>

export const CopySettingsFromLibraryDtoSchema = v.partial(
  v.strictObject({
    sourceLibraryId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    targetLibraryIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    includeType: v.boolean(),
  }),
)

export type CopySettingsFromLibraryDto = v.InferOutput<typeof CopySettingsFromLibraryDtoSchema>

export const CoverImageSizeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge'),
)

export type CoverImageSize = v.InferOutput<typeof CoverImageSizeSchema>

export const EmailDevicePlatformSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo'),
)

export type EmailDevicePlatform = v.InferOutput<typeof EmailDevicePlatformSchema>

export const CreateEmailDeviceDtoSchema = v.strictObject({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  platform: EmailDevicePlatformSchema,
  emailAddress: v.pipe(v.string(), v.minCodePoints(1)),
})

export type CreateEmailDeviceDto = v.InferOutput<typeof CreateEmailDeviceDtoSchema>

export const CreatePersonalToCDtoSchema = v.strictObject({
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  title: v.nullable(v.string()),
  bookScrollId: v.optional(v.nullable(v.string())),
  selectedText: v.optional(v.nullable(v.string())),
})

export type CreatePersonalToCDto = v.InferOutput<typeof CreatePersonalToCDtoSchema>

export const CreateReadingListDtoSchema = v.partial(
  v.strictObject({ title: v.nullable(v.string()) }),
)

export type CreateReadingListDto = v.InferOutput<typeof CreateReadingListDtoSchema>

export const CreateRemapRuleDtoSchema = v.partial(
  v.strictObject({
    cblSeriesName: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cblVolume: v.nullable(v.string()),
    cblNumber: v.nullable(v.string()),
    volumeId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type CreateRemapRuleDto = v.InferOutput<typeof CreateRemapRuleDtoSchema>

export const DashboardStreamTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
  ),
)

export type DashboardStreamType = v.InferOutput<typeof DashboardStreamTypeSchema>

export const DashboardStreamDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  isProvided: v.optional(v.boolean()),
  order: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  smartFilterEncoded: v.optional(v.nullable(v.string())),
  smartFilterId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  streamType: v.optional(DashboardStreamTypeSchema),
  visible: v.optional(v.boolean()),
  entityType: v.optional(FilterEntityTypeSchema),
})

export type DashboardStreamDto = v.InferOutput<typeof DashboardStreamDtoSchema>

export const DateTimeStatCountWithFormatSchema = v.partial(
  v.strictObject({
    value: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    format: MangaFormatSchema,
  }),
)

export type DateTimeStatCountWithFormat = v.InferOutput<typeof DateTimeStatCountWithFormatSchema>

export const DayOfWeekSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
  ]),
  v.description(
    'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
  ),
)

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const DayOfWeekStatCountSchema = v.partial(
  v.strictObject({
    value: DayOfWeekSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DayOfWeekStatCount = v.InferOutput<typeof DayOfWeekStatCountSchema>

export const DecodeFilterDtoSchema = v.partial(
  v.strictObject({ encodedFilter: v.nullable(v.string()) }),
)

export type DecodeFilterDto = v.InferOutput<typeof DecodeFilterDtoSchema>

export const DeleteChaptersDtoSchema = v.partial(
  v.strictObject({
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type DeleteChaptersDto = v.InferOutput<typeof DeleteChaptersDtoSchema>

export const DeleteCollectionsDtoSchema = v.strictObject({
  collectionIds: v.array(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type DeleteCollectionsDto = v.InferOutput<typeof DeleteCollectionsDtoSchema>

export const DeleteReadingListsDtoSchema = v.strictObject({
  readingListIds: v.array(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type DeleteReadingListsDto = v.InferOutput<typeof DeleteReadingListsDtoSchema>

export const DeleteSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type DeleteSeriesDto = v.InferOutput<typeof DeleteSeriesDtoSchema>

export const DeviceClientBreakdownDtoSchema = v.partial(
  v.strictObject({
    records: v.nullable(v.array(ClientDeviceTypeStatCountSchema)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DeviceClientBreakdownDto = v.InferOutput<typeof DeviceClientBreakdownDtoSchema>

export const DirectoryDtoSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), fullPath: v.nullable(v.string()) }),
)

export type DirectoryDto = v.InferOutput<typeof DirectoryDtoSchema>

export const DownloadBookmarkDtoSchema = v.strictObject({ bookmarks: v.array(BookmarkDtoSchema) })

export type DownloadBookmarkDto = v.InferOutput<typeof DownloadBookmarkDtoSchema>

export const DownloadableSiteThemeDtoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    cssUrl: v.nullable(v.string()),
    cssFile: v.nullable(v.string()),
    previewUrls: v.nullable(v.array(v.string())),
    alreadyDownloaded: v.boolean(),
    sha: v.nullable(v.string()),
    path: v.nullable(v.string()),
    author: v.nullable(v.string()),
    lastCompatibleVersion: v.nullable(v.string()),
    isCompatible: v.boolean(),
    description: v.nullable(v.string()),
  }),
)

export type DownloadableSiteThemeDto = v.InferOutput<typeof DownloadableSiteThemeDtoSchema>

export const EditionEntryTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other'),
)

export type EditionEntryType = v.InferOutput<typeof EditionEntryTypeSchema>

export const EmailDeviceDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    emailAddress: v.nullable(v.string()),
    platform: EmailDevicePlatformSchema,
  }),
)

export type EmailDeviceDto = v.InferOutput<typeof EmailDeviceDtoSchema>

export const EmailHistoryDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sent: v.boolean(),
    sendDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    emailTemplate: v.nullable(v.string()),
    errorMessage: v.nullable(v.string()),
    toUserName: v.nullable(v.string()),
  }),
)

export type EmailHistoryDto = v.InferOutput<typeof EmailHistoryDtoSchema>

export const EmailTestResultDtoSchema = v.partial(
  v.strictObject({
    successful: v.boolean(),
    errorMessage: v.nullable(v.string()),
    emailAddress: v.nullable(v.string()),
  }),
)

export type EmailTestResultDto = v.InferOutput<typeof EmailTestResultDtoSchema>

export const EncodeFormatSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG'),
)

export type EncodeFormat = v.InferOutput<typeof EncodeFormatSchema>

export const FontProviderSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('Members:\n- `1` — System\n- `2` — User'),
)

export type FontProvider = v.InferOutput<typeof FontProviderSchema>

export const EpubFontDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    family: v.nullable(v.string()),
    name: v.nullable(v.string()),
    provider: FontProviderSchema,
    fileName: v.nullable(v.string()),
    style: v.nullable(v.string()),
    weight: v.nullable(v.string()),
  }),
)

export type EpubFontDto = v.InferOutput<typeof EpubFontDtoSchema>

export const ExternalChapterDtoSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    issueNumber: v.nullable(v.string()),
    criticRating: v.nullable(v.number()),
    userRating: v.nullable(v.number()),
    summary: v.nullable(v.string()),
    writers: v.nullable(v.array(v.string())),
    artists: v.nullable(v.array(v.string())),
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    publisher: v.nullable(v.string()),
    coverImageUrl: v.nullable(v.string()),
    issueUrl: v.nullable(v.string()),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangaBakaWorkId: v.nullable(v.string()),
    criticReviews: v.nullable(v.array(UserReviewDtoSchema)),
    userReviews: v.nullable(v.array(UserReviewDtoSchema)),
  }),
)

export type ExternalChapterDto = v.InferOutput<typeof ExternalChapterDtoSchema>

export const ExternalCoverImageTypeSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
  ]),
  v.description(
    'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
  ),
)

export type ExternalCoverImageType = v.InferOutput<typeof ExternalCoverImageTypeSchema>

export const ExternalCoverResponseDtoSchema = v.strictObject({
  url: v.nullable(v.string()),
  type: v.optional(ExternalCoverImageTypeSchema),
  number: v.optional(
    v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  ),
  language: v.optional(v.nullable(v.string())),
})

export type ExternalCoverResponseDto = v.InferOutput<typeof ExternalCoverResponseDtoSchema>

export const ExternalEditionDtoSchema = v.strictObject({
  id: v.nullable(v.string()),
  title: v.nullable(v.string()),
  format: v.nullable(v.string()),
  language: v.optional(v.nullable(v.string())),
  publisher: v.optional(v.nullable(v.string())),
  type: v.optional(EditionEntryTypeSchema),
  mainCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type ExternalEditionDto = v.InferOutput<typeof ExternalEditionDtoSchema>

export const PlusMediaFormatSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
  ),
)

export type PlusMediaFormat = v.InferOutput<typeof PlusMediaFormatSchema>

export const ExternalMetadataIdsDtoSchema = v.partial(
  v.strictObject({
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangabakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangaBakaEditionId: v.nullable(v.string()),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    isStandAlone: v.boolean(),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesName: v.nullable(v.string()),
    localizedSeriesName: v.nullable(v.string()),
    plusMediaFormat: PlusMediaFormatSchema,
  }),
)

export type ExternalMetadataIdsDto = v.InferOutput<typeof ExternalMetadataIdsDtoSchema>

export const LocalizedTitleDtoSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    isPrimary: v.boolean(),
    isOfficial: v.boolean(),
  }),
)

export type LocalizedTitleDto = v.InferOutput<typeof LocalizedTitleDtoSchema>

export const SeriesStaffDtoSchema = v.strictObject({
  name: v.nullable(v.string()),
  firstName: v.optional(v.nullable(v.string())),
  lastName: v.optional(v.nullable(v.string())),
  url: v.nullable(v.string()),
  role: v.nullable(v.string()),
  imageUrl: v.optional(v.nullable(v.string())),
  gender: v.optional(v.nullable(v.string())),
  description: v.optional(v.nullable(v.string())),
})

export type SeriesStaffDto = v.InferOutput<typeof SeriesStaffDtoSchema>

export const TagWeightSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
  ),
)

export type TagWeight = v.InferOutput<typeof TagWeightSchema>

export const MetadataTagDtoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    description: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    rank: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ readOnly: true }),
    ),
    isGeneralSpoiler: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isMediaSpoiler: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isAdult: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    tagWeight: TagWeightSchema,
  }),
)

export type MetadataTagDto = v.InferOutput<typeof MetadataTagDtoSchema>

export const RelationKindSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(16),
  ]),
  v.description(
    'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
  ),
)

export type RelationKind = v.InferOutput<typeof RelationKindSchema>

export const SeriesCharacterSchema = v.strictObject({
  name: v.optional(v.nullable(v.string())),
  description: v.nullable(v.string()),
  url: v.nullable(v.string()),
  imageUrl: v.optional(v.nullable(v.string())),
  role: v.optional(CharacterRoleSchema),
})

export type SeriesCharacter = v.InferOutput<typeof SeriesCharacterSchema>

type ExternalSeriesDetailDtoType = {
  name?: (string | null) | undefined
  titles?: v.InferOutput<typeof ALMediaTitleSchema> | undefined
  localizedTitles?:
    | ({ [key: string]: v.InferOutput<typeof LocalizedTitleDtoSchema>[] } | null)
    | undefined
  aniListId?: (number | null) | undefined
  malId?: (number | null) | undefined
  cbrId?: (number | null) | undefined
  hardcoverId?: (number | null) | undefined
  isStandAlone?: boolean | undefined
  mangabakaId?: (number | null) | undefined
  synonyms?: (string[] | null) | undefined
  plusMediaFormat?: v.InferOutput<typeof PlusMediaFormatSchema> | undefined
  siteUrl?: (string | null) | undefined
  coverUrl?: (string | null) | undefined
  genres?: (string[] | null) | undefined
  staff?: (v.InferOutput<typeof SeriesStaffDtoSchema>[] | null) | undefined
  tags?: (v.InferOutput<typeof MetadataTagDtoSchema>[] | null) | undefined
  summary?: (string | null) | undefined
  ageRating?: v.InferOutput<typeof AgeRatingSchema> | undefined
  ageRatingRaw?: (string | null) | undefined
  provider?: v.InferOutput<typeof ScrobbleProviderSchema> | undefined
  startDate?: (string | null) | undefined
  endDate?: (string | null) | undefined
  averageScore?: number | undefined
  chapters?: number | undefined
  volumes?: number | undefined
  relations?: (v.InferOutput<typeof SeriesRelationshipSchema>[] | null) | undefined
  characters?: (v.InferOutput<typeof SeriesCharacterSchema>[] | null) | undefined
  ratings?: (v.InferOutput<typeof RatingDtoSchema>[] | null) | undefined
  publisher?: (string | null) | undefined
  chapterDtos?: (v.InferOutput<typeof ExternalChapterDtoSchema>[] | null) | undefined
  editions?: (v.InferOutput<typeof ExternalEditionDtoSchema>[] | null) | undefined
}

export const ExternalSeriesDetailDtoSchema: v.GenericSchema<ExternalSeriesDetailDtoType> =
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      titles: ALMediaTitleSchema,
      localizedTitles: v.nullable(v.record(v.string(), v.array(LocalizedTitleDtoSchema))),
      aniListId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      malId: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      cbrId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      hardcoverId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      isStandAlone: v.boolean(),
      mangabakaId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      synonyms: v.nullable(v.array(v.string())),
      plusMediaFormat: PlusMediaFormatSchema,
      siteUrl: v.nullable(v.string()),
      coverUrl: v.nullable(v.string()),
      genres: v.nullable(v.array(v.string())),
      staff: v.nullable(v.array(SeriesStaffDtoSchema)),
      tags: v.nullable(v.array(MetadataTagDtoSchema)),
      summary: v.nullable(v.string()),
      ageRating: AgeRatingSchema,
      ageRatingRaw: v.nullable(v.string()),
      provider: ScrobbleProviderSchema,
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      averageScore: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      chapters: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      volumes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      relations: v.nullable(v.array(v.lazy(() => SeriesRelationshipSchema))),
      characters: v.nullable(v.array(SeriesCharacterSchema)),
      ratings: v.nullable(v.array(RatingDtoSchema)),
      publisher: v.nullable(v.string()),
      chapterDtos: v.nullable(v.array(ExternalChapterDtoSchema)),
      editions: v.nullable(v.array(ExternalEditionDtoSchema)),
    }),
  )

export type ExternalSeriesDetailDto = v.InferOutput<typeof ExternalSeriesDetailDtoSchema>

type SeriesRelationshipType = {
  aniListId?: number | undefined
  malId?: (number | null) | undefined
  mangabakaId?: (number | null) | undefined
  seriesName?: v.InferOutput<typeof ALMediaTitleSchema> | undefined
  relation?: v.InferOutput<typeof RelationKindSchema> | undefined
  provider?: v.InferOutput<typeof ScrobbleProviderSchema> | undefined
  format?: v.InferOutput<typeof PlusMediaFormatSchema> | undefined
  series?: v.InferOutput<typeof ExternalSeriesDetailDtoSchema> | undefined
  metadataProvider?: v.InferOutput<typeof MetadataProviderSchema> | undefined
}

export const SeriesRelationshipSchema: v.GenericSchema<SeriesRelationshipType> = v.partial(
  v.strictObject({
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangabakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesName: ALMediaTitleSchema,
    relation: RelationKindSchema,
    provider: ScrobbleProviderSchema,
    format: PlusMediaFormatSchema,
    series: v.lazy(() => ExternalSeriesDetailDtoSchema),
    metadataProvider: MetadataProviderSchema,
  }),
)

export type SeriesRelationship = v.InferOutput<typeof SeriesRelationshipSchema>

export const RecommendationSourceSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized'),
)

export type RecommendationSource = v.InferOutput<typeof RecommendationSourceSchema>

export const ExternalSeriesDtoSchema = v.strictObject({
  name: v.nullable(v.string()),
  coverUrl: v.nullable(v.string()),
  url: v.nullable(v.string()),
  summary: v.optional(v.nullable(v.string())),
  aniListId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  mangaBakaId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  malId: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  hardcoverId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  provider: v.optional(ScrobbleProviderSchema),
  metadataProvider: v.optional(MetadataProviderSchema),
  recommendationSource: v.optional(RecommendationSourceSchema),
  ageRating: v.optional(AgeRatingSchema),
})

export type ExternalSeriesDto = v.InferOutput<typeof ExternalSeriesDtoSchema>

export const ExternalSeriesMatchDtoSchema = v.partial(
  v.strictObject({
    series: ExternalSeriesDetailDtoSchema,
    matchRating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type ExternalSeriesMatchDto = v.InferOutput<typeof ExternalSeriesMatchDtoSchema>

export const ExternalSourceDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.nullable(v.string()),
  host: v.nullable(v.string()),
  apiKey: v.nullable(v.string()),
})

export type ExternalSourceDto = v.InferOutput<typeof ExternalSourceDtoSchema>

export const MetadataFieldTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Genre\n- `1` — Tag'),
)

export type MetadataFieldType = v.InferOutput<typeof MetadataFieldTypeSchema>

export const MetadataFieldMappingDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sourceType: MetadataFieldTypeSchema,
    destinationType: MetadataFieldTypeSchema,
    sourceValue: v.nullable(v.string()),
    destinationValue: v.nullable(v.string()),
    excludeFromSource: v.boolean(),
  }),
)

export type MetadataFieldMappingDto = v.InferOutput<typeof MetadataFieldMappingDtoSchema>

export const FieldMappingsDtoSchema = v.partial(
  v.strictObject({
    blacklist: v.nullable(v.array(v.string())),
    whitelist: v.nullable(v.array(v.string())),
    ageRatingMappings: v.nullable(v.record(v.string(), AgeRatingSchema)),
    fieldMappings: v.nullable(v.array(MetadataFieldMappingDtoSchema)),
  }),
)

export type FieldMappingsDto = v.InferOutput<typeof FieldMappingsDtoSchema>

export const SeriesNameLanguageDtoSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), localizedName: v.nullable(v.string()) }),
)

export type SeriesNameLanguageDto = v.InferOutput<typeof SeriesNameLanguageDtoSchema>

export const MetadataSettingFieldSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(20),
    v.literal(21),
    v.literal(22),
    v.literal(23),
    v.literal(24),
    v.literal(25),
    v.literal(40),
  ]),
  v.description(
    'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
  ),
)

export type MetadataSettingField = v.InferOutput<typeof MetadataSettingFieldSchema>

export const MetadataSettingsDtoSchema = v.partial(
  v.strictObject({
    blacklist: v.nullable(v.array(v.string())),
    whitelist: v.nullable(v.array(v.string())),
    ageRatingMappings: v.nullable(v.record(v.string(), AgeRatingSchema)),
    fieldMappings: v.nullable(v.array(MetadataFieldMappingDtoSchema)),
    enabled: v.boolean(),
    enableExtendedMetadataProcessing: v.boolean(),
    enableSummary: v.boolean(),
    enablePublicationStatus: v.boolean(),
    enableAgeRating: v.boolean(),
    enableRelationships: v.boolean(),
    enablePeople: v.boolean(),
    enableStartDate: v.boolean(),
    enableLocalizedName: v.boolean(),
    enableName: v.boolean(),
    enableCoverImage: v.boolean(),
    enableChapterSummary: v.boolean(),
    enableChapterReleaseDate: v.boolean(),
    enableChapterTitle: v.boolean(),
    enableChapterPublisher: v.boolean(),
    enableChapterCoverImage: v.boolean(),
    enableVolumeCoverImage: v.boolean(),
    enableGenres: v.boolean(),
    enableTags: v.boolean(),
    firstLastPeopleNaming: v.boolean(),
    externalAgeRatingMappings: v.nullable(v.record(v.string(), AgeRatingSchema)),
    globalLanguageTitleSettings: SeriesNameLanguageDtoSchema,
    libraryLanguageTitleOverrides: v.nullable(v.record(v.string(), SeriesNameLanguageDtoSchema)),
    overrides: v.nullable(v.array(MetadataSettingFieldSchema)),
    personRoles: v.nullable(v.array(PersonRoleSchema)),
    filterAboveWeight: TagWeightSchema,
  }),
)

export type MetadataSettingsDto = v.InferOutput<typeof MetadataSettingsDtoSchema>

export const FieldMappingsImportResultDtoSchema = v.partial(
  v.strictObject({
    success: v.boolean(),
    resultingMetadataSettings: MetadataSettingsDtoSchema,
    ageRatingConflicts: v.nullable(v.array(v.string())),
  }),
)

export type FieldMappingsImportResultDto = v.InferOutput<typeof FieldMappingsImportResultDtoSchema>

export const FileExtensionDtoSchema = v.partial(
  v.strictObject({
    extension: v.nullable(v.string()),
    format: MangaFormatSchema,
    totalSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalFiles: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type FileExtensionDto = v.InferOutput<typeof FileExtensionDtoSchema>

export const FileExtensionBreakdownDtoSchema = v.partial(
  v.strictObject({
    totalFileSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fileBreakdown: v.nullable(v.array(FileExtensionDtoSchema)),
  }),
)

export type FileExtensionBreakdownDto = v.InferOutput<typeof FileExtensionBreakdownDtoSchema>

export const FileTypeGroupSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images'),
)

export type FileTypeGroup = v.InferOutput<typeof FileTypeGroupSchema>

export const FolderWatchFallbackReasonSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Errors\n- `1` — MissedChange'),
)

export type FolderWatchFallbackReason = v.InferOutput<typeof FolderWatchFallbackReasonSchema>

export const FolderWatchMethodSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
  ),
)

export type FolderWatchMethod = v.InferOutput<typeof FolderWatchMethodSchema>

export const FolderWatchModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
  ),
)

export type FolderWatchMode = v.InferOutput<typeof FolderWatchModeSchema>

export const FolderWatchStatusDtoSchema = v.partial(
  v.strictObject({
    mode: FolderWatchModeSchema,
    method: FolderWatchMethodSchema,
    reason: FolderWatchFallbackReasonSchema,
    folder: v.nullable(v.string()),
    successes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    successesNeeded: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    needsLibraryScan: v.boolean(),
    enableFolderWatching: v.boolean(),
  }),
)

export type FolderWatchStatusDto = v.InferOutput<typeof FolderWatchStatusDtoSchema>

export const FontDeleteResultDtoSchema = v.partial(
  v.strictObject({ deleted: v.boolean(), inUse: v.boolean() }),
)

export type FontDeleteResultDto = v.InferOutput<typeof FontDeleteResultDtoSchema>

export const GenreTagDtoStatCountSchema = v.partial(
  v.strictObject({
    value: GenreTagDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type GenreTagDtoStatCount = v.InferOutput<typeof GenreTagDtoStatCountSchema>

export const GroupedSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesName: v.nullable(v.string()),
    localizedSeriesName: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryType: LibraryTypeSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    format: MangaFormatSchema,
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type GroupedSeriesDto = v.InferOutput<typeof GroupedSeriesDtoSchema>

export const RgbaColorSchema = v.partial(
  v.strictObject({
    r: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    g: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    b: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    a: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  }),
)

export type RgbaColor = v.InferOutput<typeof RgbaColorSchema>

export const HighlightSlotSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    slotNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    color: RgbaColorSchema,
  }),
)

export type HighlightSlot = v.InferOutput<typeof HighlightSlotSchema>

export const HourEstimateRangeDtoSchema = v.partial(
  v.strictObject({
    minHours: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maxHours: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    avgHours: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    pageCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type HourEstimateRangeDto = v.InferOutput<typeof HourEstimateRangeDtoSchema>

export const IFilterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    combination: FilterCombinationSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    entityType: FilterEntityTypeSchema,
  }),
)

export type IFilterDto = v.InferOutput<typeof IFilterDtoSchema>

export const IdentityProviderSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)'),
)

export type IdentityProvider = v.InferOutput<typeof IdentityProviderSchema>

export const ImportModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Replace\n- `1` — Merge'),
)

export type ImportMode = v.InferOutput<typeof ImportModeSchema>

export const ImportSettingsDtoSchema = v.partial(
  v.strictObject({
    importMode: ImportModeSchema,
    resolution: ConflictResolutionSchema,
    whitelist: v.boolean(),
    blacklist: v.boolean(),
    ageRatings: v.boolean(),
    fieldMappings: v.boolean(),
    ageRatingConflictResolutions: v.nullable(v.record(v.string(), ConflictResolutionSchema)),
  }),
)

export type ImportSettingsDto = v.InferOutput<typeof ImportSettingsDtoSchema>

export const ImportFieldMappingsDtoSchema = v.partial(
  v.strictObject({ settings: ImportSettingsDtoSchema, data: FieldMappingsDtoSchema }),
)

export type ImportFieldMappingsDto = v.InferOutput<typeof ImportFieldMappingsDtoSchema>

export const Int32StatCountSchema = v.partial(
  v.strictObject({
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type Int32StatCount = v.InferOutput<typeof Int32StatCountSchema>

export const InviteUserDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  roles: v.optional(v.nullable(v.array(v.string()))),
  libraries: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  ageRestriction: v.optional(AgeRestrictionDtoSchema),
})

export type InviteUserDto = v.InferOutput<typeof InviteUserDtoSchema>

export const InviteUserResponseSchema = v.partial(
  v.strictObject({
    emailLink: v.nullable(v.string()),
    emailSent: v.boolean(),
    invalidEmail: v.boolean(),
  }),
)

export type InviteUserResponse = v.InferOutput<typeof InviteUserResponseSchema>

export const JobDtoSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    title: v.nullable(v.string()),
    createdAtUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastExecutionUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    cron: v.nullable(v.string()),
  }),
)

export type JobDto = v.InferOutput<typeof JobDtoSchema>

export const JumpKeyDtoSchema = v.partial(
  v.strictObject({
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    key: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type JumpKeyDto = v.InferOutput<typeof JumpKeyDtoSchema>

export const KavitaLocaleSchema = v.partial(
  v.strictObject({
    fileName: v.nullable(v.string()),
    renderName: v.nullable(v.string()),
    translationCompletion: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    isRtL: v.boolean(),
    hash: v.nullable(v.string()),
  }),
)

export type KavitaLocale = v.InferOutput<typeof KavitaLocaleSchema>

export const KavitaPlusAuditCategorySchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
  ),
)

export type KavitaPlusAuditCategory = v.InferOutput<typeof KavitaPlusAuditCategorySchema>

export const KavitaPlusEventTypeSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(10),
    v.literal(11),
    v.literal(13),
    v.literal(20),
    v.literal(21),
    v.literal(22),
    v.literal(30),
    v.literal(31),
    v.literal(40),
    v.literal(41),
    v.literal(50),
    v.literal(51),
    v.literal(52),
    v.literal(53),
    v.literal(54),
    v.literal(55),
    v.literal(56),
    v.literal(57),
    v.literal(60),
    v.literal(61),
    v.literal(62),
    v.literal(80),
    v.literal(81),
  ]),
  v.description(
    'Members:\n- `0` — SeriesMatched\n- `1` — SeriesMatchFailed\n- `2` — SeriesBlacklisted\n- `3` — SeriesMatchFixed\n- `4` — SeriesDontMatchSet\n- `5` — SeriesMetadataProviderOverrideSet\n- `10` — MetadataFetched\n- `11` — MetadataUpdated\n- `13` — CoverUpdated\n- `20` — ChapterMetadataUpdated\n- `21` — ChapterCoverUpdated\n- `22` — VolumeCoverUpdated\n- `30` — PersonCoverUpdated\n- `31` — PersonAliasAdded\n- `40` — CollectionSynced\n- `41` — CollectionItemAdded\n- `50` — ScrobbleEventCreated\n- `51` — ScrobbleEventUpdated\n- `52` — ScrobbleEventSent\n- `53` — ScrobbleEventFailed\n- `54` — ScrobbleRateLimitHit\n- `55` — ScrobbleEventSkipped\n- `56` — ScrobbleHoldRemoved\n- `57` — ScrobbleHoldAdded\n- `60` — SyncStarted\n- `61` — SyncCompleted\n- `62` — SyncFailed\n- `80` — SystemTokenRefresh\n- `81` — SystemProviderInfoSync',
  ),
)

export type KavitaPlusEventType = v.InferOutput<typeof KavitaPlusEventTypeSchema>

export const MetadataFieldChangeKindSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
  ]),
  v.description(
    'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
  ),
)

export type MetadataFieldChangeKind = v.InferOutput<typeof MetadataFieldChangeKindSchema>

export const MetadataFieldChangeDtoSchema = v.partial(
  v.strictObject({
    field: MetadataFieldChangeKindSchema,
    from: v.any(),
    to: v.any(),
    note: v.nullable(v.string()),
  }),
)

export type MetadataFieldChangeDto = v.InferOutput<typeof MetadataFieldChangeDtoSchema>

export const ScrobbleEventTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
  ),
)

export type ScrobbleEventType = v.InferOutput<typeof ScrobbleEventTypeSchema>

export const ScrobbleReadStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
  ),
)

export type ScrobbleReadStatus = v.InferOutput<typeof ScrobbleReadStatusSchema>

export const KavitaPlusScrobbleDetailsDtoSchema = v.partial(
  v.strictObject({
    scrobbleEventType: ScrobbleEventTypeSchema,
    chapterNumber: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    volumeNumber: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    percentRead: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    rating: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    reviewBody: v.nullable(v.string()),
    readStatus: ScrobbleReadStatusSchema,
    provider: ScrobbleProviderSchema,
    libraryType: LibraryTypeSchema,
  }),
)

export type KavitaPlusScrobbleDetailsDto = v.InferOutput<typeof KavitaPlusScrobbleDetailsDtoSchema>

export const KavitaPlusAuditMatchDetailsDtoSchema = v.partial(
  v.strictObject({
    matchedName: v.nullable(v.string()),
    before: AuditLogMatchExternalIdsParamsDtoSchema,
    after: AuditLogMatchExternalIdsParamsDtoSchema,
    reason: v.nullable(v.string()),
    dontMatch: v.nullable(v.boolean()),
    previousProvider: MetadataProviderSchema,
    newProvider: MetadataProviderSchema,
    isProviderOverride: v.nullable(v.boolean()),
  }),
)

export type KavitaPlusAuditMatchDetailsDto = v.InferOutput<
  typeof KavitaPlusAuditMatchDetailsDtoSchema
>

export const KavitaPlusAuditSyncDetailsDtoSchema = v.partial(
  v.strictObject({
    collectionName: v.nullable(v.string()),
    stackId: v.nullable(v.string()),
    itemCount: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    missingCount: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    collectionUrl: v.nullable(v.string()),
    seriesName: v.nullable(v.string()),
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    userName: v.nullable(v.string()),
    hasMal: v.nullable(v.boolean()),
    hasAniList: v.nullable(v.boolean()),
    seriesMatched: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type KavitaPlusAuditSyncDetailsDto = v.InferOutput<
  typeof KavitaPlusAuditSyncDetailsDtoSchema
>

export const MetadataFetchTriggerSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
  ),
)

export type MetadataFetchTrigger = v.InferOutput<typeof MetadataFetchTriggerSchema>

export const KavitaPlusAuditMetadataExtrasDtoSchema = v.partial(
  v.strictObject({
    coverUrl: v.nullable(v.string()),
    issueNumber: v.nullable(v.string()),
    volumeNumber: v.nullable(v.string()),
    personName: v.nullable(v.string()),
    aliasAdded: v.nullable(v.string()),
    fetchTrigger: MetadataFetchTriggerSchema,
  }),
)

export type KavitaPlusAuditMetadataExtrasDto = v.InferOutput<
  typeof KavitaPlusAuditMetadataExtrasDtoSchema
>

export const KavitaPlusUserInfoSchema = v.strictObject({ username: v.nullable(v.string()) })

export type KavitaPlusUserInfo = v.InferOutput<typeof KavitaPlusUserInfoSchema>

export const KavitaPlusAuditSystemDetailsDtoSchema = v.partial(
  v.strictObject({
    provider: ScrobbleProviderSchema,
    validUntilUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userInfo: KavitaPlusUserInfoSchema,
  }),
)

export type KavitaPlusAuditSystemDetailsDto = v.InferOutput<
  typeof KavitaPlusAuditSystemDetailsDtoSchema
>

export const KavitaPlusAuditEntryDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    category: KavitaPlusAuditCategorySchema,
    eventType: KavitaPlusEventTypeSchema,
    status: AuditStatusSchema,
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    libraryId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesName: v.nullable(v.string()),
    subjectType: AuditSubjectTypeSchema,
    subjectId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    userId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    username: v.nullable(v.string()),
    diff: v.nullable(v.array(MetadataFieldChangeDtoSchema)),
    errorMessage: v.nullable(v.string()),
    scrobbleErrorId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    scrobbleDetails: KavitaPlusScrobbleDetailsDtoSchema,
    matchDetails: KavitaPlusAuditMatchDetailsDtoSchema,
    syncDetails: KavitaPlusAuditSyncDetailsDtoSchema,
    metadataExtras: KavitaPlusAuditMetadataExtrasDtoSchema,
    systemDetails: KavitaPlusAuditSystemDetailsDtoSchema,
    canRetry: v.boolean(),
  }),
)

export type KavitaPlusAuditEntryDto = v.InferOutput<typeof KavitaPlusAuditEntryDtoSchema>

export const KavitaPlusAuditFilterDtoSchema = v.partial(
  v.strictObject({
    category: KavitaPlusAuditCategorySchema,
    status: AuditStatusSchema,
    subjectType: AuditSubjectTypeSchema,
    provider: ScrobbleProviderSchema,
    userId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    fromUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    toUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    search: v.nullable(v.string()),
  }),
)

export type KavitaPlusAuditFilterDto = v.InferOutput<typeof KavitaPlusAuditFilterDtoSchema>

export const KavitaPlusAuditSeriesInfoDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    isMatched: v.boolean(),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metronId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    isStandAlone: v.boolean(),
    metadataProvider: MetadataProviderSchema,
    nextRefreshUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastRefreshedUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    recentEvents: v.nullable(v.array(KavitaPlusAuditEntryDtoSchema)),
  }),
)

export type KavitaPlusAuditSeriesInfoDto = v.InferOutput<typeof KavitaPlusAuditSeriesInfoDtoSchema>

export const KavitaPlusAuditStatsDtoSchema = v.partial(
  v.strictObject({
    events24H: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    failures24H: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    unresolvedMatchFailures: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    matchedSeriesCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalEligibleSeriesCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    staleMatchesCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    blacklistedSeriesCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    scrobbleQueueCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type KavitaPlusAuditStatsDto = v.InferOutput<typeof KavitaPlusAuditStatsDtoSchema>

export const KavitaPlusBillingIntervalSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year'),
)

export type KavitaPlusBillingInterval = v.InferOutput<typeof KavitaPlusBillingIntervalSchema>

export const KavitaPlusLicenseUsageDtoSchema = v.partial(
  v.strictObject({
    generatedAtUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    stats: v.nullable(v.array(ApiUsageDtoSchema)),
  }),
)

export type KavitaPlusLicenseUsageDto = v.InferOutput<typeof KavitaPlusLicenseUsageDtoSchema>

export const KavitaPlusMyAuditStatsDtoSchema = v.partial(
  v.strictObject({
    events24H: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    failures24H: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    scrobbleQueueCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type KavitaPlusMyAuditStatsDto = v.InferOutput<typeof KavitaPlusMyAuditStatsDtoSchema>

export const KavitaPlusProductInfoDtoSchema = v.partial(
  v.strictObject({
    productName: v.nullable(v.string()),
    priceAmount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    priceCurrency: v.nullable(v.string()),
    billingInterval: KavitaPlusBillingIntervalSchema,
  }),
)

export type KavitaPlusProductInfoDto = v.InferOutput<typeof KavitaPlusProductInfoDtoSchema>

export const KavitaPlusProviderHealthIncidentTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('Members:\n- `1` — Degraded\n- `2` — Down'),
)

export type KavitaPlusProviderHealthIncidentType = v.InferOutput<
  typeof KavitaPlusProviderHealthIncidentTypeSchema
>

export const KavitaPlusProviderHealthStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down'),
)

export type KavitaPlusProviderHealthStatus = v.InferOutput<
  typeof KavitaPlusProviderHealthStatusSchema
>

export const KavitaPlusProviderIncidentDtoSchema = v.partial(
  v.strictObject({
    startedAtUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endedAtUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    type: KavitaPlusProviderHealthIncidentTypeSchema,
  }),
)

export type KavitaPlusProviderIncidentDto = v.InferOutput<
  typeof KavitaPlusProviderIncidentDtoSchema
>

export const KavitaPlusProviderHealthSnapshotDtoSchema = v.partial(
  v.strictObject({
    provider: ScrobbleProviderSchema,
    avgLatencyMs: v.number(),
    status: KavitaPlusProviderHealthStatusSchema,
    lastIncident: KavitaPlusProviderIncidentDtoSchema,
  }),
)

export type KavitaPlusProviderHealthSnapshotDto = v.InferOutput<
  typeof KavitaPlusProviderHealthSnapshotDtoSchema
>

export const KavitaPlusRegistrationErrorCodeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
  ),
)

export type KavitaPlusRegistrationErrorCode = v.InferOutput<
  typeof KavitaPlusRegistrationErrorCodeSchema
>

export const KavitaPlusRegisterResultDtoSchema = v.partial(
  v.strictObject({
    success: v.boolean(),
    isSubscriptionActive: v.boolean(),
    errorCode: KavitaPlusRegistrationErrorCodeSchema,
  }),
)

export type KavitaPlusRegisterResultDto = v.InferOutput<typeof KavitaPlusRegisterResultDtoSchema>

export const KavitaPlusSubscriptionStateSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
  ),
)

export type KavitaPlusSubscriptionState = v.InferOutput<typeof KavitaPlusSubscriptionStateSchema>

export const KepubifyCheckStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported'),
)

export type KepubifyCheckStatus = v.InferOutput<typeof KepubifyCheckStatusSchema>

export const KepubifyOffReasonSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
  ),
)

export type KepubifyOffReason = v.InferOutput<typeof KepubifyOffReasonSchema>

export const KepubifySourceSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Shipped\n- `1` — Custom'),
)

export type KepubifySource = v.InferOutput<typeof KepubifySourceSchema>

export const KepubifyStatusDtoSchema = v.partial(
  v.strictObject({
    status: KepubifyCheckStatusSchema,
    source: KepubifySourceSchema,
    path: v.nullable(v.string()),
    reason: KepubifyOffReasonSchema,
  }),
)

export type KepubifyStatusDto = v.InferOutput<typeof KepubifyStatusDtoSchema>

export const KeyBindSchema = v.strictObject({
  key: v.nullable(v.string()),
  control: v.optional(v.boolean()),
  shift: v.optional(v.boolean()),
  meta: v.optional(v.boolean()),
  alt: v.optional(v.boolean()),
  controllerSequence: v.optional(v.nullable(v.array(v.string()))),
})

export type KeyBind = v.InferOutput<typeof KeyBindSchema>

export const KoboSyncPointDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    deviceId: v.nullable(v.string()),
    removedChapterCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    lastSync: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type KoboSyncPointDto = v.InferOutput<typeof KoboSyncPointDtoSchema>

export const KoreaderBookDtoSchema = v.partial(
  v.strictObject({
    document: v.nullable(v.string()),
    device_id: v.nullable(v.string()),
    device: v.nullable(v.string()),
    percentage: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    progress: v.nullable(v.string()),
    timestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type KoreaderBookDto = v.InferOutput<typeof KoreaderBookDtoSchema>

export const KoreaderProgressUpdateDtoSchema = v.partial(
  v.strictObject({
    document: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type KoreaderProgressUpdateDto = v.InferOutput<typeof KoreaderProgressUpdateDtoSchema>

export const LanguageDtoSchema = v.strictObject({
  isoCode: v.nullable(v.string()),
  title: v.nullable(v.string()),
})

export type LanguageDto = v.InferOutput<typeof LanguageDtoSchema>

export const LayoutModeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)',
  ),
)

export type LayoutMode = v.InferOutput<typeof LayoutModeSchema>

export const LibraryDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    type: LibraryTypeSchema,
    lastScanned: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    folderWatchMode: FolderWatchModeSchema,
    includeInDashboard: v.boolean(),
    includeInRecommended: v.boolean(),
    manageCollections: v.boolean(),
    manageReadingLists: v.boolean(),
    includeInSearch: v.boolean(),
    allowScrobbling: v.boolean(),
    folders: v.nullable(v.array(v.string())),
    collapseSeriesRelationships: v.boolean(),
    libraryFileTypes: v.nullable(v.array(FileTypeGroupSchema)),
    excludePatterns: v.nullable(v.array(v.string())),
    allowMetadataMatching: v.boolean(),
    enableMetadata: v.boolean(),
    removePrefixForSortName: v.boolean(),
    inheritWebLinksFromFirstChapter: v.boolean(),
    defaultLanguage: v.nullable(v.string()),
    metadataProvider: MetadataProviderSchema,
    hasCoverImage: v.boolean(),
  }),
)

export type LibraryDto = v.InferOutput<typeof LibraryDtoSchema>

export const LibraryDtoStatCountSchema = v.partial(
  v.strictObject({
    value: LibraryDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type LibraryDtoStatCount = v.InferOutput<typeof LibraryDtoStatCountSchema>

export const LicenseInfoDtoSchema = v.partial(
  v.strictObject({
    state: KavitaPlusSubscriptionStateSchema,
    isActive: v.boolean(),
    isCancelled: v.boolean(),
    expirationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nextChargeDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subscribedSince: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    productName: v.nullable(v.string()),
    priceAmount: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    priceCurrency: v.nullable(v.string()),
    billingInterval: KavitaPlusBillingIntervalSchema,
    hasActiveDiscount: v.boolean(),
    isValidVersion: v.boolean(),
    registeredEmail: v.nullable(v.string()),
    totalMonthsSubbed: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    hasLicense: v.boolean(),
    installId: v.nullable(v.string()),
    pastDue: v.boolean(),
    discordId: v.nullable(v.string()),
    discordUsername: v.nullable(v.string()),
    hasDiscordSet: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type LicenseInfoDto = v.InferOutput<typeof LicenseInfoDtoSchema>

export const LoginDtoSchema = v.partial(
  v.strictObject({
    username: v.nullable(v.string()),
    password: v.nullable(v.string()),
    apiKey: v.nullable(v.string()),
  }),
)

export type LoginDto = v.InferOutput<typeof LoginDtoSchema>

export const MalStackDtoSchema = v.strictObject({
  title: v.nullable(v.string()),
  stackId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  url: v.nullable(v.string()),
  author: v.nullable(v.string()),
  seriesCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  restackCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  existingId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type MalStackDto = v.InferOutput<typeof MalStackDtoSchema>

export const MatchStateOptionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
  ),
)

export type MatchStateOption = v.InferOutput<typeof MatchStateOptionSchema>

export const ManageMatchFilterDtoSchema = v.partial(
  v.strictObject({
    matchStateOption: MatchStateOptionSchema,
    libraryType: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    searchTerm: v.nullable(v.string()),
  }),
)

export type ManageMatchFilterDto = v.InferOutput<typeof ManageMatchFilterDtoSchema>

export const ManageMatchSeriesDtoSchema = v.partial(
  v.strictObject({
    series: SeriesDtoSchema,
    isMatched: v.boolean(),
    validUntilUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ManageMatchSeriesDto = v.InferOutput<typeof ManageMatchSeriesDtoSchema>

export const MangaFormatStatCountSchema = v.partial(
  v.strictObject({
    value: MangaFormatSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type MangaFormatStatCount = v.InferOutput<typeof MangaFormatStatCountSchema>

export const MarkChapterReadDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkChapterReadDto = v.InferOutput<typeof MarkChapterReadDtoSchema>

export const MarkMultipleSeriesAsReadDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkMultipleSeriesAsReadDto = v.InferOutput<typeof MarkMultipleSeriesAsReadDtoSchema>

export const MarkReadDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkReadDto = v.InferOutput<typeof MarkReadDtoSchema>

export const MarkVolumeReadDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkVolumeReadDto = v.InferOutput<typeof MarkVolumeReadDtoSchema>

export const MarkVolumesReadDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkVolumesReadDto = v.InferOutput<typeof MarkVolumesReadDtoSchema>

export const MatchSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    query: v.nullable(v.string()),
    isStandAlone: v.boolean(),
    provider: MetadataProviderSchema,
  }),
)

export type MatchSeriesDto = v.InferOutput<typeof MatchSeriesDtoSchema>

export const MatchSeriesInfoDtoSchema = v.partial(
  v.strictObject({
    hasMatch: v.boolean(),
    isLegacy: v.boolean(),
    plusMediaFormat: PlusMediaFormatSchema,
    libraryType: LibraryTypeSchema,
    metadataProvider: MetadataProviderSchema,
    seriesFormat: MangaFormatSchema,
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangaBakaEditionId: v.nullable(v.string()),
    isStandalone: v.boolean(),
  }),
)

export type MatchSeriesInfoDto = v.InferOutput<typeof MatchSeriesInfoDtoSchema>

export const MatchSeriesResultDtoSchema = v.partial(
  v.strictObject({
    provider: MetadataProviderSchema,
    matches: v.nullable(v.array(ExternalSeriesMatchDtoSchema)),
  }),
)

export type MatchSeriesResultDto = v.InferOutput<typeof MatchSeriesResultDtoSchema>

export const MatchedExternalSeriesCountDtoSchema = v.partial(
  v.strictObject({
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    dontMatchCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    notMatchedCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    erroredCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MatchedExternalSeriesCountDto = v.InferOutput<
  typeof MatchedExternalSeriesCountDtoSchema
>

export const MediaErrorProducerSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
  ),
)

export type MediaErrorProducer = v.InferOutput<typeof MediaErrorProducerSchema>

export const MediaErrorDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  extension: v.nullable(v.string()),
  filePath: v.nullable(v.string()),
  details: v.optional(v.nullable(v.string())),
  producer: v.optional(MediaErrorProducerSchema),
  reason: v.optional(MediaErrorReasonSchema),
  seriesId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  seriesName: v.optional(v.nullable(v.string())),
  libraryId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  libraryName: v.optional(v.nullable(v.string())),
  isDismissed: v.optional(v.boolean()),
  lastSeenUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type MediaErrorDto = v.InferOutput<typeof MediaErrorDtoSchema>

export const MemberDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    email: v.nullable(v.string()),
    isPending: v.boolean(),
    ageRestriction: AgeRestrictionDtoSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastActive: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastActiveUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    libraries: v.nullable(v.array(LibraryDtoSchema)),
    roles: v.nullable(v.array(v.string())),
    identityProvider: IdentityProviderSchema,
  }),
)

export type MemberDto = v.InferOutput<typeof MemberDtoSchema>

export const MemberInfoDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type MemberInfoDto = v.InferOutput<typeof MemberInfoDtoSchema>

export const MostReadAuthorsDtoSchema = v.partial(
  v.strictObject({
    authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorName: v.nullable(v.string()),
    totalChaptersRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    chapters: v.nullable(v.array(AuthorChapterDtoSchema)),
  }),
)

export type MostReadAuthorsDto = v.InferOutput<typeof MostReadAuthorsDtoSchema>

export const NextExpectedChapterDtoSchema = v.partial(
  v.strictObject({
    chapterNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    volumeNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    expectedDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    title: v.nullable(v.string()),
  }),
)

export type NextExpectedChapterDto = v.InferOutput<typeof NextExpectedChapterDtoSchema>

export const OAuthUpstreamSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
  ),
)

export type OAuthUpstream = v.InferOutput<typeof OAuthUpstreamSchema>

export const OidcConfigDtoSchema = v.partial(
  v.strictObject({
    autoLogin: v.boolean(),
    disablePasswordAuthentication: v.boolean(),
    providerName: v.nullable(v.string()),
    authority: v.nullable(v.string()),
    clientId: v.nullable(v.string()),
    secret: v.nullable(v.string()),
    provisionAccounts: v.boolean(),
    requireVerifiedEmail: v.boolean(),
    syncUserSettings: v.boolean(),
    rolesPrefix: v.nullable(v.string()),
    rolesClaim: v.nullable(v.string()),
    customScopes: v.nullable(v.array(v.string())),
    defaultRoles: v.nullable(v.array(v.string())),
    defaultLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    defaultAgeRestriction: AgeRatingSchema,
    defaultIncludeUnknowns: v.boolean(),
    enabled: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type OidcConfigDto = v.InferOutput<typeof OidcConfigDtoSchema>

export const OidcPublicConfigDtoSchema = v.partial(
  v.strictObject({
    autoLogin: v.boolean(),
    disablePasswordAuthentication: v.boolean(),
    providerName: v.nullable(v.string()),
    enabled: v.boolean(),
  }),
)

export type OidcPublicConfigDto = v.InferOutput<typeof OidcPublicConfigDtoSchema>

export const PageLayoutModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Cards\n- `1` — List'),
)

export type PageLayoutMode = v.InferOutput<typeof PageLayoutModeSchema>

export const PageSplitOptionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
  ),
)

export type PageSplitOption = v.InferOutput<typeof PageSplitOptionSchema>

export const ParseBulkRequestDtoSchema = v.partial(
  v.strictObject({ names: v.nullable(v.array(v.string())), libraryType: LibraryTypeSchema }),
)

export type ParseBulkRequestDto = v.InferOutput<typeof ParseBulkRequestDtoSchema>

export const ParseResultDtoSchema = v.partial(
  v.strictObject({
    seriesName: v.nullable(v.string()),
    seriesYear: v.nullable(v.string()),
    minChapterNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxChapterNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    minVolumeNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxVolumeNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type ParseResultDto = v.InferOutput<typeof ParseResultDtoSchema>

export const ParseBulkResponseDtoSchema = v.partial(
  v.strictObject({
    results: v.nullable(v.record(v.string(), ParseResultDtoSchema)),
    errors: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    errorCounts: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ParseBulkResponseDto = v.InferOutput<typeof ParseBulkResponseDtoSchema>

export const PdfRenderResolutionSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra'),
)

export type PdfRenderResolution = v.InferOutput<typeof PdfRenderResolutionSchema>

export const PdfScrollModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(3)]),
  v.description('Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page'),
)

export type PdfScrollMode = v.InferOutput<typeof PdfScrollModeSchema>

export const PdfSpreadModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even'),
)

export type PdfSpreadMode = v.InferOutput<typeof PdfSpreadModeSchema>

export const PdfThemeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Dark\n- `1` — Light'),
)

export type PdfTheme = v.InferOutput<typeof PdfThemeSchema>

export const PersonAliasCheckDtoSchema = v.strictObject({
  personId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  alias: v.pipe(v.string(), v.minCodePoints(1)),
})

export type PersonAliasCheckDto = v.InferOutput<typeof PersonAliasCheckDtoSchema>

export const PersonDtoStatCountSchema = v.partial(
  v.strictObject({
    value: PersonDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PersonDtoStatCount = v.InferOutput<typeof PersonDtoStatCountSchema>

export const PersonFilterFieldSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
  ),
)

export type PersonFilterField = v.InferOutput<typeof PersonFilterFieldSchema>

export const PersonFilterStatementDtoSchema = v.partial(
  v.strictObject({
    comparison: FilterComparisonSchema,
    field: PersonFilterFieldSchema,
    value: v.nullable(v.string()),
  }),
)

export type PersonFilterStatementDto = v.InferOutput<typeof PersonFilterStatementDtoSchema>

export const PersonSortFieldSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount'),
)

export type PersonSortField = v.InferOutput<typeof PersonSortFieldSchema>

export const PersonSortOptionDtoSchema = v.partial(
  v.strictObject({ sortField: PersonSortFieldSchema, isAscending: v.boolean() }),
)

export type PersonSortOptionDto = v.InferOutput<typeof PersonSortOptionDtoSchema>

export const PersonFilterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    statements: v.nullable(v.array(PersonFilterStatementDtoSchema)),
    combination: FilterCombinationSchema,
    sortOptions: PersonSortOptionDtoSchema,
    entityType: FilterEntityTypeSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PersonFilterDto = v.InferOutput<typeof PersonFilterDtoSchema>

export const PersonMergeDtoSchema = v.strictObject({
  destId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  srcId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type PersonMergeDto = v.InferOutput<typeof PersonMergeDtoSchema>

export const PersonalToCDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  title: v.nullable(v.string()),
  bookScrollId: v.optional(v.nullable(v.string())),
  selectedText: v.optional(v.nullable(v.string())),
  chapterTitle: v.optional(v.nullable(v.string())),
})

export type PersonalToCDto = v.InferOutput<typeof PersonalToCDtoSchema>

export const ProfileStatBarDtoSchema = v.partial(
  v.strictObject({
    booksRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    comicsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    reviews: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ratings: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProfileStatBarDto = v.InferOutput<typeof ProfileStatBarDtoSchema>

export const ProgressDtoSchema = v.strictObject({
  volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  pageNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  bookScrollId: v.optional(v.nullable(v.string())),
  koboSpan: v.optional(v.nullable(v.string())),
  lastModifiedUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ProgressDto = v.InferOutput<typeof ProgressDtoSchema>

export const PromoteCollectionsDtoSchema = v.partial(
  v.strictObject({
    collectionIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    promoted: v.boolean(),
  }),
)

export type PromoteCollectionsDto = v.InferOutput<typeof PromoteCollectionsDtoSchema>

export const PromoteReadingListsDtoSchema = v.partial(
  v.strictObject({
    readingListIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    promoted: v.boolean(),
  }),
)

export type PromoteReadingListsDto = v.InferOutput<typeof PromoteReadingListsDtoSchema>

export const PublicationStatusStatCountSchema = v.partial(
  v.strictObject({
    value: PublicationStatusSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PublicationStatusStatCount = v.InferOutput<typeof PublicationStatusStatCountSchema>

export const QueryContextSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(4)]),
  v.description('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard'),
)

export type QueryContext = v.InferOutput<typeof QueryContextSchema>

export const ReadStatusTransitionRuleSchema = v.partial(
  v.strictObject({
    enabled: v.boolean(),
    days: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    transitionStatus: ScrobbleReadStatusSchema,
    excludedPublicationStatus: v.nullable(v.array(PublicationStatusSchema)),
  }),
)

export type ReadStatusTransitionRule = v.InferOutput<typeof ReadStatusTransitionRuleSchema>

export const ReadTimeByHourDtoSchema = v.partial(
  v.strictObject({
    dataSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    stats: v.nullable(v.array(Int32StatCountSchema)),
  }),
)

export type ReadTimeByHourDto = v.InferOutput<typeof ReadTimeByHourDtoSchema>

export const ReaderModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description(
    'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
  ),
)

export type ReaderMode = v.InferOutput<typeof ReaderModeSchema>

export const ReadingActivityDataDtoSchema = v.partial(
  v.strictObject({
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTimeUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalWords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryName: v.nullable(v.string()),
    seriesName: v.nullable(v.string()),
    chapterTitle: v.nullable(v.string()),
    clientInfo: ClientInfoDtoSchema,
  }),
)

export type ReadingActivityDataDto = v.InferOutput<typeof ReadingActivityDataDtoSchema>

export const ReadingActivityGraphEntryDtoSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    totalTimeReadingSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalWords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalChaptersFullyRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type ReadingActivityGraphEntryDto = v.InferOutput<typeof ReadingActivityGraphEntryDtoSchema>

export const ReadingDirectionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — LeftToRight\n- `1` — RightToLeft'),
)

export type ReadingDirection = v.InferOutput<typeof ReadingDirectionSchema>

export const ReadingHistoryChapterItemDtoSchema = v.partial(
  v.strictObject({
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
    startTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    durationSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    startPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    completed: v.boolean(),
  }),
)

export type ReadingHistoryChapterItemDto = v.InferOutput<typeof ReadingHistoryChapterItemDtoSchema>

export const ReadingHistoryItemDtoSchema = v.partial(
  v.strictObject({
    sessionDataIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    sessionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isGeneratedSession: v.boolean(),
    startTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    localDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    seriesFormat: MangaFormatSchema,
    chapters: v.nullable(v.array(ReadingHistoryChapterItemDtoSchema)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryName: v.nullable(v.string()),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    durationSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReadingHistoryItemDto = v.InferOutput<typeof ReadingHistoryItemDtoSchema>

export const ReadingListTagDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
  normalizedTitle: v.nullable(v.string()),
})

export type ReadingListTagDto = v.InferOutput<typeof ReadingListTagDtoSchema>

export const ReadingListDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.optional(v.nullable(v.string())),
  summary: v.optional(v.nullable(v.string())),
  promoted: v.optional(v.boolean()),
  coverImageLocked: v.optional(v.boolean()),
  itemCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  startingYear: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  startingMonth: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  endingYear: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  endingMonth: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  ageRating: AgeRatingSchema,
  ownerUserName: v.optional(v.nullable(v.string())),
  sourcePath: v.optional(v.nullable(v.string())),
  downloadUrl: v.optional(v.nullable(v.string())),
  shaHash: v.optional(v.nullable(v.string())),
  provider: v.optional(ReadingListProviderSchema),
  lastSyncCheckUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  lastSyncedUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  totalItemsAtImport: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  tags: v.optional(v.nullable(v.array(ReadingListTagDtoSchema))),
  canSync: v.optional(v.boolean()),
  hasCoverImage: v.optional(v.boolean()),
})

export type ReadingListDto = v.InferOutput<typeof ReadingListDtoSchema>

export const ReadingListFilterFieldSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
  ]),
  v.description(
    'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
  ),
)

export type ReadingListFilterField = v.InferOutput<typeof ReadingListFilterFieldSchema>

export const ReadingListFilterStatementDtoSchema = v.partial(
  v.strictObject({
    comparison: FilterComparisonSchema,
    field: ReadingListFilterFieldSchema,
    value: v.nullable(v.string()),
  }),
)

export type ReadingListFilterStatementDto = v.InferOutput<
  typeof ReadingListFilterStatementDtoSchema
>

export const ReadingListSortFieldSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
  ),
)

export type ReadingListSortField = v.InferOutput<typeof ReadingListSortFieldSchema>

export const ReadingListSortOptionDtoSchema = v.partial(
  v.strictObject({ sortField: ReadingListSortFieldSchema, isAscending: v.boolean() }),
)

export type ReadingListSortOptionDto = v.InferOutput<typeof ReadingListSortOptionDtoSchema>

export const ReadingListFilterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    statements: v.nullable(v.array(ReadingListFilterStatementDtoSchema)),
    combination: FilterCombinationSchema,
    sortOptions: ReadingListSortOptionDtoSchema,
    entityType: FilterEntityTypeSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReadingListFilterDto = v.InferOutput<typeof ReadingListFilterDtoSchema>

export const ReadingListInfoDtoSchema = v.partial(
  v.strictObject({
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isAllEpub: v.boolean(),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type ReadingListInfoDto = v.InferOutput<typeof ReadingListInfoDtoSchema>

export const ReadingListItemChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    range: v.nullable(v.string()),
    titleName: v.nullable(v.string()),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    summary: v.nullable(v.string()),
    writerName: v.nullable(v.string()),
    writerId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    pencillerName: v.nullable(v.string()),
    pencillerId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ReadingListItemChapterDto = v.InferOutput<typeof ReadingListItemChapterDtoSchema>

export const ReadingListItemVolumeDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReadingListItemVolumeDto = v.InferOutput<typeof ReadingListItemVolumeDtoSchema>

export const ReadingListItemDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    seriesSortName: v.nullable(v.string()),
    seriesFormat: MangaFormatSchema,
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    chapterNumber: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    volumeNumber: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    chapterTitleName: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    libraryType: LibraryTypeSchema,
    libraryName: v.nullable(v.string()),
    releaseDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ deprecated: true }),
    ),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastReadingProgressUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fileSize: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ deprecated: true }),
    ),
    summary: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    isSpecial: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    chapter: ReadingListItemChapterDtoSchema,
    volume: ReadingListItemVolumeDtoSchema,
  }),
)

export type ReadingListItemDto = v.InferOutput<typeof ReadingListItemDtoSchema>

export const ReadingPaceDtoSchema = v.partial(
  v.strictObject({
    hoursRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    booksRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    comicsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    daysInRange: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReadingPaceDto = v.InferOutput<typeof ReadingPaceDtoSchema>

export const ReadingProfileKindSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit'),
)

export type ReadingProfileKind = v.InferOutput<typeof ReadingProfileKindSchema>

export const ReadingSessionDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTimeUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isActive: v.boolean(),
    activityData: v.nullable(v.array(ReadingActivityDataDtoSchema)),
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
  }),
)

export type ReadingSessionDto = v.InferOutput<typeof ReadingSessionDtoSchema>

export const RecommendedSeriesDtoSchema = v.strictObject({
  series: SeriesDtoSchema,
  source: v.optional(RecommendationSourceSchema),
})

export type RecommendedSeriesDto = v.InferOutput<typeof RecommendedSeriesDtoSchema>

export const RecommendationDtoSchema = v.partial(
  v.strictObject({
    ownedSeries: v.nullable(v.array(RecommendedSeriesDtoSchema)),
    externalSeries: v.nullable(v.array(ExternalSeriesDtoSchema)),
  }),
)

export type RecommendationDto = v.InferOutput<typeof RecommendationDtoSchema>

export const RefreshSeriesDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    forceUpdate: v.boolean(),
    forceColorscape: v.boolean(),
  }),
)

export type RefreshSeriesDto = v.InferOutput<typeof RefreshSeriesDtoSchema>

export const RegisterDtoSchema = v.strictObject({
  username: v.pipe(v.string(), v.minCodePoints(1)),
  email: v.optional(v.nullable(v.string())),
  password: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(256)),
})

export type RegisterDto = v.InferOutput<typeof RegisterDtoSchema>

export const RelatedSeriesDtoSchema = v.partial(
  v.strictObject({
    sourceSeriesId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sequels: v.nullable(v.array(SeriesDtoSchema)),
    prequels: v.nullable(v.array(SeriesDtoSchema)),
    spinOffs: v.nullable(v.array(SeriesDtoSchema)),
    adaptations: v.nullable(v.array(SeriesDtoSchema)),
    sideStories: v.nullable(v.array(SeriesDtoSchema)),
    characters: v.nullable(v.array(SeriesDtoSchema)),
    contains: v.nullable(v.array(SeriesDtoSchema)),
    others: v.nullable(v.array(SeriesDtoSchema)),
    alternativeSettings: v.nullable(v.array(SeriesDtoSchema)),
    alternativeVersions: v.nullable(v.array(SeriesDtoSchema)),
    doujinshis: v.nullable(v.array(SeriesDtoSchema)),
    parent: v.nullable(v.array(SeriesDtoSchema)),
    editions: v.nullable(v.array(SeriesDtoSchema)),
    annuals: v.nullable(v.array(SeriesDtoSchema)),
    cameos: v.nullable(v.array(SeriesDtoSchema)),
  }),
)

export type RelatedSeriesDto = v.InferOutput<typeof RelatedSeriesDtoSchema>

export const RemapRuleDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    normalizedCblSeriesName: v.nullable(v.string()),
    cblSeriesName: v.nullable(v.string()),
    cblVolume: v.nullable(v.string()),
    cblNumber: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    volumeNumber: v.nullable(v.string()),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    kind: CblRemapRuleKindSchema,
    chapterRange: v.nullable(v.string()),
    chapterTitleName: v.nullable(v.string()),
    chapterIsSpecial: v.boolean(),
    libraryType: LibraryTypeSchema,
    seriesNameAtMapping: v.nullable(v.string()),
    appUserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isGlobal: v.boolean(),
    createdByUserName: v.nullable(v.string()),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type RemapRuleDto = v.InferOutput<typeof RemapRuleDtoSchema>

export const RemoveBookmarkForSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type RemoveBookmarkForSeriesDto = v.InferOutput<typeof RemoveBookmarkForSeriesDtoSchema>

export const RenewKavitaPlusLicenseDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.email(), v.minCodePoints(1)),
  billingInterval: KavitaPlusBillingIntervalSchema,
})

export type RenewKavitaPlusLicenseDto = v.InferOutput<typeof RenewKavitaPlusLicenseDtoSchema>

export const RereadChapterDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
    format: MangaFormatSchema,
  }),
)

export type RereadChapterDto = v.InferOutput<typeof RereadChapterDtoSchema>

export const RereadDtoSchema = v.strictObject({
  shouldPrompt: v.boolean(),
  timePrompt: v.optional(v.boolean()),
  fullReread: v.optional(v.boolean()),
  daysSinceLastRead: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  chapterOnContinue: v.optional(RereadChapterDtoSchema),
  chapterOnReread: v.optional(RereadChapterDtoSchema),
})

export type RereadDto = v.InferOutput<typeof RereadDtoSchema>

export const ResetPasswordDtoSchema = v.strictObject({
  userName: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(256)),
  oldPassword: v.optional(v.nullable(v.string())),
})

export type ResetPasswordDto = v.InferOutput<typeof ResetPasswordDtoSchema>

export const ReviewScrobbleTargetSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public'),
)

export type ReviewScrobbleTarget = v.InferOutput<typeof ReviewScrobbleTargetSchema>

export const RotateAuthKeyRequestDtoSchema = v.strictObject({
  keyLength: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(8),
    v.maxValue(32),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  expiresUtc: v.optional(v.nullable(v.string())),
})

export type RotateAuthKeyRequestDto = v.InferOutput<typeof RotateAuthKeyRequestDtoSchema>

export const RunMetadataMappingsRequestDtoSchema = v.partial(
  v.strictObject({
    allLibraries: v.boolean(),
    includedLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    excludedLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type RunMetadataMappingsRequestDto = v.InferOutput<
  typeof RunMetadataMappingsRequestDtoSchema
>

export const ScalingOptionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
  ),
)

export type ScalingOption = v.InferOutput<typeof ScalingOptionSchema>

export const ScanFolderDtoSchema = v.partial(
  v.strictObject({
    apiKey: v.nullable(v.string()),
    folderPath: v.nullable(v.string()),
    abortOnNoSeriesMatch: v.boolean(),
  }),
)

export type ScanFolderDto = v.InferOutput<typeof ScanFolderDtoSchema>

export const ScrobbleErrorDtoSchema = v.partial(
  v.strictObject({
    comment: v.nullable(v.string()),
    details: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ScrobbleErrorDto = v.InferOutput<typeof ScrobbleErrorDtoSchema>

export const ScrobbleEventDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    seriesName: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isProcessed: v.boolean(),
    volumeNumber: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    chapterNumber: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    rating: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    readStatus: ScrobbleReadStatusSchema,
    scrobbleEventType: ScrobbleEventTypeSchema,
    scrobbleProvider: ScrobbleProviderSchema,
    isErrored: v.boolean(),
    errorDetails: v.nullable(v.string()),
  }),
)

export type ScrobbleEventDto = v.InferOutput<typeof ScrobbleEventDtoSchema>

export const ScrobbleEventSortFieldSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
  ]),
  v.description(
    'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
  ),
)

export type ScrobbleEventSortField = v.InferOutput<typeof ScrobbleEventSortFieldSchema>

export const ScrobbleEventFilterSchema = v.partial(
  v.strictObject({
    field: ScrobbleEventSortFieldSchema,
    isDescending: v.boolean(),
    query: v.nullable(v.string()),
    includeReviews: v.boolean(),
  }),
)

export type ScrobbleEventFilter = v.InferOutput<typeof ScrobbleEventFilterSchema>

export const ScrobbleHoldDtoSchema = v.partial(
  v.strictObject({
    seriesName: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ScrobbleHoldDto = v.InferOutput<typeof ScrobbleHoldDtoSchema>

export const ScrobbleProviderSettingsDtoSchema = v.partial(
  v.strictObject({
    progressScrobbling: v.boolean(),
    wantToReadSync: v.boolean(),
    ratingScrobbling: v.boolean(),
    reviewsScrobbling: v.boolean(),
    reviewScrobbleTarget: ReviewScrobbleTargetSchema,
    allLibraries: v.boolean(),
    libraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    highestAgeRating: AgeRatingSchema,
    inactiveSeriesRule: ReadStatusTransitionRuleSchema,
    droppedSeriesRule: ReadStatusTransitionRuleSchema,
  }),
)

export type ScrobbleProviderSettingsDto = v.InferOutput<typeof ScrobbleProviderSettingsDtoSchema>

export const ScrobbleProviderDtoSchema = v.partial(
  v.strictObject({
    provider: ScrobbleProviderSchema,
    userName: v.nullable(v.string()),
    authenticationToken: v.nullable(v.string()),
    refreshToken: v.nullable(v.string()),
    validUntilUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastSyncedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hasRunScrobbleEventGeneration: v.boolean(),
    scrobbleEventGenerationRan: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    settings: ScrobbleProviderSettingsDtoSchema,
  }),
)

export type ScrobbleProviderDto = v.InferOutput<typeof ScrobbleProviderDtoSchema>

export const SearchResultDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    originalName: v.nullable(v.string()),
    sortName: v.nullable(v.string()),
    localizedName: v.nullable(v.string()),
    format: MangaFormatSchema,
    libraryName: v.nullable(v.string()),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SearchResultDto = v.InferOutput<typeof SearchResultDtoSchema>

export const SearchResultGroupDtoSchema = v.partial(
  v.strictObject({
    libraries: v.nullable(v.array(LibraryDtoSchema)),
    series: v.nullable(v.array(SearchResultDtoSchema)),
    collections: v.nullable(v.array(AppUserCollectionDtoSchema)),
    readingLists: v.nullable(v.array(ReadingListDtoSchema)),
    persons: v.nullable(v.array(PersonDtoSchema)),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    files: v.nullable(v.array(MangaFileDtoSchema)),
    chapters: v.nullable(v.array(ChapterDtoSchema)),
    bookmarks: v.nullable(v.array(BookmarkSearchResultDtoSchema)),
    annotations: v.nullable(v.array(AnnotationDtoSchema)),
  }),
)

export type SearchResultGroupDto = v.InferOutput<typeof SearchResultGroupDtoSchema>

export const SendSeriesToEmailDeviceDtoSchema = v.partial(
  v.strictObject({
    deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SendSeriesToEmailDeviceDto = v.InferOutput<typeof SendSeriesToEmailDeviceDtoSchema>

export const SendToEmailDeviceDtoSchema = v.partial(
  v.strictObject({
    deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type SendToEmailDeviceDto = v.InferOutput<typeof SendToEmailDeviceDtoSchema>

export const SeriesByIdsDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type SeriesByIdsDto = v.InferOutput<typeof SeriesByIdsDtoSchema>

export const VolumeDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    name: v.nullable(v.string()),
    number: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapters: v.nullable(v.array(ChapterDtoSchema)),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    coverImageLocked: v.boolean(),
    hasCoverImage: v.boolean(),
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type VolumeDto = v.InferOutput<typeof VolumeDtoSchema>

export const SeriesDetailDtoSchema = v.partial(
  v.strictObject({
    specials: v.nullable(v.array(ChapterDtoSchema)),
    chapters: v.nullable(v.array(ChapterDtoSchema)),
    volumes: v.nullable(v.array(VolumeDtoSchema)),
    storylineChapters: v.nullable(v.array(ChapterDtoSchema)),
    libraryType: LibraryTypeSchema,
    unreadCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesDetailDto = v.InferOutput<typeof SeriesDetailDtoSchema>

export const SeriesDetailPlusDtoSchema = v.partial(
  v.strictObject({
    recommendations: RecommendationDtoSchema,
    reviews: v.nullable(v.array(UserReviewDtoSchema)),
    ratings: v.nullable(v.array(RatingDtoSchema)),
    series: ExternalSeriesDetailDtoSchema,
  }),
)

export type SeriesDetailPlusDto = v.InferOutput<typeof SeriesDetailPlusDtoSchema>

export const SeriesDtoStatCountSchema = v.partial(
  v.strictObject({
    value: SeriesDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SeriesDtoStatCount = v.InferOutput<typeof SeriesDtoStatCountSchema>

export const SeriesFilterFieldSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
    v.literal(16),
    v.literal(17),
    v.literal(18),
    v.literal(19),
    v.literal(20),
    v.literal(21),
    v.literal(22),
    v.literal(23),
    v.literal(24),
    v.literal(25),
    v.literal(26),
    v.literal(27),
    v.literal(28),
    v.literal(29),
    v.literal(30),
    v.literal(31),
    v.literal(32),
    v.literal(33),
    v.literal(34),
  ]),
  v.description(
    'Members:\n- `0` — Summary\n- `1` — SeriesName\n- `2` — PublicationStatus\n- `3` — Languages\n- `4` — AgeRating\n- `5` — UserRating\n- `6` — Tags\n- `7` — CollectionTags\n- `8` — Translators\n- `9` — Characters\n- `10` — Publisher\n- `11` — Editor\n- `12` — CoverArtist\n- `13` — Letterer\n- `14` — Colorist\n- `15` — Inker\n- `16` — Penciller\n- `17` — Writers\n- `18` — Genres\n- `19` — Libraries\n- `20` — ReadProgress\n- `21` — Formats\n- `22` — ReleaseYear\n- `23` — ReadTime\n- `24` — Path\n- `25` — FilePath\n- `26` — WantToRead\n- `27` — ReadingDate\n- `28` — AverageRating\n- `29` — Imprint\n- `30` — Team\n- `31` — Location\n- `32` — ReadLast\n- `33` — FileSize\n- `34` — CollapseSeriesRelationships',
  ),
)

export type SeriesFilterField = v.InferOutput<typeof SeriesFilterFieldSchema>

export const SeriesFilterStatementDtoSchema = v.partial(
  v.strictObject({
    comparison: FilterComparisonSchema,
    field: SeriesFilterFieldSchema,
    value: v.nullable(v.string()),
  }),
)

export type SeriesFilterStatementDto = v.InferOutput<typeof SeriesFilterStatementDtoSchema>

export const SeriesSortFieldSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
  ]),
  v.description(
    'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
  ),
)

export type SeriesSortField = v.InferOutput<typeof SeriesSortFieldSchema>

export const SeriesSortOptionDtoSchema = v.partial(
  v.strictObject({ sortField: SeriesSortFieldSchema, isAscending: v.boolean() }),
)

export type SeriesSortOptionDto = v.InferOutput<typeof SeriesSortOptionDtoSchema>

export const SeriesFilterV2DtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    statements: v.nullable(v.array(SeriesFilterStatementDtoSchema)),
    combination: FilterCombinationSchema,
    sortOptions: SeriesSortOptionDtoSchema,
    entityType: FilterEntityTypeSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesFilterV2Dto = v.InferOutput<typeof SeriesFilterV2DtoSchema>

export const SeriesMetadataDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    summary: v.nullable(v.string()),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    ageRating: AgeRatingSchema,
    releaseYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    language: v.nullable(v.string()),
    maxCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    publicationStatus: PublicationStatusSchema,
    webLinks: v.nullable(v.string()),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    ageRatingLocked: v.boolean(),
    publicationStatusLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    releaseYearLocked: v.boolean(),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesMetadataDto = v.InferOutput<typeof SeriesMetadataDtoSchema>

export const ServerInfoSlimDtoSchema = v.strictObject({
  installId: v.nullable(v.string()),
  isDocker: v.optional(v.boolean()),
  kavitaVersion: v.nullable(v.string()),
  firstInstallDate: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  firstInstallVersion: v.optional(v.nullable(v.string())),
})

export type ServerInfoSlimDto = v.InferOutput<typeof ServerInfoSlimDtoSchema>

export const SmtpConfigDtoSchema = v.partial(
  v.strictObject({
    senderAddress: v.nullable(v.string()),
    senderDisplayName: v.nullable(v.string()),
    userName: v.nullable(v.string()),
    password: v.nullable(v.string()),
    host: v.nullable(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableSsl: v.boolean(),
    sizeLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    customizedTemplates: v.boolean(),
  }),
)

export type SmtpConfigDto = v.InferOutput<typeof SmtpConfigDtoSchema>

export const ServerSettingDtoSchema = v.partial(
  v.strictObject({
    cacheDirectory: v.nullable(v.string()),
    taskScan: v.nullable(v.string()),
    taskBackup: v.nullable(v.string()),
    taskCleanup: v.nullable(v.string()),
    taskCblSync: v.nullable(v.string()),
    taskCompositeCovers: v.nullable(v.string()),
    loggingLevel: v.nullable(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ipAddresses: v.nullable(v.string()),
    allowStatCollection: v.boolean(),
    enableOpds: v.boolean(),
    baseUrl: v.nullable(v.string()),
    bookmarksDirectory: v.nullable(v.string()),
    installVersion: v.nullable(v.string()),
    installId: v.nullable(v.string()),
    encodeMediaAs: EncodeFormatSchema,
    totalBackups: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableFolderWatching: v.boolean(),
    totalLogs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hostName: v.nullable(v.string()),
    cacheSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    onDeckProgressDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    onDeckUpdateDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    coverImageSize: CoverImageSizeSchema,
    pdfRenderResolution: PdfRenderResolutionSchema,
    smtpConfig: SmtpConfigDtoSchema,
    oidcConfig: OidcConfigDtoSchema,
    enableKobo: v.boolean(),
    enableKepubify: v.boolean(),
    firstInstallDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    firstInstallVersion: v.nullable(v.string()),
    statsApiHits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ServerSettingDto = v.InferOutput<typeof ServerSettingDtoSchema>

export const ServerStatisticsDtoSchema = v.partial(
  v.strictObject({
    chapterCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    volumeCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    seriesCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalFiles: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalGenres: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalTags: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPeople: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalReadingTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ServerStatisticsDto = v.InferOutput<typeof ServerStatisticsDtoSchema>

export const SideNavStreamTypeSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
  ]),
  v.description(
    'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
  ),
)

export type SideNavStreamType = v.InferOutput<typeof SideNavStreamTypeSchema>

export const SideNavStreamDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  isProvided: v.optional(v.boolean()),
  order: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  smartFilterEncoded: v.optional(v.nullable(v.string())),
  smartFilterId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  externalSourceId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  externalSource: v.optional(ExternalSourceDtoSchema),
  streamType: v.optional(SideNavStreamTypeSchema),
  visible: v.optional(v.boolean()),
  libraryId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  library: v.optional(LibraryDtoSchema),
  entityType: v.optional(FilterEntityTypeSchema),
})

export type SideNavStreamDto = v.InferOutput<typeof SideNavStreamDtoSchema>

export const ThemeProviderSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('Members:\n- `1` — System\n- `2` — Custom'),
)

export type ThemeProvider = v.InferOutput<typeof ThemeProviderSchema>

export const SiteThemeDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  normalizedName: v.nullable(v.string()),
  fileName: v.nullable(v.string()),
  isDefault: v.optional(v.boolean()),
  provider: v.optional(ThemeProviderSchema),
  previewUrls: v.optional(v.nullable(v.array(v.string()))),
  description: v.optional(v.nullable(v.string())),
  author: v.optional(v.nullable(v.string())),
  compatibleVersion: v.optional(v.nullable(v.string())),
  selector: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
})

export type SiteThemeDto = v.InferOutput<typeof SiteThemeDtoSchema>

export const SmartFilterDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  filter: v.nullable(v.string()),
  entityType: FilterEntityTypeSchema,
})

export type SmartFilterDto = v.InferOutput<typeof SmartFilterDtoSchema>

export const StatBucketDtoSchema = v.partial(
  v.strictObject({
    rangeStart: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rangeEnd: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    percentage: v.number(),
  }),
)

export type StatBucketDto = v.InferOutput<typeof StatBucketDtoSchema>

export const SpreadStatsDtoSchema = v.partial(
  v.strictObject({
    buckets: v.nullable(v.array(StatBucketDtoSchema)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SpreadStatsDto = v.InferOutput<typeof SpreadStatsDtoSchema>

export const StandaloneChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    range: v.nullable(v.string()),
    number: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    title: v.nullable(v.string()),
    files: v.nullable(v.array(MangaFileDtoSchema)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalReads: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastReadingProgressUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastReadingProgress: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    coverImageLocked: v.boolean(),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    titleName: v.nullable(v.string()),
    summary: v.nullable(v.string()),
    ageRating: AgeRatingSchema,
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    webLinks: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    publicationStatus: PublicationStatusSchema,
    language: v.nullable(v.string()),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    ageRatingLocked: v.boolean(),
    publicationStatusLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    releaseDateLocked: v.boolean(),
    titleNameLocked: v.boolean(),
    sortOrderLocked: v.boolean(),
    hasCoverImage: v.boolean(),
    format: MangaFormatSchema,
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryType: LibraryTypeSchema,
    volumeTitle: v.nullable(v.string()),
  }),
)

export type StandaloneChapterDto = v.InferOutput<typeof StandaloneChapterDtoSchema>

export const StringStatCountSchema = v.partial(
  v.strictObject({
    value: v.nullable(v.string()),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type StringStatCount = v.InferOutput<typeof StringStatCountSchema>

export const StringBreakDownDtoSchema = v.partial(
  v.strictObject({
    data: v.nullable(v.array(StringStatCountSchema)),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalOptions: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type StringBreakDownDto = v.InferOutput<typeof StringBreakDownDtoSchema>

export const TachiyomiChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    range: v.nullable(v.string()),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    title: v.nullable(v.string()),
    files: v.nullable(v.array(MangaFileDtoSchema)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalReads: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastReadingProgressUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastReadingProgress: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    coverImageLocked: v.boolean(),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    titleName: v.nullable(v.string()),
    summary: v.nullable(v.string()),
    ageRating: AgeRatingSchema,
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    volumeTitle: v.nullable(v.string()),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    webLinks: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    publicationStatus: PublicationStatusSchema,
    language: v.nullable(v.string()),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    ageRatingLocked: v.boolean(),
    publicationStatusLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    releaseDateLocked: v.boolean(),
    titleNameLocked: v.boolean(),
    sortOrderLocked: v.boolean(),
    hasCoverImage: v.boolean(),
    format: MangaFormatSchema,
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    number: v.nullable(v.string()),
  }),
)

export type TachiyomiChapterDto = v.InferOutput<typeof TachiyomiChapterDtoSchema>

export const TagDtoStatCountSchema = v.partial(
  v.strictObject({
    value: TagDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type TagDtoStatCount = v.InferOutput<typeof TagDtoStatCountSchema>

export const TokenRequestDtoSchema = v.partial(
  v.strictObject({ token: v.nullable(v.string()), refreshToken: v.nullable(v.string()) }),
)

export type TokenRequestDto = v.InferOutput<typeof TokenRequestDtoSchema>

export const TokenValidityInfoDtoSchema = v.partial(
  v.strictObject({
    provider: ScrobbleProviderSchema,
    validUntilUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TokenValidityInfoDto = v.InferOutput<typeof TokenValidityInfoDtoSchema>

export const TopReadDtoSchema = v.partial(
  v.strictObject({
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    comicsTime: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    booksTime: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    mangaTime: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type TopReadDto = v.InferOutput<typeof TopReadDtoSchema>

export const UndoKoboRemoveBookDtoSchema = v.partial(
  v.strictObject({
    syncPointId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    undoBookIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UndoKoboRemoveBookDto = v.InferOutput<typeof UndoKoboRemoveBookDtoSchema>

export const UpdateAgeRestrictionDtoSchema = v.strictObject({
  ageRating: AgeRatingSchema,
  includeUnknowns: v.boolean(),
})

export type UpdateAgeRestrictionDto = v.InferOutput<typeof UpdateAgeRestrictionDtoSchema>

export const UpdateChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    summary: v.nullable(v.string()),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    ageRating: AgeRatingSchema,
    language: v.nullable(v.string()),
    ageRatingLocked: v.boolean(),
    titleNameLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    isbnLocked: v.boolean(),
    releaseDateLocked: v.boolean(),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrderLocked: v.boolean(),
    webLinks: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    titleName: v.nullable(v.string()),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metronId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type UpdateChapterDto = v.InferOutput<typeof UpdateChapterDtoSchema>

export const UpdateClientDeviceNameDtoSchema = v.partial(
  v.strictObject({
    deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type UpdateClientDeviceNameDto = v.InferOutput<typeof UpdateClientDeviceNameDtoSchema>

export const UpdateDefaultThemeDtoSchema = v.partial(
  v.strictObject({
    themeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UpdateDefaultThemeDto = v.InferOutput<typeof UpdateDefaultThemeDtoSchema>

export const UpdateEmailDeviceDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  platform: EmailDevicePlatformSchema,
  emailAddress: v.pipe(v.string(), v.minCodePoints(1)),
})

export type UpdateEmailDeviceDto = v.InferOutput<typeof UpdateEmailDeviceDtoSchema>

export const UpdateEmailDtoSchema = v.partial(
  v.strictObject({ email: v.nullable(v.string()), password: v.nullable(v.string()) }),
)

export type UpdateEmailDto = v.InferOutput<typeof UpdateEmailDtoSchema>

export const UpdateKepubifyDtoSchema = v.partial(v.strictObject({ enabled: v.boolean() }))

export type UpdateKepubifyDto = v.InferOutput<typeof UpdateKepubifyDtoSchema>

export const UpdateLibraryDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  type: LibraryTypeSchema,
  folders: v.array(v.string()),
  folderWatchMode: v.optional(FolderWatchModeSchema),
  includeInDashboard: v.boolean(),
  includeInSearch: v.boolean(),
  manageCollections: v.boolean(),
  manageReadingLists: v.boolean(),
  allowScrobbling: v.boolean(),
  allowMetadataMatching: v.boolean(),
  enableMetadata: v.boolean(),
  removePrefixForSortName: v.boolean(),
  inheritWebLinksFromFirstChapter: v.boolean(),
  defaultLanguage: v.optional(v.nullable(v.string())),
  metadataProvider: v.optional(MetadataProviderSchema),
  fileGroupTypes: v.array(FileTypeGroupSchema),
  excludePatterns: v.array(v.string()),
})

export type UpdateLibraryDto = v.InferOutput<typeof UpdateLibraryDtoSchema>

export const UpdateLibraryForUserDtoSchema = v.strictObject({
  username: v.nullable(v.string()),
  selectedLibraries: v.nullable(v.array(LibraryDtoSchema)),
})

export type UpdateLibraryForUserDto = v.InferOutput<typeof UpdateLibraryForUserDtoSchema>

export const UpdateLicenseDtoSchema = v.strictObject({
  license: v.nullable(v.string()),
  email: v.nullable(v.string()),
  discordId: v.optional(v.nullable(v.string())),
})

export type UpdateLicenseDto = v.InferOutput<typeof UpdateLicenseDtoSchema>

export const UpdateNotificationDtoSchema = v.strictObject({
  currentVersion: v.nullable(v.string()),
  updateVersion: v.nullable(v.string()),
  updateBody: v.nullable(v.string()),
  updateTitle: v.nullable(v.string()),
  updateUrl: v.nullable(v.string()),
  isDocker: v.optional(v.boolean()),
  isPrerelease: v.optional(v.boolean()),
  publishDate: v.nullable(v.string()),
  isOnNightlyInRelease: v.optional(v.boolean()),
  isReleaseNewer: v.optional(v.boolean()),
  isReleaseEqual: v.optional(v.boolean()),
  added: v.optional(v.nullable(v.array(v.string()))),
  removed: v.optional(v.nullable(v.array(v.string()))),
  changed: v.optional(v.nullable(v.array(v.string()))),
  fixed: v.optional(v.nullable(v.array(v.string()))),
  theme: v.optional(v.nullable(v.array(v.string()))),
  developer: v.optional(v.nullable(v.array(v.string()))),
  api: v.optional(v.nullable(v.array(v.string()))),
  featureRequests: v.optional(v.nullable(v.array(v.string()))),
  knownIssues: v.optional(v.nullable(v.array(v.string()))),
  blogPart: v.optional(v.nullable(v.string())),
})

export type UpdateNotificationDto = v.InferOutput<typeof UpdateNotificationDtoSchema>

export const UpdatePersonDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  coverImageLocked: v.boolean(),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  aliases: v.optional(v.nullable(v.array(v.string()))),
  description: v.optional(v.nullable(v.string())),
  aniListId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  malId: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  hardcoverId: v.optional(v.nullable(v.string())),
  asin: v.optional(v.nullable(v.string())),
})

export type UpdatePersonDto = v.InferOutput<typeof UpdatePersonDtoSchema>

export const UpdateRatingDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    userRating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type UpdateRatingDto = v.InferOutput<typeof UpdateRatingDtoSchema>

export const UpdateReadingListByChapterDtoSchema = v.partial(
  v.strictObject({
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UpdateReadingListByChapterDto = v.InferOutput<
  typeof UpdateReadingListByChapterDtoSchema
>

export const UpdateReadingListByMultipleDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateReadingListByMultipleDto = v.InferOutput<
  typeof UpdateReadingListByMultipleDtoSchema
>

export const UpdateReadingListByMultipleSeriesDtoSchema = v.partial(
  v.strictObject({
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateReadingListByMultipleSeriesDto = v.InferOutput<
  typeof UpdateReadingListByMultipleSeriesDtoSchema
>

export const UpdateReadingListBySeriesDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UpdateReadingListBySeriesDto = v.InferOutput<typeof UpdateReadingListBySeriesDtoSchema>

export const UpdateReadingListByVolumeDtoSchema = v.partial(
  v.strictObject({
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UpdateReadingListByVolumeDto = v.InferOutput<typeof UpdateReadingListByVolumeDtoSchema>

export const UpdateReadingListDtoSchema = v.strictObject({
  readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  title: v.optional(v.nullable(v.string())),
  summary: v.optional(v.nullable(v.string())),
  promoted: v.optional(v.boolean()),
  coverImageLocked: v.optional(v.boolean()),
  startingMonth: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  startingYear: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  endingMonth: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  endingYear: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  tags: v.optional(v.nullable(v.array(v.string()))),
})

export type UpdateReadingListDto = v.InferOutput<typeof UpdateReadingListDtoSchema>

export const UpdateReadingListPositionSchema = v.strictObject({
  readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  readingListItemId: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  fromPosition: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  toPosition: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type UpdateReadingListPosition = v.InferOutput<typeof UpdateReadingListPositionSchema>

export const UpdateRelatedSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    adaptations: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    characters: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    contains: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    others: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    prequels: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    sequels: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    sideStories: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    spinOffs: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    alternativeSettings: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    alternativeVersions: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    doujinshis: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    editions: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    annuals: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    cameos: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateRelatedSeriesDto = v.InferOutput<typeof UpdateRelatedSeriesDtoSchema>

export const UpdateRemapRuleDtoSchema = v.partial(
  v.strictObject({
    cblSeriesName: v.nullable(v.string()),
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    volumeId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cblVolume: v.nullable(v.string()),
    cblNumber: v.nullable(v.string()),
  }),
)

export type UpdateRemapRuleDto = v.InferOutput<typeof UpdateRemapRuleDtoSchema>

export const UpdateScrobbleProviderDtoSchema = v.strictObject({
  provider: ScrobbleProviderSchema,
  userName: v.optional(v.nullable(v.string())),
  authenticationToken: v.optional(v.nullable(v.string())),
  refreshToken: v.optional(v.nullable(v.string())),
})

export type UpdateScrobbleProviderDto = v.InferOutput<typeof UpdateScrobbleProviderDtoSchema>

export const UpdateSeriesDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    localizedName: v.nullable(v.string()),
    sortName: v.nullable(v.string()),
    coverImageLocked: v.boolean(),
    nameLocked: v.boolean(),
    sortNameLocked: v.boolean(),
    localizedNameLocked: v.boolean(),
    metadataProviderOverride: MetadataProviderSchema,
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metronId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type UpdateSeriesDto = v.InferOutput<typeof UpdateSeriesDtoSchema>

export const UpdateSeriesForTagDtoSchema = v.partial(
  v.strictObject({
    tag: AppUserCollectionDtoSchema,
    seriesIdsToRemove: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateSeriesForTagDto = v.InferOutput<typeof UpdateSeriesForTagDtoSchema>

export const UpdateSeriesMetadataDtoSchema = v.partial(
  v.strictObject({ seriesMetadata: SeriesMetadataDtoSchema }),
)

export type UpdateSeriesMetadataDto = v.InferOutput<typeof UpdateSeriesMetadataDtoSchema>

export const UpdateStreamPositionDtoSchema = v.partial(
  v.strictObject({
    streamName: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fromPosition: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    toPosition: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    positionIncludesInvisible: v.boolean(),
  }),
)

export type UpdateStreamPositionDto = v.InferOutput<typeof UpdateStreamPositionDtoSchema>

export const UpdateUserDtoSchema = v.partial(
  v.strictObject({
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    roles: v.nullable(v.array(v.string())),
    libraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    ageRestriction: AgeRestrictionDtoSchema,
    email: v.nullable(v.string()),
    identityProvider: IdentityProviderSchema,
  }),
)

export type UpdateUserDto = v.InferOutput<typeof UpdateUserDtoSchema>

export const UpdateUserReviewDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    body: v.nullable(v.string()),
  }),
)

export type UpdateUserReviewDto = v.InferOutput<typeof UpdateUserReviewDtoSchema>

export const UpdateUsernameRequestDtoSchema = v.strictObject({ username: v.nullable(v.string()) })

export type UpdateUsernameRequestDto = v.InferOutput<typeof UpdateUsernameRequestDtoSchema>

export const UpdateVolumeDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metronId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type UpdateVolumeDto = v.InferOutput<typeof UpdateVolumeDtoSchema>

export const UpdateWantToReadDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateWantToReadDto = v.InferOutput<typeof UpdateWantToReadDtoSchema>

export const UploadCoverFileDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  url: v.optional(v.nullable(v.string())),
  fileName: v.optional(v.nullable(v.string())),
  lockCover: v.optional(v.boolean()),
})

export type UploadCoverFileDto = v.InferOutput<typeof UploadCoverFileDtoSchema>

export const UploadUrlDtoSchema = v.strictObject({ url: v.pipe(v.string(), v.minCodePoints(1)) })

export type UploadUrlDto = v.InferOutput<typeof UploadUrlDtoSchema>

export const UserPreferencesDtoSchema = v.strictObject({
  theme: SiteThemeDtoSchema,
  globalPageLayoutMode: v.optional(PageLayoutModeSchema),
  blurUnreadSummaries: v.boolean(),
  promptForDownloadSize: v.boolean(),
  noTransitions: v.boolean(),
  collapseSeriesRelationships: v.boolean(),
  locale: v.pipe(v.string(), v.minCodePoints(1)),
  colorScapeEnabled: v.boolean(),
  dataSaver: v.boolean(),
  promptForRereadsAfter: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  onDeckProgressDays: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  onDeckUpdateDays: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  customKeyBinds: v.partial(
    v.strictObject({
      NavigateToSettings: v.array(KeyBindSchema),
      OpenSearch: v.array(KeyBindSchema),
      NavigateToScrobbling: v.array(KeyBindSchema),
      ToggleFullScreen: v.array(KeyBindSchema),
      BookmarkPage: v.array(KeyBindSchema),
      OpenHelp: v.array(KeyBindSchema),
      GoTo: v.array(KeyBindSchema),
      ToggleMenu: v.array(KeyBindSchema),
      PageLeft: v.array(KeyBindSchema),
      PageRight: v.array(KeyBindSchema),
      Escape: v.array(KeyBindSchema),
      PageUp: v.array(KeyBindSchema),
      PageDown: v.array(KeyBindSchema),
      OffsetDoublePage: v.array(KeyBindSchema),
      NextChapter: v.array(KeyBindSchema),
      PreviousChapter: v.array(KeyBindSchema),
      FirstPage: v.array(KeyBindSchema),
      LastPage: v.array(KeyBindSchema),
      NavigateHome: v.array(KeyBindSchema),
      OpenEventWidget: v.array(KeyBindSchema),
    }),
  ),
  aniListScrobblingEnabled: v.optional(v.boolean()),
  wantToReadSync: v.optional(v.boolean()),
  bookReaderHighlightSlots: v.array(HighlightSlotSchema),
  socialPreferences: AppUserSocialPreferencesSchema,
  opdsPreferences: AppUserOpdsPreferencesSchema,
  koboSyncPreferences: AppUserKoboSyncPreferencesSchema,
})

export type UserPreferencesDto = v.InferOutput<typeof UserPreferencesDtoSchema>

export const UserDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    oidcId: v.nullable(v.string()),
    username: v.nullable(v.string()),
    email: v.nullable(v.string()),
    roles: v.nullable(v.array(v.string())),
    token: v.nullable(v.string()),
    refreshToken: v.nullable(v.string()),
    apiKey: v.nullable(v.string()),
    preferences: UserPreferencesDtoSchema,
    ageRestriction: AgeRestrictionDtoSchema,
    kavitaVersion: v.nullable(v.string()),
    identityProvider: IdentityProviderSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    authKeys: v.nullable(v.array(AuthKeyDtoSchema)),
    hasCoverImage: v.boolean(),
  }),
)

export type UserDto = v.InferOutput<typeof UserDtoSchema>

export const UserParamsSchema = v.partial(
  v.strictObject({
    pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserParams = v.InferOutput<typeof UserParamsSchema>

export const UserRatingAndReviewDtoSchema = v.partial(
  v.strictObject({
    rating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    review: v.nullable(v.string()),
    hasBeenRated: v.boolean(),
  }),
)

export type UserRatingAndReviewDto = v.InferOutput<typeof UserRatingAndReviewDtoSchema>

export const UserReadStatisticsSchema = v.partial(
  v.strictObject({
    totalPagesRead: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalWordsRead: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timeSpentReading: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastActiveUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    avgHoursPerWeekSpentReading: v.number(),
  }),
)

export type UserReadStatistics = v.InferOutput<typeof UserReadStatisticsSchema>

export const WritingStyleSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Horizontal\n- `1` — Vertical'),
)

export type WritingStyle = v.InferOutput<typeof WritingStyleSchema>

export const UserReadingProfileDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  userId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  name: v.optional(v.nullable(v.string())),
  kind: v.optional(ReadingProfileKindSchema),
  deviceIds: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  seriesIds: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  libraryIds: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  readingDirection: ReadingDirectionSchema,
  scalingOption: ScalingOptionSchema,
  pageSplitOption: PageSplitOptionSchema,
  readerMode: ReaderModeSchema,
  autoCloseMenu: v.boolean(),
  showScreenHints: v.boolean(),
  emulateBook: v.boolean(),
  layoutMode: LayoutModeSchema,
  backgroundColor: v.pipe(v.string(), v.minCodePoints(1)),
  swipeToPaginate: v.boolean(),
  allowAutomaticWebtoonReaderDetection: v.boolean(),
  widthOverride: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  disableWidthOverride: v.optional(BreakPointSchema),
  bookReaderMargin: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  bookReaderLineSpacing: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  bookReaderFontSize: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  bookReaderFontFamily: v.pipe(v.string(), v.minCodePoints(1)),
  bookReaderTapToPaginate: v.boolean(),
  bookReaderReadingDirection: ReadingDirectionSchema,
  bookReaderWritingStyle: WritingStyleSchema,
  bookReaderThemeName: v.pipe(v.string(), v.minCodePoints(1)),
  bookReaderLayoutMode: BookPageLayoutModeSchema,
  bookReaderImmersiveMode: v.boolean(),
  bookReaderDisableBookmarkIcon: v.boolean(),
  pdfTheme: PdfThemeSchema,
  pdfScrollMode: PdfScrollModeSchema,
  pdfSpreadMode: PdfSpreadModeSchema,
})

export type UserReadingProfileDto = v.InferOutput<typeof UserReadingProfileDtoSchema>

export const UserReviewExtendedDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    body: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    rating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    series: SeriesDtoSchema,
    chapter: ChapterDtoSchema,
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    writers: v.nullable(v.array(PersonDtoSchema)),
  }),
)

export type UserReviewExtendedDto = v.InferOutput<typeof UserReviewExtendedDtoSchema>

export const UserTokenInfoDtoSchema = v.partial(
  v.strictObject({
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    tokens: v.nullable(v.array(TokenValidityInfoDtoSchema)),
  }),
)

export type UserTokenInfoDto = v.InferOutput<typeof UserTokenInfoDtoSchema>

export const YearMonthGroupingDtoSchema = v.partial(
  v.strictObject({
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    month: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type YearMonthGroupingDto = v.InferOutput<typeof YearMonthGroupingDtoSchema>

export const YearMonthGroupingDtoStatCountSchema = v.partial(
  v.strictObject({
    value: YearMonthGroupingDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type YearMonthGroupingDtoStatCount = v.InferOutput<
  typeof YearMonthGroupingDtoStatCountSchema
>

export const AuthKeySecurityScheme = {
  type: 'apiKey',
  description: 'Auth Key authentication. Enter your Auth key from your user settings',
  name: 'x-api-key',
  in: 'header',
}

export const getApiAccountOidcAuthenticatedHandler = defineHandler({ response: v.boolean() })

export const postApiAccountClearOidcLinkHandler = defineHandler({})

export const getApiAccountHandler = defineHandler({ response: UserDtoSchema })

export const postApiAccountResetPasswordHandler = defineHandler({ json: ResetPasswordDtoSchema })

export const postApiAccountRegisterHandler = defineHandler({
  json: RegisterDtoSchema,
  response: UserDtoSchema,
})

export const postApiAccountLoginHandler = defineHandler({
  json: LoginDtoSchema,
  response: UserDtoSchema,
})

export const getApiAccountRefreshAccountHandler = defineHandler({ response: UserDtoSchema })

export const postApiAccountRefreshTokenHandler = defineHandler({
  json: TokenRequestDtoSchema,
  response: TokenRequestDtoSchema,
})

export const getApiAccountRolesHandler = defineHandler({ response: v.array(v.string()) })

export const postApiAccountUpdateUsernameHandler = defineHandler({
  json: UpdateUsernameRequestDtoSchema,
  response: InviteUserResponseSchema,
})

export const postApiAccountUpdateEmailHandler = defineHandler({
  json: UpdateEmailDtoSchema,
  response: InviteUserResponseSchema,
})

export const postApiAccountUpdateAgeRestrictionHandler = defineHandler({
  json: UpdateAgeRestrictionDtoSchema,
})

export const postApiAccountUpdateHandler = defineHandler({ json: UpdateUserDtoSchema })

export const getApiAccountInviteUrlHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      withBaseUrl: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.string(),
})

export const postApiAccountInviteHandler = defineHandler({
  json: InviteUserDtoSchema,
  response: InviteUserResponseSchema,
})

export const postApiAccountConfirmEmailHandler = defineHandler({
  json: ConfirmEmailDtoSchema,
  response: UserDtoSchema,
})

export const postApiAccountConfirmEmailUpdateHandler = defineHandler({
  json: ConfirmEmailUpdateDtoSchema,
})

export const postApiAccountConfirmPasswordResetHandler = defineHandler({
  json: ConfirmPasswordResetDtoSchema,
  response: v.string(),
})

export const postApiAccountForgotPasswordHandler = defineHandler({
  query: v.partial(v.object({ email: v.string() })),
  response: v.string(),
})

export const getApiAccountEmailConfirmedHandler = defineHandler({ response: v.boolean() })

export const postApiAccountConfirmMigrationEmailHandler = defineHandler({
  json: ConfirmMigrationEmailDtoSchema,
  response: UserDtoSchema,
})

export const postApiAccountResendConfirmationEmailHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: InviteUserResponseSchema,
})

export const getApiAccountOpdsUrlHandler = defineHandler({
  query: v.partial(v.object({ authKeyName: v.string() })),
  response: v.string(),
})

export const getApiAccountIsEmailValidHandler = defineHandler({ response: v.boolean() })

export const getApiAccountAuthKeysHandler = defineHandler({ response: v.array(AuthKeyDtoSchema) })

export const postApiAccountRotateAuthKeyHandler = defineHandler({
  query: v.partial(
    v.object({
      authKeyId: v.pipe(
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
  json: RotateAuthKeyRequestDtoSchema,
  response: AuthKeyDtoSchema,
})

export const postApiAccountCreateAuthKeyHandler = defineHandler({
  json: RotateAuthKeyRequestDtoSchema,
  response: AuthKeyDtoSchema,
})

export const deleteApiAccountAuthKeyHandler = defineHandler({
  query: v.partial(
    v.object({
      authKeyId: v.pipe(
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
})

export const getApiActivityCurrentHandler = defineHandler({
  response: v.array(ReadingSessionDtoSchema),
})

export const getApiAdminExistsHandler = defineHandler({ response: v.boolean() })

export const postApiAnnotationAllFilteredHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: AnnotationFilterDtoSchema,
  response: v.array(AnnotationDtoSchema),
})

export const getApiAnnotationAllHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: v.array(AnnotationDtoSchema),
})

export const getApiAnnotationAllForSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: AnnotationDtoSchema,
})

export const getApiAnnotationAnnotationIdHandler = defineHandler({
  param: v.object({
    annotationId: v.pipe(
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
  response: AnnotationDtoSchema,
})

export const postApiAnnotationCreateHandler = defineHandler({
  json: AnnotationDtoSchema,
  response: AnnotationDtoSchema,
})

export const postApiAnnotationUpdateHandler = defineHandler({
  json: AnnotationDtoSchema,
  response: AnnotationDtoSchema,
})

export const postApiAnnotationLikeHandler = defineHandler({
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const postApiAnnotationUnlikeHandler = defineHandler({
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const deleteApiAnnotationHandler = defineHandler({
  query: v.partial(
    v.object({
      annotationId: v.pipe(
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
})

export const postApiAnnotationBulkDeleteHandler = defineHandler({
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const postApiAnnotationExportFilterHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: AnnotationFilterDtoSchema,
})

export const postApiAnnotationExportHandler = defineHandler({
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const getApiBookChapterIdBookInfoHandler = defineHandler({
  param: v.object({
    chapterId: v.pipe(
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
  response: BookInfoDtoSchema,
})

export const getApiBookChapterIdBookResourcesHandler = defineHandler({
  param: v.object({
    chapterId: v.pipe(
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
  query: v.partial(v.object({ file: v.string() })),
})

export const getApiBookChapterIdChaptersHandler = defineHandler({
  param: v.object({
    chapterId: v.pipe(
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
  response: v.array(BookChapterItemSchema),
})

export const getApiBookChapterIdBookPageHandler = defineHandler({
  param: v.object({
    chapterId: v.pipe(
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
  query: v.partial(
    v.object({
      page: v.pipe(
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
  response: v.string(),
})

export const postApiCblSyncHandler = defineHandler({
  query: v.object({
    readingListId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postApiCblFileImportHandler = defineHandler({
  form: v.partial(v.object({ cblFile: v.file() })),
  response: CblSavedFileDtoSchema,
})

export const postApiCblUploadCblFileHandler = defineHandler({
  json: UploadUrlDtoSchema,
  response: CblSavedFileDtoSchema,
})

export const postApiCblRepoImportHandler = defineHandler({
  json: CblRepoImportRequestDtoSchema,
  response: v.array(CblSavedFileDtoSchema),
})

export const postApiCblReValidateHandler = defineHandler({
  json: CblReValidateRequestDtoSchema,
  response: CblImportSummaryDtoSchema,
})

export const postApiCblFinalizeImportHandler = defineHandler({
  json: CblFinalizeRequestDtoSchema,
  response: CblImportSummaryDtoSchema,
})

export const getApiCblRemapRulesHandler = defineHandler({ response: v.array(RemapRuleDtoSchema) })

export const postApiCblRemapRulesHandler = defineHandler({
  json: CreateRemapRuleDtoSchema,
  response: RemapRuleDtoSchema,
})

export const getApiCblRemapRulesAllHandler = defineHandler({
  response: v.array(RemapRuleDtoSchema),
})

export const postApiCblRemapRulesIdPromoteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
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
  response: RemapRuleDtoSchema,
})

export const postApiCblRemapRulesIdDemoteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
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
  response: RemapRuleDtoSchema,
})

export const postApiCblRemapRulesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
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
  json: UpdateRemapRuleDtoSchema,
  response: RemapRuleDtoSchema,
})

export const deleteApiCblRemapRulesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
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
})

export const getApiCblBrowseHandler = defineHandler({
  query: v.object({ path: v.optional(v.string(), '') }),
  response: CblRepoBrowseResultDtoSchema,
})

export const getApiChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: ChapterDtoSchema,
})

export const deleteApiChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: v.boolean(),
})

export const getApiChapterRestoreInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      syncPointId: v.pipe(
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
  response: v.array(ChapterRestoreInfoDtoSchema),
})

export const postApiChapterDeleteMultipleHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  json: DeleteChaptersDtoSchema,
  response: v.boolean(),
})

export const postApiChapterUpdateHandler = defineHandler({
  json: UpdateChapterDtoSchema,
  response: ChapterDtoSchema,
})

export const getApiChapterChapterDetailPlusHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: ChapterDetailPlusDtoSchema,
})

export const getApiCollectionHandler = defineHandler({
  query: v.object({
    ownedOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sortByLastModified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(AppUserCollectionDtoSchema),
})

export const deleteApiCollectionHandler = defineHandler({
  query: v.partial(
    v.object({
      tagId: v.pipe(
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
})

export const getApiCollectionSingleHandler = defineHandler({
  query: v.partial(
    v.object({
      collectionId: v.pipe(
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
  response: AppUserCollectionDtoSchema,
})

export const getApiCollectionAllSeriesHandler = defineHandler({
  query: v.object({
    seriesId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    ownedOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(AppUserCollectionDtoSchema),
})

export const getApiCollectionNameExistsHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: v.boolean(),
})

export const postApiCollectionUpdateHandler = defineHandler({
  json: AppUserCollectionDtoSchema,
  response: AppUserCollectionDtoSchema,
})

export const postApiCollectionPromoteMultipleHandler = defineHandler({
  json: PromoteCollectionsDtoSchema,
})

export const postApiCollectionDeleteMultipleHandler = defineHandler({
  json: DeleteCollectionsDtoSchema,
})

export const postApiCollectionUpdateForSeriesHandler = defineHandler({
  json: CollectionTagBulkAddDtoSchema,
})

export const postApiCollectionUpdateSeriesHandler = defineHandler({
  json: UpdateSeriesForTagDtoSchema,
})

export const getApiCollectionMalStacksHandler = defineHandler({
  response: v.array(MalStackDtoSchema),
})

export const postApiCollectionImportStackHandler = defineHandler({ json: MalStackDtoSchema })

export const getApiColorScapeSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: ColorScapeDtoSchema,
})

export const getApiColorScapeVolumeHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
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
  response: ColorScapeDtoSchema,
})

export const getApiColorScapeChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: ColorScapeDtoSchema,
})

export const getApiColorScapePersonHandler = defineHandler({
  query: v.partial(
    v.object({
      personId: v.pipe(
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
  response: ColorScapeDtoSchema,
})

export const getApiColorScapeReadingListHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
  response: ColorScapeDtoSchema,
})

export const getApiColorScapeCollectionHandler = defineHandler({
  query: v.partial(
    v.object({
      collectionId: v.pipe(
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
  response: ColorScapeDtoSchema,
})

export const postApiDeviceCreateHandler = defineHandler({
  json: CreateEmailDeviceDtoSchema,
  response: EmailDeviceDtoSchema,
})

export const postApiDeviceUpdateHandler = defineHandler({
  json: UpdateEmailDeviceDtoSchema,
  response: EmailDeviceDtoSchema,
})

export const getApiDeviceHandler = defineHandler({ response: v.array(EmailDeviceDtoSchema) })

export const deleteApiDeviceHandler = defineHandler({
  query: v.partial(
    v.object({
      deviceId: v.pipe(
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
})

export const postApiDeviceSendToHandler = defineHandler({ json: SendToEmailDeviceDtoSchema })

export const postApiDeviceSendSeriesToHandler = defineHandler({
  json: SendSeriesToEmailDeviceDtoSchema,
})

export const getApiDeviceClientDevicesHandler = defineHandler({
  query: v.object({
    includeInactive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(ClientDeviceDtoSchema),
})

export const getApiDeviceClientAllDevicesHandler = defineHandler({
  query: v.object({
    includeInactive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(ClientDeviceDtoSchema),
})

export const deleteApiDeviceClientDeviceHandler = defineHandler({
  query: v.partial(
    v.object({
      clientDeviceId: v.pipe(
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
  response: v.boolean(),
})

export const postApiDeviceClientUpdateNameHandler = defineHandler({
  json: UpdateClientDeviceNameDtoSchema,
})

export const getApiDownloadVolumeSizeHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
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
  response: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export const postApiDownloadBulkVolumeSizeHandler = defineHandler({
  json: BulkVolumeSizeRequestSchema,
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const getApiDownloadChapterSizeHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export const postApiDownloadBulkChapterSizeHandler = defineHandler({
  json: BulkChapterSizeRequestSchema,
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const getApiDownloadSeriesSizeHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export const getApiDownloadReadinglistSizeHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
  response: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export const postApiDownloadBulkReadinglistSizeHandler = defineHandler({
  json: BulkReadingListSizeRequestSchema,
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const postApiDownloadBulkSeriesSizeHandler = defineHandler({
  json: BulkSeriesSizeRequestSchema,
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const getApiDownloadVolumeHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      correlationId: v.string(),
    }),
  ),
})

export const getApiDownloadChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      correlationId: v.string(),
    }),
  ),
})

export const getApiDownloadSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      correlationId: v.string(),
    }),
  ),
})

export const postApiDownloadBookmarksHandler = defineHandler({ json: DownloadBookmarkDtoSchema })

export const getApiEmailAllHandler = defineHandler({ response: v.array(EmailHistoryDtoSchema) })

export const postApiFilterUpdateSeriesHandler = defineHandler({ json: SeriesFilterV2DtoSchema })

export const postApiFilterUpdateReadingListHandler = defineHandler({
  json: ReadingListFilterDtoSchema,
})

export const postApiFilterUpdatePersonHandler = defineHandler({ json: PersonFilterDtoSchema })

export const postApiFilterUpdateAnnotationHandler = defineHandler({
  json: AnnotationFilterDtoSchema,
})

export const getApiFilterHandler = defineHandler({ response: v.array(SmartFilterDtoSchema) })

export const deleteApiFilterHandler = defineHandler({
  query: v.partial(
    v.object({
      filterId: v.pipe(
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
})

export const postApiFilterEncodeSeriesHandler = defineHandler({
  json: SeriesFilterV2DtoSchema,
  response: v.string(),
})

export const postApiFilterEncodeReadingListHandler = defineHandler({
  json: ReadingListFilterDtoSchema,
  response: v.string(),
})

export const postApiFilterEncodePersonHandler = defineHandler({
  json: PersonFilterDtoSchema,
  response: v.string(),
})

export const postApiFilterEncodeAnnotationHandler = defineHandler({
  json: AnnotationFilterDtoSchema,
  response: v.string(),
})

export const postApiFilterDecodeHandler = defineHandler({
  json: DecodeFilterDtoSchema,
  response: IFilterDtoSchema,
})

export const postApiFilterRenameHandler = defineHandler({
  query: v.object({
    filterId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    name: v.string(),
  }),
})

export const getApiFontAllHandler = defineHandler({ response: v.array(EpubFontDtoSchema) })

export const getApiFontHandler = defineHandler({
  query: v.partial(
    v.object({
      fontId: v.pipe(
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
})

export const deleteApiFontHandler = defineHandler({
  query: v.object({
    fontId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FontDeleteResultDtoSchema,
})

export const postApiFontUploadHandler = defineHandler({
  form: v.partial(v.object({ formFile: v.pipe(v.file(), v.description('')) })),
  response: EpubFontDtoSchema,
})

export const postApiFontUploadByUrlHandler = defineHandler({
  query: v.partial(v.object({ url: v.string() })),
  response: v.array(EpubFontDtoSchema),
})

export const getApiHealthHandler = defineHandler({ response: v.string() })

export const getApiImageChapterCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
})

export const getApiImageLibraryCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
})

export const getApiImageVolumeCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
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
})

export const getApiImageSeriesCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
})

export const getApiImageCollectionCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      collectionTagId: v.pipe(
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
})

export const getApiImageReadinglistCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
})

export const getApiImageBookmarkHandler = defineHandler({
  query: v.object({
    chapterId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    pageNum: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    imageOffset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getApiImageWebLinkHandler = defineHandler({
  query: v.partial(v.object({ url: v.string() })),
})

export const getApiImagePublisherHandler = defineHandler({
  query: v.partial(v.object({ publisherName: v.string() })),
})

export const getApiImagePersonCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      personId: v.pipe(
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
})

export const getApiImageUserCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
})

export const getApiImageCoverUploadHandler = defineHandler({
  query: v.partial(v.object({ filename: v.string() })),
})

export const getApiImageExternalSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.array(ExternalCoverResponseDtoSchema),
})

export const getApiImageExternalVolumeHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      volumeId: v.pipe(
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
  response: v.array(ExternalCoverResponseDtoSchema),
})

export const getApiImageExternalChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      chapterId: v.pipe(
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
  response: v.array(ExternalCoverResponseDtoSchema),
})

export const postApiKavitaPlusAuditEntriesHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: KavitaPlusAuditFilterDtoSchema,
  response: v.array(KavitaPlusAuditEntryDtoSchema),
})

export const getApiKavitaPlusAuditEntriesSeriesSeriesIdHandler = defineHandler({
  param: v.object({
    seriesId: v.pipe(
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
  response: KavitaPlusAuditSeriesInfoDtoSchema,
})

export const getApiKavitaPlusAuditStatsHandler = defineHandler({
  response: KavitaPlusAuditStatsDtoSchema,
})

export const getApiKavitaPlusAuditMyStatsHandler = defineHandler({
  response: KavitaPlusMyAuditStatsDtoSchema,
})

export const postApiKavitaPlusAuditMyActivityHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: KavitaPlusAuditFilterDtoSchema,
  response: v.array(KavitaPlusAuditEntryDtoSchema),
})

export const getApiKavitaPlusAuditFailedScrobbleEventsHandler = defineHandler({
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiV3ContentBookIdAnnotationsHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})

export const patchApiV3ContentBookIdAnnotationsHandler = defineHandler({
  param: v.object({ bookId: v.string() }),
})

export const postApiV3ContentCheckforchangesHandler = defineHandler({})

export const getApiKoreaderApiKeyUsersAuthHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
})

export const putApiKoreaderApiKeySyncsProgressHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  json: KoreaderBookDtoSchema,
  response: KoreaderProgressUpdateDtoSchema,
})

export const getApiKoreaderApiKeySyncsProgressEbookHashHandler = defineHandler({
  param: v.object({ apiKey: v.string(), ebookHash: v.string() }),
})

export const postApiLibraryCreateHandler = defineHandler({
  json: UpdateLibraryDtoSchema,
  response: LibraryDtoSchema,
})

export const getApiLibraryListHandler = defineHandler({
  query: v.partial(v.object({ path: v.string() })),
  response: v.array(DirectoryDtoSchema),
})

export const postApiLibraryHasFilesAtRootHandler = defineHandler({
  json: CheckForFilesInFolderRootsDtoSchema,
  response: v.array(v.string()),
})

export const getApiLibraryHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: LibraryDtoSchema,
})

export const getApiLibraryLibrariesHandler = defineHandler({ response: v.array(LibraryDtoSchema) })

export const getApiLibraryUserLibrariesHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: v.array(LibraryDtoSchema),
})

export const getApiLibraryJumpBarHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: v.array(JumpKeyDtoSchema),
})

export const postApiLibraryGrantAccessHandler = defineHandler({
  json: UpdateLibraryForUserDtoSchema,
  response: MemberDtoSchema,
})

export const postApiLibraryScanHandler = defineHandler({
  query: v.object({
    libraryId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postApiLibraryFolderWatchRetryHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: FolderWatchStatusDtoSchema,
})

export const getApiLibraryWatchStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: FolderWatchStatusDtoSchema,
})

export const postApiLibraryScanMultipleHandler = defineHandler({ json: BulkActionDtoSchema })

export const postApiLibraryScanAllHandler = defineHandler({
  query: v.object({
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postApiLibraryRefreshMetadataHandler = defineHandler({
  query: v.object({
    libraryId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    forceColorscape: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postApiLibraryRefreshMetadataMultipleHandler = defineHandler({
  query: v.object({
    forceColorscape: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: BulkActionDtoSchema,
})

export const postApiLibraryCopySettingsFromHandler = defineHandler({
  json: CopySettingsFromLibraryDtoSchema,
})

export const postApiLibraryScanFolderHandler = defineHandler({ json: ScanFolderDtoSchema })

export const deleteApiLibraryDeleteHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: v.boolean(),
})

export const deleteApiLibraryDeleteMultipleHandler = defineHandler({
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const getApiLibraryNameExistsHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: v.boolean(),
})

export const postApiLibraryUpdateHandler = defineHandler({ json: UpdateLibraryDtoSchema })

export const getApiLibraryMetadataProvidersHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
          ]),
        ),
        v.description(
          'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
        ),
      ),
    }),
  ),
  response: v.array(MetadataProviderSchema),
})

export const getApiLibraryMetadataEnabledLibrariesHandler = defineHandler({
  response: v.array(LibraryTypeSchema),
})

export const getApiLibraryScrobbleEnabledLibrariesHandler = defineHandler({
  response: v.array(LibraryTypeSchema),
})

export const getApiLibraryTypeHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: LibraryTypeSchema,
})

export const getApiLicenseValidLicenseHandler = defineHandler({
  query: v.object({
    forceCheck: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.boolean(),
})

export const getApiLicenseHasLicenseHandler = defineHandler({ response: v.boolean() })

export const getApiLicenseInfoHandler = defineHandler({
  query: v.object({
    forceCheck: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: LicenseInfoDtoSchema,
})

export const postApiLicenseHandler = defineHandler({
  json: UpdateLicenseDtoSchema,
  response: KavitaPlusRegisterResultDtoSchema,
})

export const deleteApiLicenseHandler = defineHandler({})

export const postApiLicenseResetHandler = defineHandler({ json: UpdateLicenseDtoSchema })

export const postApiLicenseResendLicenseHandler = defineHandler({ response: v.boolean() })

export const getApiLicenseProviderHealthHandler = defineHandler({
  query: v.object({
    forceCheck: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(KavitaPlusProviderHealthSnapshotDtoSchema),
})

export const getApiLicenseStatsHandler = defineHandler({
  response: KavitaPlusLicenseUsageDtoSchema,
})

export const deleteApiLicenseCancelHandler = defineHandler({
  json: CancelKavitaPlusLicenseDtoSchema,
})

export const getApiLicenseProductsHandler = defineHandler({
  response: v.array(KavitaPlusProductInfoDtoSchema),
})

export const postApiLicenseRenewHandler = defineHandler({
  json: RenewKavitaPlusLicenseDtoSchema,
  response: v.string(),
})

export const postApiLicenseChangeEmailHandler = defineHandler({
  json: ChangeEmailOnLicenseDtoSchema,
  response: v.boolean(),
})

export const getApiLocaleHandler = defineHandler({ response: v.array(KavitaLocaleSchema) })

export const postApiManageSeriesMetadataHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: ManageMatchFilterDtoSchema,
  response: v.array(ManageMatchSeriesDtoSchema),
})

export const getApiManageMatchedSeriesCountsHandler = defineHandler({
  response: MatchedExternalSeriesCountDtoSchema,
})

export const getApiMetadataGenresHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryIds: v.string(),
      context: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard'),
      ),
    }),
  ),
  response: v.array(GenreTagDtoSchema),
})

export const postApiMetadataGenresWithCountsHandler = defineHandler({
  json: UserParamsSchema,
  response: v.array(BrowseGenreDtoSchema),
})

export const getApiMetadataPeopleByRoleHandler = defineHandler({
  query: v.partial(
    v.object({
      role: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
          ]),
        ),
        v.description(
          'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
        ),
      ),
    }),
  ),
  response: v.array(PersonDtoSchema),
})

export const getApiMetadataPeopleHandler = defineHandler({
  query: v.partial(v.object({ libraryIds: v.string() })),
  response: v.array(PersonDtoSchema),
})

export const getApiMetadataTagsHandler = defineHandler({
  query: v.partial(v.object({ libraryIds: v.string() })),
  response: v.array(TagDtoSchema),
})

export const getApiMetadataReadinglistTagsHandler = defineHandler({
  response: v.array(ReadingListTagDtoSchema),
})

export const postApiMetadataTagsWithCountsHandler = defineHandler({
  json: UserParamsSchema,
  response: v.array(BrowseTagDtoSchema),
})

export const getApiMetadataAgeRatingsHandler = defineHandler({
  query: v.partial(v.object({ libraryIds: v.string() })),
  response: v.array(AgeRatingDtoSchema),
})

export const getApiMetadataPublicationStatusHandler = defineHandler({
  query: v.partial(v.object({ libraryIds: v.string() })),
  response: v.array(AgeRatingDtoSchema),
})

export const getApiMetadataLanguagesHandler = defineHandler({
  query: v.partial(v.object({ libraryIds: v.string() })),
  response: v.array(LanguageDtoSchema),
})

export const getApiMetadataAllLanguagesHandler = defineHandler({
  response: v.array(LanguageDtoSchema),
})

export const getApiMetadataAllBcp47LanguagesHandler = defineHandler({
  response: v.array(LanguageDtoSchema),
})

export const getApiMetadataLanguageTitleHandler = defineHandler({
  query: v.partial(v.object({ code: v.string() })),
  response: v.string(),
})

export const getApiMetadataSeriesDetailPlusHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      libraryType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
          ]),
        ),
        v.description(
          'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
        ),
      ),
    }),
  ),
  response: SeriesDetailPlusDtoSchema,
})

export const getApiOAuthStartHandler = defineHandler({
  query: v.partial(
    v.object({
      upstream: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
        ),
      ),
    }),
  ),
})

export const getApiOAuthCallbackHandler = defineHandler({
  query: v.partial(
    v.object({
      upstream: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description(
          'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
        ),
      ),
      token: v.string(),
      apiKey: v.string(),
      refreshToken: v.string(),
      expiresIn: v.pipe(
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
})

export const getApiOpdsApiKeyHandler = defineHandler({ param: v.object({ apiKey: v.string() }) })

export const postApiOpdsApiKeyHandler = defineHandler({ param: v.object({ apiKey: v.string() }) })

export const getApiOpdsApiKeySmartFiltersFilterIdHandler = defineHandler({
  param: v.object({
    apiKey: v.string(),
    filterId: v.pipe(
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
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeySmartFiltersHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyLibrariesHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyWantToReadHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyCollectionsHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyCollectionsCollectionIdHandler = defineHandler({
  param: v.object({
    collectionId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    apiKey: v.string(),
  }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyReadingListHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyReadingListReadingListIdHandler = defineHandler({
  param: v.object({
    readingListId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    apiKey: v.string(),
  }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyLibrariesLibraryIdHandler = defineHandler({
  param: v.object({
    libraryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    apiKey: v.string(),
  }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyRecentlyAddedHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyRecentlyUpdatedHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeyOnDeckHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    pageNumber: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getApiOpdsApiKeySeriesHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
})

export const getApiOpdsApiKeySearchHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
})

export const getApiOpdsApiKeySeriesSeriesIdHandler = defineHandler({
  param: v.object({
    apiKey: v.string(),
    seriesId: v.pipe(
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
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdHandler = defineHandler({
  param: v.object({
    apiKey: v.string(),
    seriesId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    volumeId: v.pipe(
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
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdHandler = defineHandler({
  param: v.object({
    apiKey: v.string(),
    seriesId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    volumeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    chapterId: v.pipe(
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
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilenameHandler =
  defineHandler({
    param: v.object({
      apiKey: v.string(),
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      volumeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      chapterId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filename: v.string(),
    }),
  })

export const getApiOpdsApiKeyImageHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.object({
    libraryId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    seriesId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    volumeId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    chapterId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    pageNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    saveProgress: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getApiOpdsApiKeyFaviconHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
})

export const postApiPanelsSaveProgressHandler = defineHandler({
  query: v.partial(v.object({ apiKey: v.string() })),
  json: ProgressDtoSchema,
})

export const getApiPanelsGetProgressHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      apiKey: v.string(),
    }),
  ),
  response: ProgressDtoSchema,
})

export const getApiPersonHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: PersonDtoSchema,
})

export const getApiPersonSearchHandler = defineHandler({
  query: v.partial(v.object({ queryString: v.string() })),
  response: v.array(PersonDtoSchema),
})

export const getApiPersonRolesHandler = defineHandler({
  query: v.partial(
    v.object({
      personId: v.pipe(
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
  response: v.array(PersonRoleSchema),
})

export const postApiPersonAllHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: PersonFilterDtoSchema,
  response: v.array(BrowsePersonDtoSchema),
})

export const postApiPersonUpdateHandler = defineHandler({
  json: UpdatePersonDtoSchema,
  response: PersonDtoSchema,
})

export const getApiPersonCoversdbImageHandler = defineHandler({
  query: v.partial(
    v.object({
      personId: v.pipe(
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
  response: v.string(),
})

export const getApiPersonSeriesKnownForHandler = defineHandler({
  query: v.partial(
    v.object({
      personId: v.pipe(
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
  response: v.array(SeriesDtoSchema),
})

export const getApiPersonChaptersByRoleHandler = defineHandler({
  query: v.partial(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      role: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
          ]),
        ),
        v.description(
          'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
        ),
      ),
    }),
  ),
  response: v.array(StandaloneChapterDtoSchema),
})

export const postApiPersonMergeHandler = defineHandler({
  json: PersonMergeDtoSchema,
  response: PersonDtoSchema,
})

export const postApiPersonValidAliasHandler = defineHandler({
  json: PersonAliasCheckDtoSchema,
  response: v.boolean(),
})

export const postApiPluginAuthenticateHandler = defineHandler({
  query: v.object({ apiKey: v.string(), pluginName: v.string() }),
  response: UserDtoSchema,
})

export const getApiPluginVersionHandler = defineHandler({
  query: v.object({ apiKey: v.string() }),
  response: v.string(),
})

export const getApiPluginAuthkeyExpiresHandler = defineHandler({
  response: AuthKeyExpiresAtDtoSchema,
})

export const getApiPluginParseHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      libraryType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
          ]),
        ),
        v.description(
          'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
        ),
      ),
    }),
  ),
  response: ParseResultDtoSchema,
})

export const postApiPluginParseBulkHandler = defineHandler({
  json: ParseBulkRequestDtoSchema,
  response: ParseBulkResponseDtoSchema,
})

export const postApiRatingSeriesHandler = defineHandler({ json: UpdateRatingDtoSchema })

export const postApiRatingChapterHandler = defineHandler({ json: UpdateRatingDtoSchema })

export const getApiRatingOverallSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: RatingDtoSchema,
})

export const getApiRatingOverallChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: RatingDtoSchema,
})

export const getApiReaderPdfHandler = defineHandler({
  query: v.object({
    chapterId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    apiKey: v.optional(v.string()),
    extractPdf: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getApiReaderImageHandler = defineHandler({
  query: v.object({
    chapterId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    apiKey: v.optional(v.string()),
    extractPdf: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getApiReaderThumbnailHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      apiKey: v.string(),
    }),
  ),
})

export const getApiReaderBookmarkImageHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      apiKey: v.string(),
      page: v.pipe(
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
})

export const getApiReaderFileDimensionsHandler = defineHandler({
  query: v.object({
    chapterId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    extractPdf: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(FileDimensionDtoSchema),
})

export const getApiReaderChapterInfoHandler = defineHandler({
  query: v.object({
    chapterId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    extractPdf: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeDimensions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ChapterInfoDtoSchema,
})

export const getApiReaderBookmarkInfoHandler = defineHandler({
  query: v.object({
    seriesId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    includeDimensions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BookmarkInfoDtoSchema,
})

export const postApiReaderMarkChapterReadHandler = defineHandler({ json: MarkChapterReadDtoSchema })

export const postApiReaderMarkReadHandler = defineHandler({ json: MarkReadDtoSchema })

export const postApiReaderMarkUnreadHandler = defineHandler({ json: MarkReadDtoSchema })

export const postApiReaderMarkVolumeUnreadHandler = defineHandler({ json: MarkVolumeReadDtoSchema })

export const postApiReaderMarkVolumeReadHandler = defineHandler({ json: MarkVolumeReadDtoSchema })

export const postApiReaderMarkMultipleReadHandler = defineHandler({
  json: MarkVolumesReadDtoSchema,
})

export const postApiReaderMarkMultipleUnreadHandler = defineHandler({
  json: MarkVolumesReadDtoSchema,
})

export const postApiReaderMarkMultipleSeriesReadHandler = defineHandler({
  json: MarkMultipleSeriesAsReadDtoSchema,
})

export const postApiReaderMarkMultipleSeriesUnreadHandler = defineHandler({
  json: MarkMultipleSeriesAsReadDtoSchema,
})

export const getApiReaderGetProgressHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: ProgressDtoSchema,
})

export const postApiReaderProgressHandler = defineHandler({ json: ProgressDtoSchema })

export const getApiReaderContinuePointHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: ChapterDtoSchema,
})

export const getApiReaderHasProgressHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.boolean(),
})

export const getApiReaderChapterBookmarksHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: v.array(BookmarkDtoSchema),
})

export const postApiReaderAllBookmarksHandler = defineHandler({
  json: SeriesFilterV2DtoSchema,
  response: v.array(BookmarkDtoSchema),
})

export const postApiReaderRemoveBookmarksHandler = defineHandler({
  json: RemoveBookmarkForSeriesDtoSchema,
})

export const postApiReaderBulkRemoveBookmarksHandler = defineHandler({
  json: BulkRemoveBookmarkForSeriesDtoSchema,
})

export const getApiReaderVolumeBookmarksHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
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
  response: v.array(BookmarkDtoSchema),
})

export const getApiReaderSeriesBookmarksHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.array(BookmarkDtoSchema),
})

export const postApiReaderBookmarkHandler = defineHandler({ json: BookmarkDtoSchema })

export const postApiReaderUnbookmarkHandler = defineHandler({ json: BookmarkDtoSchema })

export const getApiReaderNextChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      volumeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      currentChapterId: v.pipe(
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
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiReaderPrevChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      volumeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      currentChapterId: v.pipe(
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
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiReaderTimeLeftHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: HourEstimateRangeDtoSchema,
})

export const getApiReaderTimeLeftForChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      chapterId: v.pipe(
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
  response: HourEstimateRangeDtoSchema,
})

export const getApiReaderPtocHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: v.array(PersonalToCDtoSchema),
})

export const deleteApiReaderPtocHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      title: v.string(),
    }),
  ),
})

export const postApiReaderCreatePtocHandler = defineHandler({ json: CreatePersonalToCDtoSchema })

export const getApiReaderPromptRereadSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      libraryId: v.pipe(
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
  response: RereadDtoSchema,
})

export const getApiReaderPromptRereadVolumeHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      volumeId: v.pipe(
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
  response: RereadDtoSchema,
})

export const getApiReaderPromptRereadChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      chapterId: v.pipe(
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
  response: RereadDtoSchema,
})

export const getApiReaderFirstProgressDateHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export const getApiReadingListHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
  response: ReadingListDtoSchema,
})

export const deleteApiReadingListHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
})

export const postApiReadingListListsHandler = defineHandler({
  query: v.object({
    PageNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    includePromoted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sortByLastModified: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(ReadingListDtoSchema),
})

export const postApiReadingListAllHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: ReadingListFilterDtoSchema,
  response: v.array(ReadingListDtoSchema),
})

export const getApiReadingListListsForSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.array(ReadingListDtoSchema),
})

export const getApiReadingListListsForChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: v.array(ReadingListDtoSchema),
})

export const getApiReadingListItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
  response: v.array(ReadingListItemDtoSchema),
})

export const postApiReadingListUpdatePositionHandler = defineHandler({
  json: UpdateReadingListPositionSchema,
})

export const postApiReadingListDeleteItemHandler = defineHandler({
  json: UpdateReadingListPositionSchema,
})

export const postApiReadingListRemoveReadHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
})

export const postApiReadingListCreateHandler = defineHandler({
  json: CreateReadingListDtoSchema,
  response: ReadingListDtoSchema,
})

export const postApiReadingListUpdateHandler = defineHandler({
  json: UpdateReadingListDtoSchema,
  response: ReadingListDtoSchema,
})

export const postApiReadingListUpdateBySeriesHandler = defineHandler({
  json: UpdateReadingListBySeriesDtoSchema,
})

export const postApiReadingListUpdateByMultipleHandler = defineHandler({
  json: UpdateReadingListByMultipleDtoSchema,
})

export const postApiReadingListUpdateByMultipleSeriesHandler = defineHandler({
  json: UpdateReadingListByMultipleSeriesDtoSchema,
})

export const postApiReadingListUpdateByVolumeHandler = defineHandler({
  json: UpdateReadingListByVolumeDtoSchema,
})

export const postApiReadingListUpdateByChapterHandler = defineHandler({
  json: UpdateReadingListByChapterDtoSchema,
})

export const getApiReadingListPeopleHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      role: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
          ]),
        ),
        v.description(
          'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
        ),
      ),
    }),
  ),
  response: v.array(PersonDtoSchema),
})

export const getApiReadingListAllPeopleHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
  response: v.array(PersonDtoSchema),
})

export const getApiReadingListNextChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      currentChapterId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      readingListId: v.pipe(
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
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiReadingListPrevChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      currentChapterId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      readingListId: v.pipe(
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
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiReadingListNameExistsHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: v.boolean(),
})

export const postApiReadingListPromoteMultipleHandler = defineHandler({
  json: PromoteReadingListsDtoSchema,
})

export const postApiReadingListDeleteMultipleHandler = defineHandler({
  json: DeleteReadingListsDtoSchema,
})

export const getApiReadingListInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
  response: ReadingListInfoDtoSchema,
})

export const postApiReadingListExportAsCblHandler = defineHandler({
  query: v.object({
    readingListId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    asV2: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postApiReadingListRegenerateCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      readingListId: v.pipe(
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
})

export const getApiReadingProfileAllHandler = defineHandler({
  response: v.array(UserReadingProfileDtoSchema),
})

export const getApiReadingProfileLibraryIdSeriesIdHandler = defineHandler({
  param: v.object({
    libraryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    seriesId: v.pipe(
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
  query: v.partial(
    v.object({
      skipImplicit: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      deviceId: v.pipe(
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
  response: UserReadingProfileDtoSchema,
})

export const getApiReadingProfileSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.array(UserReadingProfileDtoSchema),
})

export const postApiReadingProfileSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      deviceId: v.pipe(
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
  json: UserReadingProfileDtoSchema,
  response: UserReadingProfileDtoSchema,
})

export const getApiReadingProfileLibraryHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: v.array(UserReadingProfileDtoSchema),
})

export const postApiReadingProfileCreateHandler = defineHandler({
  json: UserReadingProfileDtoSchema,
  response: UserReadingProfileDtoSchema,
})

export const postApiReadingProfilePromoteHandler = defineHandler({
  query: v.partial(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      deviceId: v.pipe(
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
  response: UserReadingProfileDtoSchema,
})

export const postApiReadingProfileUpdateParentHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      deviceId: v.pipe(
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
  json: UserReadingProfileDtoSchema,
  response: UserReadingProfileDtoSchema,
})

export const postApiReadingProfileHandler = defineHandler({
  json: UserReadingProfileDtoSchema,
  response: UserReadingProfileDtoSchema,
})

export const deleteApiReadingProfileHandler = defineHandler({
  query: v.partial(
    v.object({
      profileId: v.pipe(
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
})

export const postApiReadingProfileSeriesSeriesIdHandler = defineHandler({
  param: v.object({
    seriesId: v.pipe(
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
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const deleteApiReadingProfileSeriesSeriesIdHandler = defineHandler({
  param: v.object({
    seriesId: v.pipe(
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
})

export const postApiReadingProfileLibraryLibraryIdHandler = defineHandler({
  param: v.object({
    libraryId: v.pipe(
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
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const deleteApiReadingProfileLibraryLibraryIdHandler = defineHandler({
  param: v.object({
    libraryId: v.pipe(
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
})

export const postApiReadingProfileBulkHandler = defineHandler({ json: BulkSetSeriesProfilesSchema })

export const postApiReadingProfileSetDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      profileId: v.pipe(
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
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const postApiReviewSeriesHandler = defineHandler({
  json: UpdateUserReviewDtoSchema,
  response: UserReviewDtoSchema,
})

export const deleteApiReviewSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
})

export const postApiReviewChapterHandler = defineHandler({
  json: UpdateUserReviewDtoSchema,
  response: UserReviewDtoSchema,
})

export const deleteApiReviewChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
})

export const getApiReviewAllHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      rating: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      filterQuery: v.string(),
    }),
  ),
  response: v.array(UserReviewExtendedDtoSchema),
})

export const getApiReviewMySeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: UserRatingAndReviewDtoSchema,
})

export const getApiScrobblingScrobbleSettingsHandler = defineHandler({
  response: v.array(ScrobbleProviderDtoSchema),
})

export const postApiScrobblingUpdateScrobbleSettingsHandler = defineHandler({
  query: v.partial(
    v.object({
      provider: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 5, 6] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(5),
            v.literal(6),
          ]),
        ),
        v.description(
          'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
        ),
      ),
    }),
  ),
  json: ScrobbleProviderSettingsDtoSchema,
})

export const postApiScrobblingUpdateUserScrobbleProviderHandler = defineHandler({
  json: UpdateScrobbleProviderDtoSchema,
})

export const postApiScrobblingGenerateScrobbleEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      scrobbleProvider: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 5, 6] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(5),
            v.literal(6),
          ]),
        ),
        v.description(
          'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
        ),
      ),
    }),
  ),
})

export const postApiScrobblingGenerateScrobbleEventsAllHandler = defineHandler({
  response: v.boolean(),
})

export const getApiScrobblingTokenExpiredHandler = defineHandler({
  query: v.partial(
    v.object({
      provider: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 5, 6] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(5),
            v.literal(6),
          ]),
        ),
        v.description(
          'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
        ),
      ),
    }),
  ),
  response: v.boolean(),
})

export const getApiScrobblingExpiredTokensHandler = defineHandler({
  response: v.array(ScrobbleProviderSchema),
})

export const getApiScrobblingScrobbleErrorsHandler = defineHandler({
  response: v.array(ScrobbleErrorDtoSchema),
})

export const postApiScrobblingClearErrorsHandler = defineHandler({})

export const postApiScrobblingScrobbleEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: ScrobbleEventFilterSchema,
  response: v.array(ScrobbleEventDtoSchema),
})

export const getApiScrobblingHoldsHandler = defineHandler({
  response: v.array(ScrobbleHoldDtoSchema),
})

export const getApiScrobblingHasHoldHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.boolean(),
})

export const getApiScrobblingLibraryAllowsScrobblingHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.boolean(),
})

export const postApiScrobblingAddHoldHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
})

export const deleteApiScrobblingRemoveHoldHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
})

export const postApiScrobblingBulkRemoveEventsHandler = defineHandler({
  json: v.array(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const deleteApiScrobblingRemoveErrorIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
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
})

export const postApiScrobblingRetryScrobbleHandler = defineHandler({
  json: KavitaPlusAuditEntryDtoSchema,
  response: v.boolean(),
})

export const getApiScrobblingNextScrobbleTimeHandler = defineHandler({
  response: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export const getApiSearchSeriesForMangafileHandler = defineHandler({
  query: v.partial(
    v.object({
      mangaFileId: v.pipe(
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
  response: SeriesDtoSchema,
})

export const getApiSearchSeriesForChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: SeriesDtoSchema,
})

export const getApiSearchSearchHandler = defineHandler({
  query: v.object({
    queryString: v.optional(v.string()),
    includeChapterAndFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: SearchResultGroupDtoSchema,
})

export const getApiSearchChaptersBySeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.array(ChapterDtoSchema),
})

export const postApiSeriesV2Handler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: SeriesFilterV2DtoSchema,
  response: v.array(SeriesDtoSchema),
})

export const getApiSeriesSeriesIdHandler = defineHandler({
  param: v.object({
    seriesId: v.pipe(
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
  response: SeriesDtoSchema,
})

export const deleteApiSeriesSeriesIdHandler = defineHandler({
  param: v.object({
    seriesId: v.pipe(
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
  response: v.boolean(),
})

export const postApiSeriesDeleteMultipleHandler = defineHandler({ json: DeleteSeriesDtoSchema })

export const getApiSeriesVolumesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.array(VolumeDtoSchema),
})

export const getApiSeriesVolumeHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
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
  response: VolumeDtoSchema,
})

export const getApiSeriesChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: ChapterDtoSchema,
})

export const postApiSeriesUpdateHandler = defineHandler({
  json: UpdateSeriesDtoSchema,
  response: SeriesDtoSchema,
})

export const postApiSeriesRecentlyAddedV2Handler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  json: SeriesFilterV2DtoSchema,
  response: v.array(SeriesDtoSchema),
})

export const postApiSeriesRecentlyUpdatedSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  response: v.array(GroupedSeriesDtoSchema),
})

export const postApiSeriesAllV2Handler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      context: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(4)]),
        ),
        v.description('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard'),
      ),
    }),
  ),
  json: SeriesFilterV2DtoSchema,
  response: v.array(SeriesDtoSchema),
})

export const postApiSeriesOnDeckHandler = defineHandler({
  query: v.object({
    PageNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    libraryId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.array(SeriesDtoSchema),
})

export const postApiSeriesRemoveFromOnDeckHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
})

export const getApiSeriesCurrentlyReadingHandler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      userId: v.pipe(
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
  response: v.array(SeriesDtoSchema),
})

export const postApiSeriesRefreshMetadataHandler = defineHandler({ json: RefreshSeriesDtoSchema })

export const postApiSeriesScanHandler = defineHandler({ json: RefreshSeriesDtoSchema })

export const postApiSeriesAnalyzeHandler = defineHandler({ json: RefreshSeriesDtoSchema })

export const getApiSeriesMetadataHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: SeriesMetadataDtoSchema,
})

export const postApiSeriesMetadataHandler = defineHandler({ json: UpdateSeriesMetadataDtoSchema })

export const getApiSeriesSeriesByCollectionHandler = defineHandler({
  query: v.partial(
    v.object({
      collectionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  response: v.array(SeriesDtoSchema),
})

export const postApiSeriesSeriesByIdsHandler = defineHandler({
  json: SeriesByIdsDtoSchema,
  response: v.array(SeriesDtoSchema),
})

export const getApiSeriesAgeRatingHandler = defineHandler({
  query: v.partial(
    v.object({
      ageRating: v.pipe(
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
  response: v.string(),
})

export const getApiSeriesSeriesDetailHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: SeriesDetailDtoSchema,
})

export const getApiSeriesRelatedHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      relation: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(16),
          ]),
        ),
        v.description(
          'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
        ),
      ),
    }),
  ),
  response: v.array(SeriesDtoSchema),
})

export const getApiSeriesAllRelatedHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: RelatedSeriesDtoSchema,
})

export const postApiSeriesUpdateRelatedHandler = defineHandler({
  json: UpdateRelatedSeriesDtoSchema,
})

export const getApiSeriesExternalSeriesDetailHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      aniListId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      malId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      mangaBakaId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      hardcoverId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      recommendedSeriesId: v.pipe(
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
  response: ExternalSeriesDetailDtoSchema,
})

export const getApiSeriesNextExpectedHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: NextExpectedChapterDtoSchema,
})

export const postApiSeriesMatchHandler = defineHandler({
  json: MatchSeriesDtoSchema,
  response: MatchSeriesResultDtoSchema,
})

export const postApiSeriesUpdateMatchHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      provider: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(2), v.literal(3), v.literal(4)]),
        ),
        v.description('Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup'),
      ),
    }),
  ),
  json: ExternalMetadataIdsDtoSchema,
})

export const postApiSeriesDontMatchHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dontMatch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getApiSeriesMatchInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: MatchSeriesInfoDtoSchema,
})

export const getApiSeriesSeriesWithAnnotationsHandler = defineHandler({
  response: v.array(SeriesDtoSchema),
})

export const postApiServerClearCacheHandler = defineHandler({})

export const postApiServerCleanupWantToReadHandler = defineHandler({})

export const postApiServerCleanupHandler = defineHandler({})

export const postApiServerBackupDbHandler = defineHandler({})

export const postApiServerAnalyzeFilesHandler = defineHandler({})

export const getApiServerServerInfoSlimHandler = defineHandler({
  response: ServerInfoSlimDtoSchema,
})

export const postApiServerConvertMediaHandler = defineHandler({})

export const getApiServerLogsHandler = defineHandler({})

export const postApiServerDebugExportHandler = defineHandler({})

export const getApiServerDebugExportExportIdHandler = defineHandler({
  param: v.object({ exportId: v.string() }),
})

export const getApiServerCheckForUpdatesHandler = defineHandler({})

export const getApiServerCheckUpdateHandler = defineHandler({
  query: v.object({
    forceRefresh: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: UpdateNotificationDtoSchema,
})

export const getApiServerCheckOutOfDateHandler = defineHandler({
  query: v.object({
    stableOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiServerChangelogHandler = defineHandler({
  query: v.object({
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.array(UpdateNotificationDtoSchema),
})

export const getApiServerJobsHandler = defineHandler({ response: v.array(JobDtoSchema) })

export const getApiServerActivityHandler = defineHandler({ response: ActivitySnapshotDtoSchema })

export const getApiServerMediaErrorsHandler = defineHandler({
  response: v.array(MediaErrorDtoSchema),
})

export const postApiServerMediaErrorsDismissHandler = defineHandler({
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const postApiServerMediaErrorsUndismissHandler = defineHandler({
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export const getApiServerMediaErrorsForSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.array(MediaErrorDtoSchema),
})

export const postApiServerClearMediaAlertsHandler = defineHandler({})

export const postApiServerBustKavitaplusCacheHandler = defineHandler({})

export const postApiServerSyncThemesHandler = defineHandler({})

export const getApiServerIsTaskRunningHandler = defineHandler({
  query: v.partial(v.object({ methodName: v.string(), queue: v.string() })),
  response: v.boolean(),
})

export const getApiSettingsBaseUrlHandler = defineHandler({ response: v.string() })

export const getApiSettingsHandler = defineHandler({ response: ServerSettingDtoSchema })

export const postApiSettingsHandler = defineHandler({
  json: ServerSettingDtoSchema,
  response: ServerSettingDtoSchema,
})

export const postApiSettingsResetHandler = defineHandler({ response: ServerSettingDtoSchema })

export const postApiSettingsResetIpAddressesHandler = defineHandler({
  response: ServerSettingDtoSchema,
})

export const postApiSettingsResetBaseUrlHandler = defineHandler({
  response: ServerSettingDtoSchema,
})

export const getApiSettingsIsEmailSetupHandler = defineHandler({
  query: v.object({
    forDevice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.boolean(),
})

export const getApiSettingsTaskFrequenciesHandler = defineHandler({ response: v.array(v.string()) })

export const getApiSettingsLibraryTypesHandler = defineHandler({ response: v.array(v.string()) })

export const getApiSettingsLogLevelsHandler = defineHandler({ response: v.array(v.string()) })

export const getApiSettingsOpdsEnabledHandler = defineHandler({ response: v.boolean() })

export const getApiSettingsKoboEnabledHandler = defineHandler({ response: v.boolean() })

export const getApiSettingsKepubifySupportedHandler = defineHandler({
  response: KepubifyStatusDtoSchema,
})

export const postApiSettingsKepubifyHandler = defineHandler({
  json: UpdateKepubifyDtoSchema,
  response: KepubifyStatusDtoSchema,
})

export const getApiSettingsIsValidCronHandler = defineHandler({
  query: v.partial(v.object({ cronExpression: v.string() })),
  response: v.boolean(),
})

export const postApiSettingsTestEmailUrlHandler = defineHandler({
  response: EmailTestResultDtoSchema,
})

export const getApiSettingsMetadataSettingsHandler = defineHandler({
  response: MetadataSettingsDtoSchema,
})

export const postApiSettingsMetadataSettingsHandler = defineHandler({
  json: MetadataSettingsDtoSchema,
  response: MetadataSettingsDtoSchema,
})

export const postApiSettingsRunMetadataMappingsHandler = defineHandler({
  json: RunMetadataMappingsRequestDtoSchema,
})

export const postApiSettingsImportFieldMappingsHandler = defineHandler({
  json: ImportFieldMappingsDtoSchema,
  response: FieldMappingsImportResultDtoSchema,
})

export const getApiSettingsOidcHandler = defineHandler({ response: OidcPublicConfigDtoSchema })

export const postApiSettingsResetExternalIdsHandler = defineHandler({})

export const postApiSettingsIsValidAuthorityHandler = defineHandler({
  json: AuthorityValidationDtoSchema,
  response: AuthorityValidationResultSchema,
})

export const getApiStatsServerStatsHandler = defineHandler({ response: ServerStatisticsDtoSchema })

export const getApiStatsServerCountPublicationStatusHandler = defineHandler({
  response: v.array(PublicationStatusStatCountSchema),
})

export const getApiStatsServerCountMangaFormatHandler = defineHandler({
  response: v.array(MangaFormatStatCountSchema),
})

export const getApiStatsPopularDecadesHandler = defineHandler({
  response: v.array(StatBucketDtoSchema),
})

export const getApiStatsPopularLibrariesHandler = defineHandler({
  response: v.array(LibraryDtoStatCountSchema),
})

export const getApiStatsPopularSeriesHandler = defineHandler({
  response: v.array(SeriesDtoStatCountSchema),
})

export const getApiStatsPopularReadingListHandler = defineHandler({
  response: v.array(SeriesDtoStatCountSchema),
})

export const getApiStatsPopularGenresHandler = defineHandler({
  response: v.array(GenreTagDtoStatCountSchema),
})

export const getApiStatsPopularTagsHandler = defineHandler({
  response: v.array(TagDtoStatCountSchema),
})

export const getApiStatsPopularPeopleHandler = defineHandler({
  query: v.partial(
    v.object({
      role: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
          ]),
        ),
        v.description(
          'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
        ),
      ),
    }),
  ),
  response: v.array(PersonDtoStatCountSchema),
})

export const getApiStatsMostActiveUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    }),
  ),
  response: v.array(TopReadDtoSchema),
})

export const getApiStatsServerFileBreakdownHandler = defineHandler({
  response: v.array(FileExtensionBreakdownDtoSchema),
})

export const getApiStatsServerFileExtensionHandler = defineHandler({
  query: v.partial(v.object({ fileExtension: v.string() })),
})

export const getApiStatsReadingCountsHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: v.array(DateTimeStatCountWithFormatSchema),
})

export const getApiStatsDayBreakdownHandler = defineHandler({
  query: v.object({
    userId: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.array(DayOfWeekStatCountSchema),
})

export const getApiStatsPagesPerYearHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: v.array(Int32StatCountSchema),
})

export const getApiStatsWordsPerYearHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: v.array(Int32StatCountSchema),
})

export const getApiStatsFilesAddedOverTimeHandler = defineHandler({
  response: v.array(DateTimeStatCountWithFormatSchema),
})

export const getApiStatsDeviceClientTypeHandler = defineHandler({
  response: DeviceClientBreakdownDtoSchema,
})

export const getApiStatsDeviceDeviceTypeHandler = defineHandler({ response: StringStatCountSchema })

export const getApiStatsReadingActivityHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      year: v.pipe(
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
  response: v.record(v.string(), ReadingActivityGraphEntryDtoSchema),
})

export const getApiStatsReadingPaceHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      booksOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ReadingPaceDtoSchema,
})

export const getApiStatsGenreBreakdownHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: StringBreakDownDtoSchema,
})

export const getApiStatsTagBreakdownHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: StringBreakDownDtoSchema,
})

export const getApiStatsPageSpreadHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: SpreadStatsDtoSchema,
})

export const getApiStatsWordSpreadHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: SpreadStatsDtoSchema,
})

export const getApiStatsFavoriteAuthorsHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: MostReadAuthorsDtoSchema,
})

export const getApiStatsAvgTimeByHourHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: ReadTimeByHourDtoSchema,
})

export const getApiStatsReadsByMonthHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: v.array(YearMonthGroupingDtoStatCountSchema),
})

export const getApiStatsTotalReadsHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiStatsUserStatsHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      userId: v.pipe(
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
  response: ProfileStatBarDtoSchema,
})

export const getApiStatsUserReadHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: UserReadStatisticsSchema,
})

export const getApiStatsReadingHistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      StartDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      TimeZoneId: v.string(),
      EndDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Libraries: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  response: v.array(ReadingHistoryItemDtoSchema),
})

export const getApiStatsReadingHistorySeriesSeriesIdHandler = defineHandler({
  param: v.object({
    seriesId: v.pipe(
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
  query: v.partial(
    v.object({
      tzId: v.string(),
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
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
  response: v.array(ReadingHistoryItemDtoSchema),
})

export const getApiStreamDashboardHandler = defineHandler({
  query: v.object({
    visibleOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(DashboardStreamDtoSchema),
})

export const getApiStreamSidenavHandler = defineHandler({
  query: v.object({
    visibleOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(SideNavStreamDtoSchema),
})

export const getApiStreamExternalSourcesHandler = defineHandler({
  response: v.array(ExternalSourceDtoSchema),
})

export const postApiStreamCreateExternalSourceHandler = defineHandler({
  json: ExternalSourceDtoSchema,
  response: ExternalSourceDtoSchema,
})

export const postApiStreamUpdateExternalSourceHandler = defineHandler({
  json: ExternalSourceDtoSchema,
  response: ExternalSourceDtoSchema,
})

export const postApiStreamExternalSourceExistsHandler = defineHandler({
  json: ExternalSourceDtoSchema,
  response: v.boolean(),
})

export const deleteApiStreamDeleteExternalSourceHandler = defineHandler({
  query: v.partial(
    v.object({
      externalSourceId: v.pipe(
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
})

export const postApiStreamAddDashboardStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      smartFilterId: v.pipe(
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
  response: DashboardStreamDtoSchema,
})

export const postApiStreamUpdateDashboardStreamHandler = defineHandler({
  json: DashboardStreamDtoSchema,
})

export const postApiStreamUpdateDashboardPositionHandler = defineHandler({
  json: UpdateStreamPositionDtoSchema,
})

export const postApiStreamAddSidenavStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      smartFilterId: v.pipe(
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
  response: SideNavStreamDtoSchema,
})

export const postApiStreamAddSidenavStreamFromExternalSourceHandler = defineHandler({
  query: v.partial(
    v.object({
      externalSourceId: v.pipe(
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
  response: SideNavStreamDtoSchema,
})

export const postApiStreamUpdateSidenavStreamHandler = defineHandler({
  json: SideNavStreamDtoSchema,
})

export const postApiStreamUpdateSidenavPositionHandler = defineHandler({
  json: UpdateStreamPositionDtoSchema,
})

export const postApiStreamBulkSidenavStreamVisibilityHandler = defineHandler({
  json: BulkUpdateSideNavStreamVisibilityDtoSchema,
})

export const deleteApiStreamSmartFilterSideNavStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      sideNavStreamId: v.pipe(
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
})

export const deleteApiStreamSmartFilterDashboardStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      dashboardStreamId: v.pipe(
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
})

export const getApiTachiyomiLatestChapterHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: TachiyomiChapterDtoSchema,
})

export const postApiTachiyomiMarkChapterUntilAsReadHandler = defineHandler({
  query: v.object({
    seriesId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    chapterNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    generateReadingSessions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.boolean(),
})

export const getApiThemeHandler = defineHandler({ response: v.array(SiteThemeDtoSchema) })

export const deleteApiThemeHandler = defineHandler({
  query: v.partial(
    v.object({
      themeId: v.pipe(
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
  response: v.array(DownloadableSiteThemeDtoSchema),
})

export const postApiThemeUpdateDefaultHandler = defineHandler({ json: UpdateDefaultThemeDtoSchema })

export const getApiThemeDownloadContentHandler = defineHandler({
  query: v.partial(
    v.object({
      themeId: v.pipe(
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
  response: v.string(),
})

export const getApiThemeBrowseHandler = defineHandler({
  response: v.array(DownloadableSiteThemeDtoSchema),
})

export const postApiThemeDownloadThemeHandler = defineHandler({
  json: DownloadableSiteThemeDtoSchema,
  response: SiteThemeDtoSchema,
})

export const postApiThemeUploadThemeHandler = defineHandler({
  form: v.partial(v.object({ formFile: v.pipe(v.file(), v.description('')) })),
  response: SiteThemeDtoSchema,
})

export const postApiUploadUploadByUrlHandler = defineHandler({
  json: UploadUrlDtoSchema,
  response: v.string(),
})

export const postApiUploadUploadChapterCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      chapterId: v.pipe(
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
  response: v.string(),
})

export const postApiUploadUploadVolumeCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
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
  response: v.string(),
})

export const postApiUploadUploadSeriesCoverHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.string(),
})

export const postApiUploadUploadByFileHandler = defineHandler({
  form: v.partial(v.object({ file: v.pipe(v.file(), v.description('The image file to stage')) })),
  response: v.string(),
})

export const postApiUploadSeriesHandler = defineHandler({ json: UploadCoverFileDtoSchema })

export const postApiUploadCollectionHandler = defineHandler({ json: UploadCoverFileDtoSchema })

export const postApiUploadReadingListHandler = defineHandler({ json: UploadCoverFileDtoSchema })

export const postApiUploadChapterHandler = defineHandler({ json: UploadCoverFileDtoSchema })

export const postApiUploadVolumeHandler = defineHandler({ json: UploadCoverFileDtoSchema })

export const postApiUploadLibraryHandler = defineHandler({ json: UploadCoverFileDtoSchema })

export const postApiUploadPersonHandler = defineHandler({ json: UploadCoverFileDtoSchema })

export const postApiUploadUserHandler = defineHandler({ json: UploadCoverFileDtoSchema })

export const deleteApiUsersDeleteUserHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
})

export const getApiUsersHandler = defineHandler({
  query: v.object({
    includePending: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(MemberDtoSchema),
})

export const getApiUsersProfileInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: MemberInfoDtoSchema,
})

export const getApiUsersHasProfileSharedHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(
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
  response: v.boolean(),
})

export const getApiUsersHasReadingProgressHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: v.boolean(),
})

export const getApiUsersHasLibraryAccessHandler = defineHandler({
  query: v.partial(
    v.object({
      libraryId: v.pipe(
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
  response: v.boolean(),
})

export const postApiUsersUpdatePreferencesHandler = defineHandler({
  json: UserPreferencesDtoSchema,
  response: UserPreferencesDtoSchema,
})

export const getApiUsersGetPreferencesHandler = defineHandler({
  response: UserPreferencesDtoSchema,
})

export const getApiUsersKoboSyncPointsHandler = defineHandler({
  response: v.array(KoboSyncPointDtoSchema),
})

export const deleteApiUsersKoboSyncPointHandler = defineHandler({
  query: v.partial(
    v.object({
      syncPointId: v.pipe(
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
})

export const postApiUsersKoboSyncPointUndoRemoveBooksHandler = defineHandler({
  json: UndoKoboRemoveBookDtoSchema,
})

export const getApiUsersNamesHandler = defineHandler({ response: v.array(v.string()) })

export const getApiUsersTokensHandler = defineHandler({ response: v.array(UserTokenInfoDtoSchema) })

export const getApiVolumeHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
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
  response: VolumeDtoSchema,
})

export const deleteApiVolumeHandler = defineHandler({
  query: v.partial(
    v.object({
      volumeId: v.pipe(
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
  response: v.boolean(),
})

export const postApiVolumeUpdateHandler = defineHandler({
  json: UpdateVolumeDtoSchema,
  response: VolumeDtoSchema,
})

export const postApiVolumeMultipleHandler = defineHandler({
  json: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  response: v.boolean(),
})

export const postApiWantToReadV2Handler = defineHandler({
  query: v.partial(
    v.object({
      PageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      userId: v.pipe(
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
  json: SeriesFilterV2DtoSchema,
  response: v.array(SeriesDtoSchema),
})

export const getApiWantToReadHandler = defineHandler({
  query: v.partial(
    v.object({
      seriesId: v.pipe(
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
  response: v.boolean(),
})

export const postApiWantToReadAddSeriesHandler = defineHandler({ json: UpdateWantToReadDtoSchema })

export const postApiWantToReadRemoveSeriesHandler = defineHandler({
  json: UpdateWantToReadDtoSchema,
})

export const getKoboApiKeyV1InitializationHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
})

export const getKoboApiKeyV1LibrarySyncHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
})

export const getKoboApiKeyV1LibraryBookIdMetadataHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1LibraryBookIdStateHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const putKoboApiKeyV1LibraryBookIdStateHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1LibraryBookIdFileEpubHandler = defineHandler({
  param: v.object({
    bookId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    apiKey: v.string(),
  }),
  query: v.object({
    convert: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpgHandler =
  defineHandler({
    param: v.object({
      thumbnailId: v.string(),
      width: v.string(),
      height: v.string(),
      isGreyScale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      apiKey: v.string(),
    }),
  })

export const getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpgHandler =
  defineHandler({
    param: v.object({
      thumbnailId: v.string(),
      width: v.string(),
      height: v.string(),
      quality: v.string(),
      isGreyScale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      apiKey: v.string(),
    }),
  })

export const postKoboApiKeyV1LibraryBookIdHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const deleteKoboApiKeyV1LibraryBookIdHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1ProductsBookIdReviewsHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const putKoboApiKeyV1ProductsBookIdReviewsHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1ProductsBookIdRecommendationsHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1ProductsBooksBookIdHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1ProductsBookIdNextreadHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1ProductsBooksSeriesBookIdHandler = defineHandler({
  param: v.object({ bookId: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1ProductsBookIdsPricesHandler = defineHandler({
  param: v.object({ bookIds: v.string(), apiKey: v.string() }),
})

export const getKoboApiKeyV1UserReviewsHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
  query: v.partial(
    v.object({
      ProductIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getKoboApiKeyV1UserWishlistHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
})

export const getKoboApiKeyV1AnalyticsGettestsHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
})

export const postKoboApiKeyV1AnalyticsGettestsHandler = defineHandler({
  param: v.object({ apiKey: v.string() }),
})

export const getOidcLoginHandler = defineHandler({
  query: v.object({ returnUrl: v.optional(v.string(), '/') }),
})

export const getOidcLogoutHandler = defineHandler({})
