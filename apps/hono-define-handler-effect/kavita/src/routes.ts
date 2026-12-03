import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ALMediaTitleSchema = Schema.StructWithRest(
  Schema.Struct({
    englishTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    romajiTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nativeTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preferredTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['englishTitle', 'romajiTitle', 'nativeTitle', 'preferredTitle'].includes(key),
    ),
  ),
)

export type ALMediaTitle = Schema.Schema.Type<typeof ALMediaTitleSchema>

export const MessageEventPrioritySchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
})

export type MessageEventPriority = Schema.Schema.Type<typeof MessageEventPrioritySchema>

export const SignalRMessageDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.optionalKey(Schema.Unknown),
    name: Schema.NullOr(Schema.String),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    progress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    priority: Schema.optionalKey(MessageEventPrioritySchema),
    code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    correlationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'body',
        'name',
        'title',
        'subTitle',
        'eventType',
        'progress',
        'eventTimeUtc',
        'priority',
        'code',
        'correlationId',
      ].includes(key),
    ),
  ),
)

export type SignalRMessageDto = Schema.Schema.Type<typeof SignalRMessageDtoSchema>

export const ScheduledScanDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    jobId: Schema.NullOr(Schema.String),
    libraryId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    runAtUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['jobId', 'libraryId', 'seriesId', 'runAtUtc'].includes(key)),
  ),
)

export type ScheduledScanDto = Schema.Schema.Type<typeof ScheduledScanDtoSchema>

export const ScheduledFolderScanDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraryId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    fromFolderWatcher: Schema.optionalKey(Schema.Boolean),
    runAtUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    folders: Schema.NullOr(Schema.Array(Schema.String)),
    folderCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['libraryId', 'fromFolderWatcher', 'runAtUtc', 'folders', 'folderCount'].includes(key),
    ),
  ),
)

export type ScheduledFolderScanDto = Schema.Schema.Type<typeof ScheduledFolderScanDtoSchema>

export const UpcomingTaskDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    taskId: Schema.NullOr(Schema.String),
    cron: Schema.NullOr(Schema.String),
    nextRunUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['taskId', 'cron', 'nextRunUtc'].includes(key)),
  ),
)

export type UpcomingTaskDto = Schema.Schema.Type<typeof UpcomingTaskDtoSchema>

export const MediaErrorReasonSchema = Schema.Literals([
  0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13,
]).annotate({
  description:
    'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
})

export type MediaErrorReason = Schema.Schema.Type<typeof MediaErrorReasonSchema>

export const ScanIssueSummaryItemDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    filePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(MediaErrorReasonSchema),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['filePath', 'reason', 'seriesId', 'seriesName'].includes(key),
    ),
  ),
)

export type ScanIssueSummaryItemDto = Schema.Schema.Type<typeof ScanIssueSummaryItemDtoSchema>

export const LibraryScanEndedEventBodyDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesAdded: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesRemoved: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesFailed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chaptersAdded: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chaptersUpdated: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chaptersRemoved: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    problemFiles: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    newProblemFiles: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    recentProblemFiles: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ScanIssueSummaryItemDtoSchema)),
    ),
    endsJob: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'libraryId',
        'libraryName',
        'seriesAdded',
        'seriesRemoved',
        'seriesFailed',
        'chaptersAdded',
        'chaptersUpdated',
        'chaptersRemoved',
        'problemFiles',
        'newProblemFiles',
        'recentProblemFiles',
        'endsJob',
      ].includes(key),
    ),
  ),
)

export type LibraryScanEndedEventBodyDto = Schema.Schema.Type<
  typeof LibraryScanEndedEventBodyDtoSchema
>

export const RecentJobDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    correlationId: Schema.NullOr(Schema.String),
    startedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    steps: Schema.optionalKey(Schema.NullOr(Schema.Array(SignalRMessageDtoSchema))),
    completed: Schema.optionalKey(Schema.Boolean),
    scanSummaries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LibraryScanEndedEventBodyDtoSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['correlationId', 'startedUtc', 'endedUtc', 'steps', 'completed', 'scanSummaries'].includes(
        key,
      ),
    ),
  ),
)

export type RecentJobDto = Schema.Schema.Type<typeof RecentJobDtoSchema>

export const ActivitySnapshotDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    bootId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    startedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    running: Schema.optionalKey(Schema.NullOr(Schema.Array(SignalRMessageDtoSchema))),
    scheduled: Schema.optionalKey(Schema.NullOr(Schema.Array(ScheduledScanDtoSchema))),
    scheduledTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    scheduledFolderScans: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ScheduledFolderScanDtoSchema)),
    ),
    upcoming: Schema.optionalKey(Schema.NullOr(Schema.Array(UpcomingTaskDtoSchema))),
    recentJobs: Schema.optionalKey(Schema.NullOr(Schema.Array(RecentJobDtoSchema))),
    recentEntries: Schema.optionalKey(Schema.NullOr(Schema.Array(SignalRMessageDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bootId',
        'startedUtc',
        'running',
        'scheduled',
        'scheduledTotal',
        'scheduledFolderScans',
        'upcoming',
        'recentJobs',
        'recentEntries',
      ].includes(key),
    ),
  ),
)

export type ActivitySnapshotDto = Schema.Schema.Type<typeof ActivitySnapshotDtoSchema>

export const AgeRatingSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, -1,
]).annotate({
  description:
    'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
})

export type AgeRating = Schema.Schema.Type<typeof AgeRatingSchema>

export const AgeRatingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(AgeRatingSchema),
    title: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'title'].includes(key))),
)

export type AgeRatingDto = Schema.Schema.Type<typeof AgeRatingDtoSchema>

export const AgeRestrictionDtoSchema = Schema.StructWithRest(
  Schema.Struct({ ageRating: AgeRatingSchema, includeUnknowns: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ageRating', 'includeUnknowns'].includes(key)),
  ),
)

export type AgeRestrictionDto = Schema.Schema.Type<typeof AgeRestrictionDtoSchema>

export const AnnotationDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    xPath: Schema.NullOr(Schema.String),
    endingXPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    selectedText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commentHtml: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commentPlainText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    context: Schema.optionalKey(Schema.NullOr(Schema.String)),
    highlightCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    containsSpoiler: Schema.optionalKey(Schema.Boolean),
    pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    selectedSlotIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    likes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    libraryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chapterId: Schema.Number.check(Schema.isInt32()),
    volumeId: Schema.Number.check(Schema.isInt32()),
    seriesId: Schema.Number.check(Schema.isInt32()),
    libraryId: Schema.Number.check(Schema.isInt32()),
    ownerUserId: Schema.Number.check(Schema.isInt32()),
    ownerUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ageRating: Schema.optionalKey(AgeRatingSchema),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'xPath',
        'endingXPath',
        'selectedText',
        'comment',
        'commentHtml',
        'commentPlainText',
        'chapterTitle',
        'context',
        'highlightCount',
        'containsSpoiler',
        'pageNumber',
        'selectedSlotIndex',
        'likes',
        'seriesName',
        'libraryName',
        'chapterId',
        'volumeId',
        'seriesId',
        'libraryId',
        'ownerUserId',
        'ownerUsername',
        'ageRating',
        'createdUtc',
        'lastModifiedUtc',
      ].includes(key),
    ),
  ),
)

export type AnnotationDto = Schema.Schema.Type<typeof AnnotationDtoSchema>

export const FilterComparisonSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
]).annotate({
  description:
    'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
})

export type FilterComparison = Schema.Schema.Type<typeof FilterComparisonSchema>

export const AnnotationFilterFieldSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9]).annotate({
  description:
    'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
})

export type AnnotationFilterField = Schema.Schema.Type<typeof AnnotationFilterFieldSchema>

export const AnnotationFilterStatementDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comparison: Schema.optionalKey(FilterComparisonSchema),
    field: Schema.optionalKey(AnnotationFilterFieldSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comparison', 'field', 'value'].includes(key)),
  ),
)

export type AnnotationFilterStatementDto = Schema.Schema.Type<
  typeof AnnotationFilterStatementDtoSchema
>

export const FilterCombinationSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Or\n- `1` — And',
})

export type FilterCombination = Schema.Schema.Type<typeof FilterCombinationSchema>

export const AnnotationSortFieldSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description: 'Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color',
})

export type AnnotationSortField = Schema.Schema.Type<typeof AnnotationSortFieldSchema>

export const AnnotationSortOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sortField: Schema.optionalKey(AnnotationSortFieldSchema),
    isAscending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sortField', 'isAscending'].includes(key)),
  ),
)

export type AnnotationSortOptionDto = Schema.Schema.Type<typeof AnnotationSortOptionDtoSchema>

export const FilterEntityTypeSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description:
    'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
})

export type FilterEntityType = Schema.Schema.Type<typeof FilterEntityTypeSchema>

export const AnnotationFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statements: Schema.optionalKey(Schema.NullOr(Schema.Array(AnnotationFilterStatementDtoSchema))),
    combination: Schema.optionalKey(FilterCombinationSchema),
    sortOptions: Schema.optionalKey(AnnotationSortOptionDtoSchema),
    entityType: Schema.optionalKey(FilterEntityTypeSchema),
    limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'statements', 'combination', 'sortOptions', 'entityType', 'limitTo'].includes(
        key,
      ),
    ),
  ),
)

export type AnnotationFilterDto = Schema.Schema.Type<typeof AnnotationFilterDtoSchema>

export const KavitaPlusApiNameSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8]).annotate({
  description:
    'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
})

export type KavitaPlusApiName = Schema.Schema.Type<typeof KavitaPlusApiNameSchema>

export const DailyBucketDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['date', 'count'].includes(key))),
)

export type DailyBucketDto = Schema.Schema.Type<typeof DailyBucketDtoSchema>

export const ApiUsageDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    apiName: Schema.optionalKey(KavitaPlusApiNameSchema),
    lifetimeCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    last30DaysCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    dailyBuckets: Schema.optionalKey(Schema.NullOr(Schema.Array(DailyBucketDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['apiName', 'lifetimeCount', 'last30DaysCount', 'dailyBuckets'].includes(key),
    ),
  ),
)

export type ApiUsageDto = Schema.Schema.Type<typeof ApiUsageDtoSchema>

export const ScrobbleProviderSchema = Schema.Literals([0, 1, 2, 4, 5, 6]).annotate({
  description:
    'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
})

export type ScrobbleProvider = Schema.Schema.Type<typeof ScrobbleProviderSchema>

export const AppUserCollectionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    promoted: Schema.optionalKey(Schema.Boolean),
    ageRating: Schema.optionalKey(AgeRatingSchema),
    itemCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastSyncUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    source: Schema.optionalKey(ScrobbleProviderSchema),
    sourceUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalSourceCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    missingSeriesFromSource: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'title',
        'summary',
        'promoted',
        'ageRating',
        'itemCount',
        'owner',
        'lastSyncUtc',
        'source',
        'sourceUrl',
        'totalSourceCount',
        'missingSeriesFromSource',
        'hasCoverImage',
        'coverImageLocked',
      ].includes(key),
    ),
  ),
)

export type AppUserCollectionDto = Schema.Schema.Type<typeof AppUserCollectionDtoSchema>

export const AppUserKoboSyncPreferencesSchema = Schema.StructWithRest(
  Schema.Struct({
    syncItemLimit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(25),
        Schema.isLessThanOrEqualTo(100),
      ),
    ),
    forwardToKoboStore: Schema.optionalKey(Schema.Boolean),
    librarySyncEnabled: Schema.optionalKey(Schema.Boolean),
    syncLibraries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    readingListSyncEnabled: Schema.optionalKey(Schema.Boolean),
    syncReadingLists: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    collectionSyncEnabled: Schema.optionalKey(Schema.Boolean),
    syncCollections: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    managedCollection: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hasManagedCollection: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'syncItemLimit',
        'forwardToKoboStore',
        'librarySyncEnabled',
        'syncLibraries',
        'readingListSyncEnabled',
        'syncReadingLists',
        'collectionSyncEnabled',
        'syncCollections',
        'managedCollection',
        'hasManagedCollection',
      ].includes(key),
    ),
  ),
)

export type AppUserKoboSyncPreferences = Schema.Schema.Type<typeof AppUserKoboSyncPreferencesSchema>

export const AppUserOpdsPreferencesSchema = Schema.StructWithRest(
  Schema.Struct({
    embedProgressIndicator: Schema.optionalKey(Schema.Boolean),
    includeContinueFrom: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['embedProgressIndicator', 'includeContinueFrom'].includes(key),
    ),
  ),
)

export type AppUserOpdsPreferences = Schema.Schema.Type<typeof AppUserOpdsPreferencesSchema>

export const AppUserSocialPreferencesSchema = Schema.StructWithRest(
  Schema.Struct({
    shareReviews: Schema.optionalKey(Schema.Boolean),
    shareAnnotations: Schema.optionalKey(Schema.Boolean),
    viewOtherAnnotations: Schema.optionalKey(Schema.Boolean),
    socialLibraries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    socialMaxAgeRating: Schema.optionalKey(AgeRatingSchema),
    socialIncludeUnknowns: Schema.optionalKey(Schema.Boolean),
    shareProfile: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'shareReviews',
        'shareAnnotations',
        'viewOtherAnnotations',
        'socialLibraries',
        'socialMaxAgeRating',
        'socialIncludeUnknowns',
        'shareProfile',
      ].includes(key),
    ),
  ),
)

export type AppUserSocialPreferences = Schema.Schema.Type<typeof AppUserSocialPreferencesSchema>

export const AuditLogMatchExternalIdsParamsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    malId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    mangaBakaId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    mangaBakaEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cbrId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hardcoverId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['aniListId', 'malId', 'mangaBakaId', 'mangaBakaEditionId', 'cbrId', 'hardcoverId'].includes(
        key,
      ),
    ),
  ),
)

export type AuditLogMatchExternalIdsParamsDto = Schema.Schema.Type<
  typeof AuditLogMatchExternalIdsParamsDtoSchema
>

export const AuditStatusSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info',
})

export type AuditStatus = Schema.Schema.Type<typeof AuditStatusSchema>

export const AuditSubjectTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5]).annotate({
  description:
    'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
})

export type AuditSubjectType = Schema.Schema.Type<typeof AuditSubjectTypeSchema>

export const AuthKeyProviderSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — User\n- `1` — System',
})

export type AuthKeyProvider = Schema.Schema.Type<typeof AuthKeyProviderSchema>

export const AuthKeyDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    key: Schema.NullOr(Schema.String),
    name: Schema.NullOr(Schema.String),
    createdAtUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    expiresAtUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastAccessedAtUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    provider: Schema.optionalKey(AuthKeyProviderSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'key',
        'name',
        'createdAtUtc',
        'expiresAtUtc',
        'lastAccessedAtUtc',
        'provider',
      ].includes(key),
    ),
  ),
)

export type AuthKeyDto = Schema.Schema.Type<typeof AuthKeyDtoSchema>

export const AuthKeyExpiresAtDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    expiresAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['expiresAt'].includes(key))),
)

export type AuthKeyExpiresAtDto = Schema.Schema.Type<typeof AuthKeyExpiresAtDtoSchema>

export const AuthenticationTypeSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
})

export type AuthenticationType = Schema.Schema.Type<typeof AuthenticationTypeSchema>

export const AuthorChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['libraryId', 'seriesId', 'chapterId', 'title'].includes(key),
    ),
  ),
)

export type AuthorChapterDto = Schema.Schema.Type<typeof AuthorChapterDtoSchema>

export const AuthorityValidationDtoSchema = Schema.StructWithRest(
  Schema.Struct({ authority: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['authority'].includes(key))),
)

export type AuthorityValidationDto = Schema.Schema.Type<typeof AuthorityValidationDtoSchema>

export const AuthorityValidationResultSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
})

export type AuthorityValidationResult = Schema.Schema.Type<typeof AuthorityValidationResultSchema>

type BookChapterItemType = {
  title?: string | null
  part?: string | null
  page?: number
  children?: readonly BookChapterItemType[] | null
}

export const BookChapterItemSchema: Schema.Codec<BookChapterItemType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      title: Schema.optionalKey(Schema.NullOr(Schema.String)),
      part: Schema.optionalKey(Schema.NullOr(Schema.String)),
      page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      children: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => BookChapterItemSchema))),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['title', 'part', 'page', 'children'].includes(key)),
    ),
  )

export type BookChapterItem = Schema.Schema.Type<typeof BookChapterItemSchema>

export const MangaFormatSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
})

export type MangaFormat = Schema.Schema.Type<typeof MangaFormatSchema>

export const PublicationStatusSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
})

export type PublicationStatus = Schema.Schema.Type<typeof PublicationStatusSchema>

export const BookInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    bookTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesFormat: Schema.optionalKey(MangaFormatSchema),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chapterNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    volumeNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isSpecial: Schema.optionalKey(Schema.Boolean),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesPublicationStatus: Schema.optionalKey(PublicationStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bookTitle',
        'seriesId',
        'volumeId',
        'seriesFormat',
        'seriesName',
        'chapterNumber',
        'volumeNumber',
        'libraryId',
        'pages',
        'isSpecial',
        'chapterTitle',
        'seriesPublicationStatus',
      ].includes(key),
    ),
  ),
)

export type BookInfoDto = Schema.Schema.Type<typeof BookInfoDtoSchema>

export const BookPageLayoutModeSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)',
})

export type BookPageLayoutMode = Schema.Schema.Type<typeof BookPageLayoutModeSchema>

export const MetadataProviderSchema = Schema.Literals([2, 3, 4]).annotate({
  description: 'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
})

export type MetadataProvider = Schema.Schema.Type<typeof MetadataProviderSchema>

export const SeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originalName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    lastChapterAdded: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastChapterAddedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userRating: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    hasUserRated: Schema.optionalKey(Schema.Boolean),
    totalReads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    latestReadDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    format: Schema.optionalKey(MangaFormatSchema),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sortNameLocked: Schema.optionalKey(Schema.Boolean),
    localizedNameLocked: Schema.optionalKey(Schema.Boolean),
    nameLocked: Schema.optionalKey(Schema.Boolean),
    wordCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    avgHoursToRead: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    folderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lowestFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastFolderScanned: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
    dontMatch: Schema.optionalKey(Schema.Boolean),
    isBlacklisted: Schema.optionalKey(Schema.Boolean),
    isStandAlone: Schema.optionalKey(Schema.Boolean),
    metadataProviderOverride: Schema.optionalKey(MetadataProviderSchema),
    aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    malId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    hardcoverId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metronId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mangaBakaEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cbrId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'originalName',
        'localizedName',
        'sortName',
        'pages',
        'coverImageLocked',
        'lastChapterAdded',
        'lastChapterAddedUtc',
        'userRating',
        'hasUserRated',
        'totalReads',
        'pagesRead',
        'latestReadDate',
        'format',
        'created',
        'sortNameLocked',
        'localizedNameLocked',
        'nameLocked',
        'wordCount',
        'libraryId',
        'libraryName',
        'minHoursToRead',
        'maxHoursToRead',
        'avgHoursToRead',
        'folderPath',
        'lowestFolderPath',
        'lastFolderScanned',
        'hasCoverImage',
        'dontMatch',
        'isBlacklisted',
        'isStandAlone',
        'metadataProviderOverride',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'mangaBakaEditionId',
        'cbrId',
      ].includes(key),
    ),
  ),
)

export type SeriesDto = Schema.Schema.Type<typeof SeriesDtoSchema>

export const BookmarkDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    page: Schema.Number.check(Schema.isInt32()),
    volumeId: Schema.Number.check(Schema.isInt32()),
    seriesId: Schema.Number.check(Schema.isInt32()),
    chapterId: Schema.Number.check(Schema.isInt32()),
    imageOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    xPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    series: Schema.optionalKey(SeriesDtoSchema),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'page',
        'volumeId',
        'seriesId',
        'chapterId',
        'imageOffset',
        'xPath',
        'series',
        'chapterTitle',
      ].includes(key),
    ),
  ),
)

export type BookmarkDto = Schema.Schema.Type<typeof BookmarkDtoSchema>

export const LibraryTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5]).annotate({
  description:
    'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
})

export type LibraryType = Schema.Schema.Type<typeof LibraryTypeSchema>

export const FileDimensionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isWide: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['width', 'height', 'pageNumber', 'fileName', 'isWide'].includes(key),
    ),
  ),
)

export type FileDimensionDto = Schema.Schema.Type<typeof FileDimensionDtoSchema>

export const BookmarkInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesFormat: Schema.optionalKey(MangaFormatSchema),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageDimensions: Schema.optionalKey(Schema.NullOr(Schema.Array(FileDimensionDtoSchema))),
    doublePairs: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'seriesName',
        'seriesFormat',
        'seriesId',
        'libraryId',
        'libraryType',
        'pages',
        'pageDimensions',
        'doublePairs',
      ].includes(key),
    ),
  ),
)

export type BookmarkInfoDto = Schema.Schema.Type<typeof BookmarkInfoDtoSchema>

export const BookmarkSearchResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'libraryId',
        'volumeId',
        'seriesId',
        'chapterId',
        'seriesName',
        'localizedSeriesName',
      ].includes(key),
    ),
  ),
)

export type BookmarkSearchResultDto = Schema.Schema.Type<typeof BookmarkSearchResultDtoSchema>

export const BreakPointSchema = Schema.Literals([0, 768, 1280, 1440]).annotate({
  description: 'Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop',
})

export type BreakPoint = Schema.Schema.Type<typeof BreakPointSchema>

export const BrowseGenreDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
    seriesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'title', 'seriesCount', 'chapterCount'].includes(key)),
  ),
)

export type BrowseGenreDto = Schema.Schema.Type<typeof BrowseGenreDtoSchema>

export const PersonRoleSchema = Schema.Literals([
  3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
]).annotate({
  description:
    'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
})

export type PersonRole = Schema.Schema.Type<typeof PersonRoleSchema>

export const BrowsePersonDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.NullOr(Schema.String),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    aliases: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    malId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    roles: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonRoleSchema))),
    seriesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'hasCoverImage',
        'coverImageLocked',
        'aliases',
        'description',
        'asin',
        'aniListId',
        'malId',
        'hardcoverId',
        'webLinks',
        'roles',
        'seriesCount',
        'chapterCount',
      ].includes(key),
    ),
  ),
)

export type BrowsePersonDto = Schema.Schema.Type<typeof BrowsePersonDtoSchema>

export const BrowseTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
    seriesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'title', 'seriesCount', 'chapterCount'].includes(key)),
  ),
)

export type BrowseTagDto = Schema.Schema.Type<typeof BrowseTagDtoSchema>

export const BulkActionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    force: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids', 'force'].includes(key))),
)

export type BulkActionDto = Schema.Schema.Type<typeof BulkActionDtoSchema>

export const BulkChapterSizeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['chapterIds'].includes(key))),
)

export type BulkChapterSizeRequest = Schema.Schema.Type<typeof BulkChapterSizeRequestSchema>

export const BulkReadingListSizeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    readingListIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['readingListIds'].includes(key))),
)

export type BulkReadingListSizeRequest = Schema.Schema.Type<typeof BulkReadingListSizeRequestSchema>

export const BulkRemoveBookmarkForSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
)

export type BulkRemoveBookmarkForSeriesDto = Schema.Schema.Type<
  typeof BulkRemoveBookmarkForSeriesDtoSchema
>

export const BulkSeriesSizeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
)

export type BulkSeriesSizeRequest = Schema.Schema.Type<typeof BulkSeriesSizeRequestSchema>

export const BulkSetSeriesProfilesSchema = Schema.StructWithRest(
  Schema.Struct({
    profileIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['profileIds', 'seriesIds'].includes(key)),
  ),
)

export type BulkSetSeriesProfiles = Schema.Schema.Type<typeof BulkSetSeriesProfilesSchema>

export const BulkUpdateSideNavStreamVisibilityDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    visibility: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ids', 'visibility'].includes(key)),
  ),
)

export type BulkUpdateSideNavStreamVisibilityDto = Schema.Schema.Type<
  typeof BulkUpdateSideNavStreamVisibilityDtoSchema
>

export const BulkVolumeSizeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    volumeIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['volumeIds'].includes(key))),
)

export type BulkVolumeSizeRequest = Schema.Schema.Type<typeof BulkVolumeSizeRequestSchema>

export const CancelKavitaPlusLicenseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.NullOr(Schema.String),
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'comment'].includes(key)),
  ),
)

export type CancelKavitaPlusLicenseDto = Schema.Schema.Type<typeof CancelKavitaPlusLicenseDtoSchema>

export const CblImportReasonSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).annotate({
  description:
    'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
})

export type CblImportReason = Schema.Schema.Type<typeof CblImportReasonSchema>

export const CblMatchTierSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, -1]).annotate({
  description:
    'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
})

export type CblMatchTier = Schema.Schema.Type<typeof CblMatchTierSchema>

export const CblSeriesCandidateSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['seriesId', 'libraryId', 'seriesName'].includes(key)),
  ),
)

export type CblSeriesCandidate = Schema.Schema.Type<typeof CblSeriesCandidateSchema>

export const CblBookResultSchema = Schema.StructWithRest(
  Schema.Struct({
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    series: Schema.optionalKey(Schema.NullOr(Schema.String)),
    volume: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(Schema.NullOr(Schema.String)),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readingListName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(CblImportReasonSchema),
    matchTier: Schema.optionalKey(CblMatchTierSchema),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    matchedSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    chapterNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    candidates: Schema.optionalKey(Schema.NullOr(Schema.Array(CblSeriesCandidateSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'order',
        'series',
        'volume',
        'number',
        'libraryId',
        'seriesId',
        'readingListName',
        'reason',
        'matchTier',
        'chapterId',
        'chapterTitle',
        'matchedSeriesName',
        'libraryType',
        'chapterNumber',
        'candidates',
      ].includes(key),
    ),
  ),
)

export type CblBookResult = Schema.Schema.Type<typeof CblBookResultSchema>

export const CblItemDecisionSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['seriesId', 'volumeId', 'chapterId'].includes(key)),
  ),
)

export type CblItemDecision = Schema.Schema.Type<typeof CblItemDecisionSchema>

export const CblImportDecisionsSchema = Schema.StructWithRest(
  Schema.Struct({
    itemResolutions: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, CblItemDecisionSchema)),
    ),
    saveAsRemapRules: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['itemResolutions', 'saveAsRemapRules'].includes(key)),
  ),
)

export type CblImportDecisions = Schema.Schema.Type<typeof CblImportDecisionsSchema>

export const ReadingListProviderSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url',
})

export type ReadingListProvider = Schema.Schema.Type<typeof ReadingListProviderSchema>

export const CblFinalizeRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    decisions: Schema.optionalKey(CblImportDecisionsSchema),
    provider: Schema.optionalKey(ReadingListProviderSchema),
    repoPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sha: Schema.optionalKey(Schema.NullOr(Schema.String)),
    promote: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['fileName', 'decisions', 'provider', 'repoPath', 'downloadUrl', 'sha', 'promote'].includes(
        key,
      ),
    ),
  ),
)

export type CblFinalizeRequestDto = Schema.Schema.Type<typeof CblFinalizeRequestDtoSchema>

export const CblImportResultSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success',
})

export type CblImportResult = Schema.Schema.Type<typeof CblImportResultSchema>

export const CblImportSummaryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    cblName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(CblBookResultSchema))),
    success: Schema.optionalKey(CblImportResultSchema),
    successfulInserts: Schema.optionalKey(Schema.NullOr(Schema.Array(CblBookResultSchema))),
    isUpdate: Schema.optionalKey(Schema.Boolean),
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cblName',
        'fileName',
        'results',
        'success',
        'successfulInserts',
        'isUpdate',
        'readingListId',
      ].includes(key),
    ),
  ),
)

export type CblImportSummaryDto = Schema.Schema.Type<typeof CblImportSummaryDtoSchema>

export const CblReValidateRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({ fileName: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['fileName'].includes(key))))

export type CblReValidateRequestDto = Schema.Schema.Type<typeof CblReValidateRequestDtoSchema>

export const CblRemapRuleKindSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter',
})

export type CblRemapRuleKind = Schema.Schema.Type<typeof CblRemapRuleKindSchema>

export const CblRepoItemDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isDirectory: Schema.optionalKey(Schema.Boolean),
    sha: Schema.optionalKey(Schema.NullOr(Schema.String)),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    existingReadingListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    alreadySynced: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'path',
        'isDirectory',
        'sha',
        'size',
        'downloadUrl',
        'existingReadingListId',
        'alreadySynced',
      ].includes(key),
    ),
  ),
)

export type CblRepoItemDto = Schema.Schema.Type<typeof CblRepoItemDtoSchema>

export const GithubRateLimitDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    resetsAtUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    isLow: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isExhausted: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['remaining', 'limit', 'resetsAtUtc', 'isLow', 'isExhausted'].includes(key),
    ),
  ),
)

export type GithubRateLimitDto = Schema.Schema.Type<typeof GithubRateLimitDtoSchema>

export const CblRepoBrowseResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(CblRepoItemDtoSchema))),
    rateLimit: Schema.optionalKey(GithubRateLimitDtoSchema),
    fromCache: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'rateLimit', 'fromCache'].includes(key)),
  ),
)

export type CblRepoBrowseResultDto = Schema.Schema.Type<typeof CblRepoBrowseResultDtoSchema>

export const CblRepoImportRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({ items: Schema.optionalKey(Schema.NullOr(Schema.Array(CblRepoItemDtoSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))

export type CblRepoImportRequestDto = Schema.Schema.Type<typeof CblRepoImportRequestDtoSchema>

export const CblSavedFileDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    provider: Schema.optionalKey(ReadingListProviderSchema),
    repoPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sha: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'fileName', 'provider', 'repoPath', 'downloadUrl', 'sha'].includes(key),
    ),
  ),
)

export type CblSavedFileDto = Schema.Schema.Type<typeof CblSavedFileDtoSchema>

export const ChangeEmailOnLicenseDtoSchema = Schema.StructWithRest(
  Schema.Struct({ oldEmail: Schema.NullOr(Schema.String), newEmail: Schema.NullOr(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['oldEmail', 'newEmail'].includes(key)),
  ),
)

export type ChangeEmailOnLicenseDto = Schema.Schema.Type<typeof ChangeEmailOnLicenseDtoSchema>

export const RatingAuthoritySchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — User\n- `1` — Critic',
})

export type RatingAuthority = Schema.Schema.Type<typeof RatingAuthoritySchema>

export const UserReviewDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    tagline: Schema.optionalKey(Schema.NullOr(Schema.String)),
    body: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bodyJustText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalVotes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rating: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    rawBody: Schema.optionalKey(Schema.NullOr(Schema.String)),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    siteUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isExternal: Schema.optionalKey(Schema.Boolean),
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    authority: Schema.optionalKey(RatingAuthoritySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'tagline',
        'body',
        'bodyJustText',
        'seriesId',
        'chapterId',
        'libraryId',
        'username',
        'userId',
        'totalVotes',
        'rating',
        'rawBody',
        'score',
        'siteUrl',
        'isExternal',
        'provider',
        'authority',
      ].includes(key),
    ),
  ),
)

export type UserReviewDto = Schema.Schema.Type<typeof UserReviewDtoSchema>

export const RatingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    averageScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    authority: Schema.optionalKey(RatingAuthoritySchema),
    providerUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['averageScore', 'provider', 'authority', 'providerUrl'].includes(key),
    ),
  ),
)

export type RatingDto = Schema.Schema.Type<typeof RatingDtoSchema>

export const ChapterDetailPlusDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    rating: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    hasBeenRated: Schema.optionalKey(Schema.Boolean),
    reviews: Schema.optionalKey(Schema.NullOr(Schema.Array(UserReviewDtoSchema))),
    ratings: Schema.optionalKey(Schema.NullOr(Schema.Array(RatingDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['rating', 'hasBeenRated', 'reviews', 'ratings'].includes(key),
    ),
  ),
)

export type ChapterDetailPlusDto = Schema.Schema.Type<typeof ChapterDetailPlusDtoSchema>

export const MangaFileDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    filePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bytes: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    format: Schema.optionalKey(MangaFormatSchema),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    extension: Schema.optionalKey(Schema.NullOr(Schema.String)),
    koreaderHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'filePath',
        'pages',
        'bytes',
        'format',
        'created',
        'extension',
        'koreaderHash',
      ].includes(key),
    ),
  ),
)

export type MangaFileDto = Schema.Schema.Type<typeof MangaFileDtoSchema>

export const PersonDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.NullOr(Schema.String),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    aliases: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    malId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    roles: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonRoleSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'hasCoverImage',
        'coverImageLocked',
        'aliases',
        'description',
        'asin',
        'aniListId',
        'malId',
        'hardcoverId',
        'webLinks',
        'roles',
      ].includes(key),
    ),
  ),
)

export type PersonDto = Schema.Schema.Type<typeof PersonDtoSchema>

export const GenreTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'title'].includes(key))),
)

export type GenreTagDto = Schema.Schema.Type<typeof GenreTagDtoSchema>

export const TagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'title'].includes(key))),
)

export type TagDto = Schema.Schema.Type<typeof TagDtoSchema>

export const ChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    range: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    minNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    maxNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    sortOrder: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isSpecial: Schema.optionalKey(Schema.Boolean),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(MangaFileDtoSchema))),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalReads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastReadingProgressUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastReadingProgress: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    titleName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ageRating: Schema.optionalKey(AgeRatingSchema),
    wordCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    volumeTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    avgHoursToRead: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isbn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    writers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    coverArtists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    publishers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    characters: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    pencillers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    inkers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    imprints: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    colorists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    letterers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    editors: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    translators: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    teams: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    locations: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(GenreTagDtoSchema))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagDtoSchema))),
    publicationStatus: Schema.optionalKey(PublicationStatusSchema),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    languageLocked: Schema.optionalKey(Schema.Boolean),
    summaryLocked: Schema.optionalKey(Schema.Boolean),
    ageRatingLocked: Schema.optionalKey(Schema.Boolean),
    publicationStatusLocked: Schema.optionalKey(Schema.Boolean),
    genresLocked: Schema.optionalKey(Schema.Boolean),
    tagsLocked: Schema.optionalKey(Schema.Boolean),
    writerLocked: Schema.optionalKey(Schema.Boolean),
    characterLocked: Schema.optionalKey(Schema.Boolean),
    coloristLocked: Schema.optionalKey(Schema.Boolean),
    editorLocked: Schema.optionalKey(Schema.Boolean),
    inkerLocked: Schema.optionalKey(Schema.Boolean),
    imprintLocked: Schema.optionalKey(Schema.Boolean),
    lettererLocked: Schema.optionalKey(Schema.Boolean),
    pencillerLocked: Schema.optionalKey(Schema.Boolean),
    publisherLocked: Schema.optionalKey(Schema.Boolean),
    translatorLocked: Schema.optionalKey(Schema.Boolean),
    teamLocked: Schema.optionalKey(Schema.Boolean),
    locationLocked: Schema.optionalKey(Schema.Boolean),
    coverArtistLocked: Schema.optionalKey(Schema.Boolean),
    releaseDateLocked: Schema.optionalKey(Schema.Boolean),
    titleNameLocked: Schema.optionalKey(Schema.Boolean),
    sortOrderLocked: Schema.optionalKey(Schema.Boolean),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
    format: Schema.optionalKey(MangaFormatSchema),
    aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    malId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    hardcoverId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metronId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cbrId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'range',
        'number',
        'minNumber',
        'maxNumber',
        'sortOrder',
        'pages',
        'isSpecial',
        'title',
        'files',
        'pagesRead',
        'totalReads',
        'lastReadingProgressUtc',
        'lastReadingProgress',
        'coverImageLocked',
        'volumeId',
        'createdUtc',
        'lastModifiedUtc',
        'created',
        'releaseDate',
        'titleName',
        'summary',
        'ageRating',
        'wordCount',
        'volumeTitle',
        'minHoursToRead',
        'maxHoursToRead',
        'avgHoursToRead',
        'webLinks',
        'isbn',
        'writers',
        'coverArtists',
        'publishers',
        'characters',
        'pencillers',
        'inkers',
        'imprints',
        'colorists',
        'letterers',
        'editors',
        'translators',
        'teams',
        'locations',
        'genres',
        'tags',
        'publicationStatus',
        'language',
        'count',
        'totalCount',
        'languageLocked',
        'summaryLocked',
        'ageRatingLocked',
        'publicationStatusLocked',
        'genresLocked',
        'tagsLocked',
        'writerLocked',
        'characterLocked',
        'coloristLocked',
        'editorLocked',
        'inkerLocked',
        'imprintLocked',
        'lettererLocked',
        'pencillerLocked',
        'publisherLocked',
        'translatorLocked',
        'teamLocked',
        'locationLocked',
        'coverArtistLocked',
        'releaseDateLocked',
        'titleNameLocked',
        'sortOrderLocked',
        'hasCoverImage',
        'format',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'cbrId',
      ].includes(key),
    ),
  ),
)

export type ChapterDto = Schema.Schema.Type<typeof ChapterDtoSchema>

export const ChapterInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    volumeNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesFormat: Schema.optionalKey(MangaFormatSchema),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isSpecial: Schema.optionalKey(Schema.Boolean),
    subtitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesTotalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesTotalPagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesPublicationStatus: Schema.optionalKey(PublicationStatusSchema),
    pageDimensions: Schema.optionalKey(Schema.NullOr(Schema.Array(FileDimensionDtoSchema))),
    doublePairs: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chapterNumber',
        'volumeNumber',
        'volumeId',
        'seriesName',
        'seriesFormat',
        'seriesId',
        'libraryId',
        'libraryType',
        'chapterTitle',
        'pages',
        'fileName',
        'isSpecial',
        'subtitle',
        'title',
        'seriesTotalPages',
        'seriesTotalPagesRead',
        'seriesPublicationStatus',
        'pageDimensions',
        'doublePairs',
      ].includes(key),
    ),
  ),
)

export type ChapterInfoDto = Schema.Schema.Type<typeof ChapterInfoDtoSchema>

export const ChapterRestoreInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    removedAtUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['chapterId', 'seriesId', 'seriesTitle', 'title', 'removedAtUtc'].includes(key),
    ),
  ),
)

export type ChapterRestoreInfoDto = Schema.Schema.Type<typeof ChapterRestoreInfoDtoSchema>

export const CharacterRoleSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background',
})

export type CharacterRole = Schema.Schema.Type<typeof CharacterRoleSchema>

export const CheckForFilesInFolderRootsDtoSchema = Schema.StructWithRest(
  Schema.Struct({ roots: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['roots'].includes(key))))

export type CheckForFilesInFolderRootsDto = Schema.Schema.Type<
  typeof CheckForFilesInFolderRootsDtoSchema
>

export const ClientDeviceTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
  description:
    'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
})

export type ClientDeviceType = Schema.Schema.Type<typeof ClientDeviceTypeSchema>

export const ClientDevicePlatformSchema = Schema.Literals([0, 1, 2, 3, 4, 5]).annotate({
  description:
    'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
})

export type ClientDevicePlatform = Schema.Schema.Type<typeof ClientDevicePlatformSchema>

export const ClientInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    userAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ipAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authType: Schema.optionalKey(AuthenticationTypeSchema),
    clientType: Schema.optionalKey(ClientDeviceTypeSchema),
    appVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    browser: Schema.optionalKey(Schema.NullOr(Schema.String)),
    browserVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    platform: Schema.optionalKey(ClientDevicePlatformSchema),
    deviceType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    screenWidth: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    screenHeight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    orientation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'userAgent',
        'ipAddress',
        'authType',
        'clientType',
        'appVersion',
        'browser',
        'browserVersion',
        'platform',
        'deviceType',
        'screenWidth',
        'screenHeight',
        'orientation',
      ].includes(key),
    ),
  ),
)

export type ClientInfoDto = Schema.Schema.Type<typeof ClientInfoDtoSchema>

export const ClientDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    friendlyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uiFingerprint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    currentClientInfo: Schema.optionalKey(ClientInfoDtoSchema),
    firstSeenUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastSeenUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ownerUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ownerUserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'friendlyName',
        'uiFingerprint',
        'currentClientInfo',
        'firstSeenUtc',
        'lastSeenUtc',
        'ownerUsername',
        'ownerUserId',
      ].includes(key),
    ),
  ),
)

export type ClientDeviceDto = Schema.Schema.Type<typeof ClientDeviceDtoSchema>

export const ClientDeviceTypeStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(ClientDeviceTypeSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type ClientDeviceTypeStatCount = Schema.Schema.Type<typeof ClientDeviceTypeStatCountSchema>

export const CollectionTagBulkAddDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    collectionTagId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    collectionTagTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['collectionTagId', 'collectionTagTitle', 'seriesIds'].includes(key),
    ),
  ),
)

export type CollectionTagBulkAddDto = Schema.Schema.Type<typeof CollectionTagBulkAddDtoSchema>

export const ColorScapeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    primary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    secondary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['primary', 'secondary'].includes(key)),
  ),
)

export type ColorScapeDto = Schema.Schema.Type<typeof ColorScapeDtoSchema>

export const ConfirmEmailDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    token: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'token', 'password', 'username'].includes(key)),
  ),
)

export type ConfirmEmailDto = Schema.Schema.Type<typeof ConfirmEmailDtoSchema>

export const ConfirmEmailUpdateDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    token: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['email', 'token'].includes(key))),
)

export type ConfirmEmailUpdateDto = Schema.Schema.Type<typeof ConfirmEmailUpdateDtoSchema>

export const ConfirmMigrationEmailDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    token: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['email', 'token'].includes(key))),
)

export type ConfirmMigrationEmailDto = Schema.Schema.Type<typeof ConfirmMigrationEmailDtoSchema>

export const ConfirmPasswordResetDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    token: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'token', 'password'].includes(key)),
  ),
)

export type ConfirmPasswordResetDto = Schema.Schema.Type<typeof ConfirmPasswordResetDtoSchema>

export const ConflictResolutionSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace',
})

export type ConflictResolution = Schema.Schema.Type<typeof ConflictResolutionSchema>

export const CopySettingsFromLibraryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sourceLibraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    targetLibraryIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    includeType: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['sourceLibraryId', 'targetLibraryIds', 'includeType'].includes(key),
    ),
  ),
)

export type CopySettingsFromLibraryDto = Schema.Schema.Type<typeof CopySettingsFromLibraryDtoSchema>

export const CoverImageSizeSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description: 'Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge',
})

export type CoverImageSize = Schema.Schema.Type<typeof CoverImageSizeSchema>

export const EmailDevicePlatformSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description: 'Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo',
})

export type EmailDevicePlatform = Schema.Schema.Type<typeof EmailDevicePlatformSchema>

export const CreateEmailDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    platform: EmailDevicePlatformSchema,
    emailAddress: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'platform', 'emailAddress'].includes(key)),
  ),
)

export type CreateEmailDeviceDto = Schema.Schema.Type<typeof CreateEmailDeviceDtoSchema>

export const CreatePersonalToCDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterId: Schema.Number.check(Schema.isInt32()),
    volumeId: Schema.Number.check(Schema.isInt32()),
    seriesId: Schema.Number.check(Schema.isInt32()),
    libraryId: Schema.Number.check(Schema.isInt32()),
    pageNumber: Schema.Number.check(Schema.isInt32()),
    title: Schema.NullOr(Schema.String),
    bookScrollId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    selectedText: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chapterId',
        'volumeId',
        'seriesId',
        'libraryId',
        'pageNumber',
        'title',
        'bookScrollId',
        'selectedText',
      ].includes(key),
    ),
  ),
)

export type CreatePersonalToCDto = Schema.Schema.Type<typeof CreatePersonalToCDtoSchema>

export const CreateReadingListDtoSchema = Schema.StructWithRest(
  Schema.Struct({ title: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['title'].includes(key))))

export type CreateReadingListDto = Schema.Schema.Type<typeof CreateReadingListDtoSchema>

export const CreateRemapRuleDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    cblSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cblVolume: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cblNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    volumeId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cblSeriesName', 'seriesId', 'cblVolume', 'cblNumber', 'volumeId', 'chapterId'].includes(
        key,
      ),
    ),
  ),
)

export type CreateRemapRuleDto = Schema.Schema.Type<typeof CreateRemapRuleDtoSchema>

export const DashboardStreamTypeSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
})

export type DashboardStreamType = Schema.Schema.Type<typeof DashboardStreamTypeSchema>

export const DashboardStreamDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.NullOr(Schema.String),
    isProvided: Schema.optionalKey(Schema.Boolean),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    smartFilterEncoded: Schema.optionalKey(Schema.NullOr(Schema.String)),
    smartFilterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    streamType: Schema.optionalKey(DashboardStreamTypeSchema),
    visible: Schema.optionalKey(Schema.Boolean),
    entityType: Schema.optionalKey(FilterEntityTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'isProvided',
        'order',
        'smartFilterEncoded',
        'smartFilterId',
        'streamType',
        'visible',
        'entityType',
      ].includes(key),
    ),
  ),
)

export type DashboardStreamDto = Schema.Schema.Type<typeof DashboardStreamDtoSchema>

export const DateTimeStatCountWithFormatSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    format: Schema.optionalKey(MangaFormatSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['value', 'count', 'format'].includes(key)),
  ),
)

export type DateTimeStatCountWithFormat = Schema.Schema.Type<
  typeof DateTimeStatCountWithFormatSchema
>

export const DayOfWeekSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6]).annotate({
  description:
    'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
})

export type DayOfWeek = Schema.Schema.Type<typeof DayOfWeekSchema>

export const DayOfWeekStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(DayOfWeekSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type DayOfWeekStatCount = Schema.Schema.Type<typeof DayOfWeekStatCountSchema>

export const DecodeFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({ encodedFilter: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['encodedFilter'].includes(key))),
)

export type DecodeFilterDto = Schema.Schema.Type<typeof DecodeFilterDtoSchema>

export const DeleteChaptersDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['chapterIds'].includes(key))),
)

export type DeleteChaptersDto = Schema.Schema.Type<typeof DeleteChaptersDtoSchema>

export const DeleteCollectionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({ collectionIds: Schema.Array(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['collectionIds'].includes(key))),
)

export type DeleteCollectionsDto = Schema.Schema.Type<typeof DeleteCollectionsDtoSchema>

export const DeleteReadingListsDtoSchema = Schema.StructWithRest(
  Schema.Struct({ readingListIds: Schema.Array(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['readingListIds'].includes(key))),
)

export type DeleteReadingListsDto = Schema.Schema.Type<typeof DeleteReadingListsDtoSchema>

export const DeleteSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
)

export type DeleteSeriesDto = Schema.Schema.Type<typeof DeleteSeriesDtoSchema>

export const DeviceClientBreakdownDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(ClientDeviceTypeStatCountSchema))),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['records', 'totalCount'].includes(key)),
  ),
)

export type DeviceClientBreakdownDto = Schema.Schema.Type<typeof DeviceClientBreakdownDtoSchema>

export const DirectoryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fullPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'fullPath'].includes(key)),
  ),
)

export type DirectoryDto = Schema.Schema.Type<typeof DirectoryDtoSchema>

export const DownloadBookmarkDtoSchema = Schema.StructWithRest(
  Schema.Struct({ bookmarks: Schema.Array(BookmarkDtoSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['bookmarks'].includes(key))),
)

export type DownloadBookmarkDto = Schema.Schema.Type<typeof DownloadBookmarkDtoSchema>

export const DownloadableSiteThemeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cssUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cssFile: Schema.optionalKey(Schema.NullOr(Schema.String)),
    previewUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    alreadyDownloaded: Schema.optionalKey(Schema.Boolean),
    sha: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    author: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastCompatibleVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isCompatible: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'cssUrl',
        'cssFile',
        'previewUrls',
        'alreadyDownloaded',
        'sha',
        'path',
        'author',
        'lastCompatibleVersion',
        'isCompatible',
        'description',
      ].includes(key),
    ),
  ),
)

export type DownloadableSiteThemeDto = Schema.Schema.Type<typeof DownloadableSiteThemeDtoSchema>

export const EditionEntryTypeSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other',
})

export type EditionEntryType = Schema.Schema.Type<typeof EditionEntryTypeSchema>

export const EmailDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    platform: Schema.optionalKey(EmailDevicePlatformSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'emailAddress', 'platform'].includes(key)),
  ),
)

export type EmailDeviceDto = Schema.Schema.Type<typeof EmailDeviceDtoSchema>

export const EmailHistoryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    sent: Schema.optionalKey(Schema.Boolean),
    sendDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    emailTemplate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    toUserName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'sent', 'sendDate', 'emailTemplate', 'errorMessage', 'toUserName'].includes(key),
    ),
  ),
)

export type EmailHistoryDto = Schema.Schema.Type<typeof EmailHistoryDtoSchema>

export const EmailTestResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    successful: Schema.optionalKey(Schema.Boolean),
    errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['successful', 'errorMessage', 'emailAddress'].includes(key)),
  ),
)

export type EmailTestResultDto = Schema.Schema.Type<typeof EmailTestResultDtoSchema>

export const EncodeFormatSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description: 'Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG',
})

export type EncodeFormat = Schema.Schema.Type<typeof EncodeFormatSchema>

export const FontProviderSchema = Schema.Literals([1, 2]).annotate({
  description: 'Members:\n- `1` — System\n- `2` — User',
})

export type FontProvider = Schema.Schema.Type<typeof FontProviderSchema>

export const EpubFontDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    provider: Schema.optionalKey(FontProviderSchema),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    style: Schema.optionalKey(Schema.NullOr(Schema.String)),
    weight: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'family', 'name', 'provider', 'fileName', 'style', 'weight'].includes(key),
    ),
  ),
)

export type EpubFontDto = Schema.Schema.Type<typeof EpubFontDtoSchema>

export const ExternalChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    issueNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    criticRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    userRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    writers: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    artists: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
    coverImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    issueUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mangaBakaWorkId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    criticReviews: Schema.optionalKey(Schema.NullOr(Schema.Array(UserReviewDtoSchema))),
    userReviews: Schema.optionalKey(Schema.NullOr(Schema.Array(UserReviewDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'title',
        'issueNumber',
        'criticRating',
        'userRating',
        'summary',
        'writers',
        'artists',
        'releaseDate',
        'publisher',
        'coverImageUrl',
        'issueUrl',
        'hardcoverId',
        'mangaBakaWorkId',
        'criticReviews',
        'userReviews',
      ].includes(key),
    ),
  ),
)

export type ExternalChapterDto = Schema.Schema.Type<typeof ExternalChapterDtoSchema>

export const ExternalCoverImageTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8]).annotate({
  description:
    'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
})

export type ExternalCoverImageType = Schema.Schema.Type<typeof ExternalCoverImageTypeSchema>

export const ExternalCoverResponseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.NullOr(Schema.String),
    type: Schema.optionalKey(ExternalCoverImageTypeSchema),
    number: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['url', 'type', 'number', 'language'].includes(key)),
  ),
)

export type ExternalCoverResponseDto = Schema.Schema.Type<typeof ExternalCoverResponseDtoSchema>

export const ExternalEditionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.NullOr(Schema.String),
    title: Schema.NullOr(Schema.String),
    format: Schema.NullOr(Schema.String),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(EditionEntryTypeSchema),
    mainCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'title',
        'format',
        'language',
        'publisher',
        'type',
        'mainCount',
        'totalCount',
      ].includes(key),
    ),
  ),
)

export type ExternalEditionDto = Schema.Schema.Type<typeof ExternalEditionDtoSchema>

export const PlusMediaFormatSchema = Schema.Literals([1, 2, 3, 4, 5]).annotate({
  description:
    'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
})

export type PlusMediaFormat = Schema.Schema.Type<typeof PlusMediaFormatSchema>

export const ExternalMetadataIdsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    malId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mangabakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mangaBakaEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    isStandAlone: Schema.optionalKey(Schema.Boolean),
    cbrId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    plusMediaFormat: Schema.optionalKey(PlusMediaFormatSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'malId',
        'aniListId',
        'mangabakaId',
        'mangaBakaEditionId',
        'hardcoverId',
        'isStandAlone',
        'cbrId',
        'seriesName',
        'localizedSeriesName',
        'plusMediaFormat',
      ].includes(key),
    ),
  ),
)

export type ExternalMetadataIdsDto = Schema.Schema.Type<typeof ExternalMetadataIdsDtoSchema>

export const LocalizedTitleDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isPrimary: Schema.optionalKey(Schema.Boolean),
    isOfficial: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['title', 'isPrimary', 'isOfficial'].includes(key)),
  ),
)

export type LocalizedTitleDto = Schema.Schema.Type<typeof LocalizedTitleDtoSchema>

export const SeriesStaffDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.NullOr(Schema.String),
    firstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.NullOr(Schema.String),
    role: Schema.NullOr(Schema.String),
    imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'firstName',
        'lastName',
        'url',
        'role',
        'imageUrl',
        'gender',
        'description',
      ].includes(key),
    ),
  ),
)

export type SeriesStaffDto = Schema.Schema.Type<typeof SeriesStaffDtoSchema>

export const TagWeightSchema = Schema.Literals([1, 2, 3, 4, 5]).annotate({
  description:
    'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
})

export type TagWeight = Schema.Schema.Type<typeof TagWeightSchema>

export const MetadataTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    rank: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ readOnly: true }),
    ),
    isGeneralSpoiler: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isMediaSpoiler: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isAdult: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    tagWeight: Schema.optionalKey(TagWeightSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'description',
        'rank',
        'isGeneralSpoiler',
        'isMediaSpoiler',
        'isAdult',
        'tagWeight',
      ].includes(key),
    ),
  ),
)

export type MetadataTagDto = Schema.Schema.Type<typeof MetadataTagDtoSchema>

export const RelationKindSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16,
]).annotate({
  description:
    'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
})

export type RelationKind = Schema.Schema.Type<typeof RelationKindSchema>

export const SeriesCharacterSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.NullOr(Schema.String),
    url: Schema.NullOr(Schema.String),
    imageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    role: Schema.optionalKey(CharacterRoleSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'description', 'url', 'imageUrl', 'role'].includes(key),
    ),
  ),
)

export type SeriesCharacter = Schema.Schema.Type<typeof SeriesCharacterSchema>

type ExternalSeriesDetailDtoType = {
  name?: string | null
  titles?: Schema.Schema.Type<typeof ALMediaTitleSchema>
  localizedTitles?: {
    [key: string]: readonly Schema.Schema.Type<typeof LocalizedTitleDtoSchema>[]
  } | null
  aniListId?: number | null
  malId?: number | null
  cbrId?: number | null
  hardcoverId?: number | null
  isStandAlone?: boolean
  mangabakaId?: number | null
  synonyms?: readonly string[] | null
  plusMediaFormat?: Schema.Schema.Type<typeof PlusMediaFormatSchema>
  siteUrl?: string | null
  coverUrl?: string | null
  genres?: readonly string[] | null
  staff?: readonly Schema.Schema.Type<typeof SeriesStaffDtoSchema>[] | null
  tags?: readonly Schema.Schema.Type<typeof MetadataTagDtoSchema>[] | null
  summary?: string | null
  ageRating?: Schema.Schema.Type<typeof AgeRatingSchema>
  ageRatingRaw?: string | null
  provider?: Schema.Schema.Type<typeof ScrobbleProviderSchema>
  startDate?: string | null
  endDate?: string | null
  averageScore?: number
  chapters?: number
  volumes?: number
  relations?: readonly Schema.Schema.Type<typeof SeriesRelationshipSchema>[] | null
  characters?: readonly Schema.Schema.Type<typeof SeriesCharacterSchema>[] | null
  ratings?: readonly Schema.Schema.Type<typeof RatingDtoSchema>[] | null
  publisher?: string | null
  chapterDtos?: readonly Schema.Schema.Type<typeof ExternalChapterDtoSchema>[] | null
  editions?: readonly Schema.Schema.Type<typeof ExternalEditionDtoSchema>[] | null
}

export const ExternalSeriesDetailDtoSchema: Schema.Codec<ExternalSeriesDetailDtoType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      titles: Schema.optionalKey(ALMediaTitleSchema),
      localizedTitles: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.Array(LocalizedTitleDtoSchema))),
      ),
      aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      malId: Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
      cbrId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      isStandAlone: Schema.optionalKey(Schema.Boolean),
      mangabakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      synonyms: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      plusMediaFormat: Schema.optionalKey(PlusMediaFormatSchema),
      siteUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      coverUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
      genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
      staff: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesStaffDtoSchema))),
      tags: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataTagDtoSchema))),
      summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
      ageRating: Schema.optionalKey(AgeRatingSchema),
      ageRatingRaw: Schema.optionalKey(Schema.NullOr(Schema.String)),
      provider: Schema.optionalKey(ScrobbleProviderSchema),
      startDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      averageScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      chapters: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      volumes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      relations: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => SeriesRelationshipSchema))),
      ),
      characters: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesCharacterSchema))),
      ratings: Schema.optionalKey(Schema.NullOr(Schema.Array(RatingDtoSchema))),
      publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
      chapterDtos: Schema.optionalKey(Schema.NullOr(Schema.Array(ExternalChapterDtoSchema))),
      editions: Schema.optionalKey(Schema.NullOr(Schema.Array(ExternalEditionDtoSchema))),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'titles',
          'localizedTitles',
          'aniListId',
          'malId',
          'cbrId',
          'hardcoverId',
          'isStandAlone',
          'mangabakaId',
          'synonyms',
          'plusMediaFormat',
          'siteUrl',
          'coverUrl',
          'genres',
          'staff',
          'tags',
          'summary',
          'ageRating',
          'ageRatingRaw',
          'provider',
          'startDate',
          'endDate',
          'averageScore',
          'chapters',
          'volumes',
          'relations',
          'characters',
          'ratings',
          'publisher',
          'chapterDtos',
          'editions',
        ].includes(key),
      ),
    ),
  )

export type ExternalSeriesDetailDto = Schema.Schema.Type<typeof ExternalSeriesDetailDtoSchema>

type SeriesRelationshipType = {
  aniListId?: number
  malId?: number | null
  mangabakaId?: number | null
  seriesName?: Schema.Schema.Type<typeof ALMediaTitleSchema>
  relation?: Schema.Schema.Type<typeof RelationKindSchema>
  provider?: Schema.Schema.Type<typeof ScrobbleProviderSchema>
  format?: Schema.Schema.Type<typeof PlusMediaFormatSchema>
  series?: Schema.Schema.Type<typeof ExternalSeriesDetailDtoSchema>
  metadataProvider?: Schema.Schema.Type<typeof MetadataProviderSchema>
}

export const SeriesRelationshipSchema: Schema.Codec<SeriesRelationshipType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      malId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      mangabakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
      seriesName: Schema.optionalKey(ALMediaTitleSchema),
      relation: Schema.optionalKey(RelationKindSchema),
      provider: Schema.optionalKey(ScrobbleProviderSchema),
      format: Schema.optionalKey(PlusMediaFormatSchema),
      series: Schema.optionalKey(Schema.suspend(() => ExternalSeriesDetailDtoSchema)),
      metadataProvider: Schema.optionalKey(MetadataProviderSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'aniListId',
          'malId',
          'mangabakaId',
          'seriesName',
          'relation',
          'provider',
          'format',
          'series',
          'metadataProvider',
        ].includes(key),
      ),
    ),
  )

export type SeriesRelationship = Schema.Schema.Type<typeof SeriesRelationshipSchema>

export const RecommendationSourceSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized',
})

export type RecommendationSource = Schema.Schema.Type<typeof RecommendationSourceSchema>

export const ExternalSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.NullOr(Schema.String),
    coverUrl: Schema.NullOr(Schema.String),
    url: Schema.NullOr(Schema.String),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mangaBakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    malId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    metadataProvider: Schema.optionalKey(MetadataProviderSchema),
    recommendationSource: Schema.optionalKey(RecommendationSourceSchema),
    ageRating: Schema.optionalKey(AgeRatingSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'name',
        'coverUrl',
        'url',
        'summary',
        'aniListId',
        'mangaBakaId',
        'malId',
        'hardcoverId',
        'provider',
        'metadataProvider',
        'recommendationSource',
        'ageRating',
      ].includes(key),
    ),
  ),
)

export type ExternalSeriesDto = Schema.Schema.Type<typeof ExternalSeriesDtoSchema>

export const ExternalSeriesMatchDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    series: Schema.optionalKey(ExternalSeriesDetailDtoSchema),
    matchRating: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['series', 'matchRating'].includes(key)),
  ),
)

export type ExternalSeriesMatchDto = Schema.Schema.Type<typeof ExternalSeriesMatchDtoSchema>

export const ExternalSourceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()),
    name: Schema.NullOr(Schema.String),
    host: Schema.NullOr(Schema.String),
    apiKey: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'host', 'apiKey'].includes(key)),
  ),
)

export type ExternalSourceDto = Schema.Schema.Type<typeof ExternalSourceDtoSchema>

export const MetadataFieldTypeSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Genre\n- `1` — Tag',
})

export type MetadataFieldType = Schema.Schema.Type<typeof MetadataFieldTypeSchema>

export const MetadataFieldMappingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sourceType: Schema.optionalKey(MetadataFieldTypeSchema),
    destinationType: Schema.optionalKey(MetadataFieldTypeSchema),
    sourceValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
    destinationValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
    excludeFromSource: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'sourceType',
        'destinationType',
        'sourceValue',
        'destinationValue',
        'excludeFromSource',
      ].includes(key),
    ),
  ),
)

export type MetadataFieldMappingDto = Schema.Schema.Type<typeof MetadataFieldMappingDtoSchema>

export const FieldMappingsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    blacklist: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    whitelist: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ageRatingMappings: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, AgeRatingSchema)),
    ),
    fieldMappings: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataFieldMappingDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['blacklist', 'whitelist', 'ageRatingMappings', 'fieldMappings'].includes(key),
    ),
  ),
)

export type FieldMappingsDto = Schema.Schema.Type<typeof FieldMappingsDtoSchema>

export const SeriesNameLanguageDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'localizedName'].includes(key)),
  ),
)

export type SeriesNameLanguageDto = Schema.Schema.Type<typeof SeriesNameLanguageDtoSchema>

export const MetadataSettingFieldSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 20, 21, 22, 23, 24, 25, 40,
]).annotate({
  description:
    'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
})

export type MetadataSettingField = Schema.Schema.Type<typeof MetadataSettingFieldSchema>

export const MetadataSettingsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    blacklist: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    whitelist: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ageRatingMappings: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, AgeRatingSchema)),
    ),
    fieldMappings: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataFieldMappingDtoSchema))),
    enabled: Schema.optionalKey(Schema.Boolean),
    enableExtendedMetadataProcessing: Schema.optionalKey(Schema.Boolean),
    enableSummary: Schema.optionalKey(Schema.Boolean),
    enablePublicationStatus: Schema.optionalKey(Schema.Boolean),
    enableAgeRating: Schema.optionalKey(Schema.Boolean),
    enableRelationships: Schema.optionalKey(Schema.Boolean),
    enablePeople: Schema.optionalKey(Schema.Boolean),
    enableStartDate: Schema.optionalKey(Schema.Boolean),
    enableLocalizedName: Schema.optionalKey(Schema.Boolean),
    enableName: Schema.optionalKey(Schema.Boolean),
    enableCoverImage: Schema.optionalKey(Schema.Boolean),
    enableChapterSummary: Schema.optionalKey(Schema.Boolean),
    enableChapterReleaseDate: Schema.optionalKey(Schema.Boolean),
    enableChapterTitle: Schema.optionalKey(Schema.Boolean),
    enableChapterPublisher: Schema.optionalKey(Schema.Boolean),
    enableChapterCoverImage: Schema.optionalKey(Schema.Boolean),
    enableVolumeCoverImage: Schema.optionalKey(Schema.Boolean),
    enableGenres: Schema.optionalKey(Schema.Boolean),
    enableTags: Schema.optionalKey(Schema.Boolean),
    firstLastPeopleNaming: Schema.optionalKey(Schema.Boolean),
    externalAgeRatingMappings: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, AgeRatingSchema)),
    ),
    globalLanguageTitleSettings: Schema.optionalKey(SeriesNameLanguageDtoSchema),
    libraryLanguageTitleOverrides: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, SeriesNameLanguageDtoSchema)),
    ),
    overrides: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataSettingFieldSchema))),
    personRoles: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonRoleSchema))),
    filterAboveWeight: Schema.optionalKey(TagWeightSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'blacklist',
        'whitelist',
        'ageRatingMappings',
        'fieldMappings',
        'enabled',
        'enableExtendedMetadataProcessing',
        'enableSummary',
        'enablePublicationStatus',
        'enableAgeRating',
        'enableRelationships',
        'enablePeople',
        'enableStartDate',
        'enableLocalizedName',
        'enableName',
        'enableCoverImage',
        'enableChapterSummary',
        'enableChapterReleaseDate',
        'enableChapterTitle',
        'enableChapterPublisher',
        'enableChapterCoverImage',
        'enableVolumeCoverImage',
        'enableGenres',
        'enableTags',
        'firstLastPeopleNaming',
        'externalAgeRatingMappings',
        'globalLanguageTitleSettings',
        'libraryLanguageTitleOverrides',
        'overrides',
        'personRoles',
        'filterAboveWeight',
      ].includes(key),
    ),
  ),
)

export type MetadataSettingsDto = Schema.Schema.Type<typeof MetadataSettingsDtoSchema>

export const FieldMappingsImportResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    success: Schema.optionalKey(Schema.Boolean),
    resultingMetadataSettings: Schema.optionalKey(MetadataSettingsDtoSchema),
    ageRatingConflicts: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['success', 'resultingMetadataSettings', 'ageRatingConflicts'].includes(key),
    ),
  ),
)

export type FieldMappingsImportResultDto = Schema.Schema.Type<
  typeof FieldMappingsImportResultDtoSchema
>

export const FileExtensionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    extension: Schema.optionalKey(Schema.NullOr(Schema.String)),
    format: Schema.optionalKey(MangaFormatSchema),
    totalSize: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalFiles: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['extension', 'format', 'totalSize', 'totalFiles'].includes(key),
    ),
  ),
)

export type FileExtensionDto = Schema.Schema.Type<typeof FileExtensionDtoSchema>

export const FileExtensionBreakdownDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    totalFileSize: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    fileBreakdown: Schema.optionalKey(Schema.NullOr(Schema.Array(FileExtensionDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['totalFileSize', 'fileBreakdown'].includes(key)),
  ),
)

export type FileExtensionBreakdownDto = Schema.Schema.Type<typeof FileExtensionBreakdownDtoSchema>

export const FileTypeGroupSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description: 'Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images',
})

export type FileTypeGroup = Schema.Schema.Type<typeof FileTypeGroupSchema>

export const FolderWatchFallbackReasonSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Errors\n- `1` — MissedChange',
})

export type FolderWatchFallbackReason = Schema.Schema.Type<typeof FolderWatchFallbackReasonSchema>

export const FolderWatchMethodSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
})

export type FolderWatchMethod = Schema.Schema.Type<typeof FolderWatchMethodSchema>

export const FolderWatchModeSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description:
    'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
})

export type FolderWatchMode = Schema.Schema.Type<typeof FolderWatchModeSchema>

export const FolderWatchStatusDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    mode: Schema.optionalKey(FolderWatchModeSchema),
    method: Schema.optionalKey(FolderWatchMethodSchema),
    reason: Schema.optionalKey(FolderWatchFallbackReasonSchema),
    folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    successes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    successesNeeded: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    needsLibraryScan: Schema.optionalKey(Schema.Boolean),
    enableFolderWatching: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'mode',
        'method',
        'reason',
        'folder',
        'successes',
        'successesNeeded',
        'needsLibraryScan',
        'enableFolderWatching',
      ].includes(key),
    ),
  ),
)

export type FolderWatchStatusDto = Schema.Schema.Type<typeof FolderWatchStatusDtoSchema>

export const FontDeleteResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    deleted: Schema.optionalKey(Schema.Boolean),
    inUse: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['deleted', 'inUse'].includes(key)),
  ),
)

export type FontDeleteResultDto = Schema.Schema.Type<typeof FontDeleteResultDtoSchema>

export const GenreTagDtoStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(GenreTagDtoSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type GenreTagDtoStatCount = Schema.Schema.Type<typeof GenreTagDtoStatCountSchema>

export const GroupedSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    format: Schema.optionalKey(MangaFormatSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'seriesName',
        'localizedSeriesName',
        'seriesId',
        'libraryId',
        'libraryType',
        'created',
        'chapterId',
        'volumeId',
        'id',
        'format',
        'count',
      ].includes(key),
    ),
  ),
)

export type GroupedSeriesDto = Schema.Schema.Type<typeof GroupedSeriesDtoSchema>

export const RgbaColorSchema = Schema.StructWithRest(
  Schema.Struct({
    r: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    g: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    b: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    a: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['r', 'g', 'b', 'a'].includes(key)),
  ),
)

export type RgbaColor = Schema.Schema.Type<typeof RgbaColorSchema>

export const HighlightSlotSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    slotNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    color: Schema.optionalKey(RgbaColorSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'slotNumber', 'color'].includes(key)),
  ),
)

export type HighlightSlot = Schema.Schema.Type<typeof HighlightSlotSchema>

export const HourEstimateRangeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    minHours: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxHours: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    avgHours: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    wordCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    pageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['minHours', 'maxHours', 'avgHours', 'wordCount', 'pageCount'].includes(key),
    ),
  ),
)

export type HourEstimateRangeDto = Schema.Schema.Type<typeof HourEstimateRangeDtoSchema>

export const IFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    combination: Schema.optionalKey(FilterCombinationSchema),
    limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    entityType: Schema.optionalKey(FilterEntityTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'combination', 'limitTo', 'entityType'].includes(key),
    ),
  ),
)

export type IFilterDto = Schema.Schema.Type<typeof IFilterDtoSchema>

export const IdentityProviderSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)',
})

export type IdentityProvider = Schema.Schema.Type<typeof IdentityProviderSchema>

export const ImportModeSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Replace\n- `1` — Merge',
})

export type ImportMode = Schema.Schema.Type<typeof ImportModeSchema>

export const ImportSettingsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    importMode: Schema.optionalKey(ImportModeSchema),
    resolution: Schema.optionalKey(ConflictResolutionSchema),
    whitelist: Schema.optionalKey(Schema.Boolean),
    blacklist: Schema.optionalKey(Schema.Boolean),
    ageRatings: Schema.optionalKey(Schema.Boolean),
    fieldMappings: Schema.optionalKey(Schema.Boolean),
    ageRatingConflictResolutions: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, ConflictResolutionSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'importMode',
        'resolution',
        'whitelist',
        'blacklist',
        'ageRatings',
        'fieldMappings',
        'ageRatingConflictResolutions',
      ].includes(key),
    ),
  ),
)

export type ImportSettingsDto = Schema.Schema.Type<typeof ImportSettingsDtoSchema>

export const ImportFieldMappingsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    settings: Schema.optionalKey(ImportSettingsDtoSchema),
    data: Schema.optionalKey(FieldMappingsDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['settings', 'data'].includes(key)),
  ),
)

export type ImportFieldMappingsDto = Schema.Schema.Type<typeof ImportFieldMappingsDtoSchema>

export const Int32StatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type Int32StatCount = Schema.Schema.Type<typeof Int32StatCountSchema>

export const InviteUserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    roles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    libraries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    ageRestriction: Schema.optionalKey(AgeRestrictionDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['email', 'roles', 'libraries', 'ageRestriction'].includes(key),
    ),
  ),
)

export type InviteUserDto = Schema.Schema.Type<typeof InviteUserDtoSchema>

export const InviteUserResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    emailLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailSent: Schema.optionalKey(Schema.Boolean),
    invalidEmail: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['emailLink', 'emailSent', 'invalidEmail'].includes(key)),
  ),
)

export type InviteUserResponse = Schema.Schema.Type<typeof InviteUserResponseSchema>

export const JobDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createdAtUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastExecutionUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    cron: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'title', 'createdAtUtc', 'lastExecutionUtc', 'cron'].includes(key),
    ),
  ),
)

export type JobDto = Schema.Schema.Type<typeof JobDtoSchema>

export const JumpKeyDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['size', 'key', 'title'].includes(key)),
  ),
)

export type JumpKeyDto = Schema.Schema.Type<typeof JumpKeyDtoSchema>

export const KavitaLocaleSchema = Schema.StructWithRest(
  Schema.Struct({
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    renderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    translationCompletion: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    isRtL: Schema.optionalKey(Schema.Boolean),
    hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['fileName', 'renderName', 'translationCompletion', 'isRtL', 'hash'].includes(key),
    ),
  ),
)

export type KavitaLocale = Schema.Schema.Type<typeof KavitaLocaleSchema>

export const KavitaPlusAuditCategorySchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
})

export type KavitaPlusAuditCategory = Schema.Schema.Type<typeof KavitaPlusAuditCategorySchema>

export const KavitaPlusEventTypeSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 10, 11, 13, 20, 21, 22, 30, 31, 40, 41, 50, 51, 52, 53, 54, 55, 56, 57, 60, 61,
  62, 80, 81,
]).annotate({
  description:
    'Members:\n- `0` — SeriesMatched\n- `1` — SeriesMatchFailed\n- `2` — SeriesBlacklisted\n- `3` — SeriesMatchFixed\n- `4` — SeriesDontMatchSet\n- `5` — SeriesMetadataProviderOverrideSet\n- `10` — MetadataFetched\n- `11` — MetadataUpdated\n- `13` — CoverUpdated\n- `20` — ChapterMetadataUpdated\n- `21` — ChapterCoverUpdated\n- `22` — VolumeCoverUpdated\n- `30` — PersonCoverUpdated\n- `31` — PersonAliasAdded\n- `40` — CollectionSynced\n- `41` — CollectionItemAdded\n- `50` — ScrobbleEventCreated\n- `51` — ScrobbleEventUpdated\n- `52` — ScrobbleEventSent\n- `53` — ScrobbleEventFailed\n- `54` — ScrobbleRateLimitHit\n- `55` — ScrobbleEventSkipped\n- `56` — ScrobbleHoldRemoved\n- `57` — ScrobbleHoldAdded\n- `60` — SyncStarted\n- `61` — SyncCompleted\n- `62` — SyncFailed\n- `80` — SystemTokenRefresh\n- `81` — SystemProviderInfoSync',
})

export type KavitaPlusEventType = Schema.Schema.Type<typeof KavitaPlusEventTypeSchema>

export const MetadataFieldChangeKindSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
]).annotate({
  description:
    'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
})

export type MetadataFieldChangeKind = Schema.Schema.Type<typeof MetadataFieldChangeKindSchema>

export const MetadataFieldChangeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(MetadataFieldChangeKindSchema),
    from: Schema.optionalKey(Schema.Unknown),
    to: Schema.optionalKey(Schema.Unknown),
    note: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'from', 'to', 'note'].includes(key)),
  ),
)

export type MetadataFieldChangeDto = Schema.Schema.Type<typeof MetadataFieldChangeDtoSchema>

export const ScrobbleEventTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5]).annotate({
  description:
    'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
})

export type ScrobbleEventType = Schema.Schema.Type<typeof ScrobbleEventTypeSchema>

export const ScrobbleReadStatusSchema = Schema.Literals([0, 1, 2, 3, 4, 5]).annotate({
  description:
    'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
})

export type ScrobbleReadStatus = Schema.Schema.Type<typeof ScrobbleReadStatusSchema>

export const KavitaPlusScrobbleDetailsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    scrobbleEventType: Schema.optionalKey(ScrobbleEventTypeSchema),
    chapterNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    volumeNumber: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    percentRead: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    rating: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    reviewBody: Schema.optionalKey(Schema.NullOr(Schema.String)),
    readStatus: Schema.optionalKey(ScrobbleReadStatusSchema),
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'scrobbleEventType',
        'chapterNumber',
        'volumeNumber',
        'percentRead',
        'rating',
        'reviewBody',
        'readStatus',
        'provider',
        'libraryType',
      ].includes(key),
    ),
  ),
)

export type KavitaPlusScrobbleDetailsDto = Schema.Schema.Type<
  typeof KavitaPlusScrobbleDetailsDtoSchema
>

export const KavitaPlusAuditMatchDetailsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    matchedName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    before: Schema.optionalKey(AuditLogMatchExternalIdsParamsDtoSchema),
    after: Schema.optionalKey(AuditLogMatchExternalIdsParamsDtoSchema),
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dontMatch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    previousProvider: Schema.optionalKey(MetadataProviderSchema),
    newProvider: Schema.optionalKey(MetadataProviderSchema),
    isProviderOverride: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'matchedName',
        'before',
        'after',
        'reason',
        'dontMatch',
        'previousProvider',
        'newProvider',
        'isProviderOverride',
      ].includes(key),
    ),
  ),
)

export type KavitaPlusAuditMatchDetailsDto = Schema.Schema.Type<
  typeof KavitaPlusAuditMatchDetailsDtoSchema
>

export const KavitaPlusAuditSyncDetailsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    collectionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    stackId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    itemCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    missingCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collectionUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasMal: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    hasAniList: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    seriesMatched: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'collectionName',
        'stackId',
        'itemCount',
        'missingCount',
        'collectionUrl',
        'seriesName',
        'seriesId',
        'userName',
        'hasMal',
        'hasAniList',
        'seriesMatched',
      ].includes(key),
    ),
  ),
)

export type KavitaPlusAuditSyncDetailsDto = Schema.Schema.Type<
  typeof KavitaPlusAuditSyncDetailsDtoSchema
>

export const MetadataFetchTriggerSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
})

export type MetadataFetchTrigger = Schema.Schema.Type<typeof MetadataFetchTriggerSchema>

export const KavitaPlusAuditMetadataExtrasDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    coverUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    issueNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    volumeNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    personName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    aliasAdded: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fetchTrigger: Schema.optionalKey(MetadataFetchTriggerSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'coverUrl',
        'issueNumber',
        'volumeNumber',
        'personName',
        'aliasAdded',
        'fetchTrigger',
      ].includes(key),
    ),
  ),
)

export type KavitaPlusAuditMetadataExtrasDto = Schema.Schema.Type<
  typeof KavitaPlusAuditMetadataExtrasDtoSchema
>

export const KavitaPlusUserInfoSchema = Schema.StructWithRest(
  Schema.Struct({ username: Schema.NullOr(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))))

export type KavitaPlusUserInfo = Schema.Schema.Type<typeof KavitaPlusUserInfoSchema>

export const KavitaPlusAuditSystemDetailsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    validUntilUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    userInfo: Schema.optionalKey(KavitaPlusUserInfoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['provider', 'validUntilUtc', 'userInfo'].includes(key)),
  ),
)

export type KavitaPlusAuditSystemDetailsDto = Schema.Schema.Type<
  typeof KavitaPlusAuditSystemDetailsDtoSchema
>

export const KavitaPlusAuditEntryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    category: Schema.optionalKey(KavitaPlusAuditCategorySchema),
    eventType: Schema.optionalKey(KavitaPlusEventTypeSchema),
    status: Schema.optionalKey(AuditStatusSchema),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    libraryId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subjectType: Schema.optionalKey(AuditSubjectTypeSchema),
    subjectId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    userId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    diff: Schema.optionalKey(Schema.NullOr(Schema.Array(MetadataFieldChangeDtoSchema))),
    errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    scrobbleErrorId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    scrobbleDetails: Schema.optionalKey(KavitaPlusScrobbleDetailsDtoSchema),
    matchDetails: Schema.optionalKey(KavitaPlusAuditMatchDetailsDtoSchema),
    syncDetails: Schema.optionalKey(KavitaPlusAuditSyncDetailsDtoSchema),
    metadataExtras: Schema.optionalKey(KavitaPlusAuditMetadataExtrasDtoSchema),
    systemDetails: Schema.optionalKey(KavitaPlusAuditSystemDetailsDtoSchema),
    canRetry: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'createdUtc',
        'category',
        'eventType',
        'status',
        'seriesId',
        'libraryId',
        'seriesName',
        'subjectType',
        'subjectId',
        'userId',
        'username',
        'diff',
        'errorMessage',
        'scrobbleErrorId',
        'scrobbleDetails',
        'matchDetails',
        'syncDetails',
        'metadataExtras',
        'systemDetails',
        'canRetry',
      ].includes(key),
    ),
  ),
)

export type KavitaPlusAuditEntryDto = Schema.Schema.Type<typeof KavitaPlusAuditEntryDtoSchema>

export const KavitaPlusAuditFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(KavitaPlusAuditCategorySchema),
    status: Schema.optionalKey(AuditStatusSchema),
    subjectType: Schema.optionalKey(AuditSubjectTypeSchema),
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    userId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    fromUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    toUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    search: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'category',
        'status',
        'subjectType',
        'provider',
        'userId',
        'seriesId',
        'fromUtc',
        'toUtc',
        'search',
      ].includes(key),
    ),
  ),
)

export type KavitaPlusAuditFilterDto = Schema.Schema.Type<typeof KavitaPlusAuditFilterDtoSchema>

export const KavitaPlusAuditSeriesInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isMatched: Schema.optionalKey(Schema.Boolean),
    aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    malId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    metronId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    cbrId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    isStandAlone: Schema.optionalKey(Schema.Boolean),
    metadataProvider: Schema.optionalKey(MetadataProviderSchema),
    nextRefreshUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastRefreshedUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    recentEvents: Schema.optionalKey(Schema.NullOr(Schema.Array(KavitaPlusAuditEntryDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'seriesId',
        'libraryId',
        'seriesName',
        'isMatched',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'cbrId',
        'isStandAlone',
        'metadataProvider',
        'nextRefreshUtc',
        'lastRefreshedUtc',
        'recentEvents',
      ].includes(key),
    ),
  ),
)

export type KavitaPlusAuditSeriesInfoDto = Schema.Schema.Type<
  typeof KavitaPlusAuditSeriesInfoDtoSchema
>

export const KavitaPlusAuditStatsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    events24H: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    failures24H: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    unresolvedMatchFailures: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    matchedSeriesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalEligibleSeriesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    staleMatchesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    blacklistedSeriesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    scrobbleQueueCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'events24H',
        'failures24H',
        'unresolvedMatchFailures',
        'matchedSeriesCount',
        'totalEligibleSeriesCount',
        'staleMatchesCount',
        'blacklistedSeriesCount',
        'scrobbleQueueCount',
      ].includes(key),
    ),
  ),
)

export type KavitaPlusAuditStatsDto = Schema.Schema.Type<typeof KavitaPlusAuditStatsDtoSchema>

export const KavitaPlusBillingIntervalSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description: 'Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year',
})

export type KavitaPlusBillingInterval = Schema.Schema.Type<typeof KavitaPlusBillingIntervalSchema>

export const KavitaPlusLicenseUsageDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    generatedAtUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    stats: Schema.optionalKey(Schema.NullOr(Schema.Array(ApiUsageDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['generatedAtUtc', 'stats'].includes(key)),
  ),
)

export type KavitaPlusLicenseUsageDto = Schema.Schema.Type<typeof KavitaPlusLicenseUsageDtoSchema>

export const KavitaPlusMyAuditStatsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    events24H: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    failures24H: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    scrobbleQueueCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['events24H', 'failures24H', 'scrobbleQueueCount'].includes(key),
    ),
  ),
)

export type KavitaPlusMyAuditStatsDto = Schema.Schema.Type<typeof KavitaPlusMyAuditStatsDtoSchema>

export const KavitaPlusProductInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    productName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    priceAmount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    priceCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    billingInterval: Schema.optionalKey(KavitaPlusBillingIntervalSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['productName', 'priceAmount', 'priceCurrency', 'billingInterval'].includes(key),
    ),
  ),
)

export type KavitaPlusProductInfoDto = Schema.Schema.Type<typeof KavitaPlusProductInfoDtoSchema>

export const KavitaPlusProviderHealthIncidentTypeSchema = Schema.Literals([1, 2]).annotate({
  description: 'Members:\n- `1` — Degraded\n- `2` — Down',
})

export type KavitaPlusProviderHealthIncidentType = Schema.Schema.Type<
  typeof KavitaPlusProviderHealthIncidentTypeSchema
>

export const KavitaPlusProviderHealthStatusSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description: 'Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down',
})

export type KavitaPlusProviderHealthStatus = Schema.Schema.Type<
  typeof KavitaPlusProviderHealthStatusSchema
>

export const KavitaPlusProviderIncidentDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    startedAtUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endedAtUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    type: Schema.optionalKey(KavitaPlusProviderHealthIncidentTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['startedAtUtc', 'endedAtUtc', 'type'].includes(key)),
  ),
)

export type KavitaPlusProviderIncidentDto = Schema.Schema.Type<
  typeof KavitaPlusProviderIncidentDtoSchema
>

export const KavitaPlusProviderHealthSnapshotDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    avgLatencyMs: Schema.optionalKey(Schema.Number),
    status: Schema.optionalKey(KavitaPlusProviderHealthStatusSchema),
    lastIncident: Schema.optionalKey(KavitaPlusProviderIncidentDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['provider', 'avgLatencyMs', 'status', 'lastIncident'].includes(key),
    ),
  ),
)

export type KavitaPlusProviderHealthSnapshotDto = Schema.Schema.Type<
  typeof KavitaPlusProviderHealthSnapshotDtoSchema
>

export const KavitaPlusRegistrationErrorCodeSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
})

export type KavitaPlusRegistrationErrorCode = Schema.Schema.Type<
  typeof KavitaPlusRegistrationErrorCodeSchema
>

export const KavitaPlusRegisterResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    success: Schema.optionalKey(Schema.Boolean),
    isSubscriptionActive: Schema.optionalKey(Schema.Boolean),
    errorCode: Schema.optionalKey(KavitaPlusRegistrationErrorCodeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['success', 'isSubscriptionActive', 'errorCode'].includes(key),
    ),
  ),
)

export type KavitaPlusRegisterResultDto = Schema.Schema.Type<
  typeof KavitaPlusRegisterResultDtoSchema
>

export const KavitaPlusSubscriptionStateSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
})

export type KavitaPlusSubscriptionState = Schema.Schema.Type<
  typeof KavitaPlusSubscriptionStateSchema
>

export const KepubifyCheckStatusSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported',
})

export type KepubifyCheckStatus = Schema.Schema.Type<typeof KepubifyCheckStatusSchema>

export const KepubifyOffReasonSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description:
    'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
})

export type KepubifyOffReason = Schema.Schema.Type<typeof KepubifyOffReasonSchema>

export const KepubifySourceSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Shipped\n- `1` — Custom',
})

export type KepubifySource = Schema.Schema.Type<typeof KepubifySourceSchema>

export const KepubifyStatusDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(KepubifyCheckStatusSchema),
    source: Schema.optionalKey(KepubifySourceSchema),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(KepubifyOffReasonSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['status', 'source', 'path', 'reason'].includes(key)),
  ),
)

export type KepubifyStatusDto = Schema.Schema.Type<typeof KepubifyStatusDtoSchema>

export const KeyBindSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.NullOr(Schema.String),
    control: Schema.optionalKey(Schema.Boolean),
    shift: Schema.optionalKey(Schema.Boolean),
    meta: Schema.optionalKey(Schema.Boolean),
    alt: Schema.optionalKey(Schema.Boolean),
    controllerSequence: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['key', 'control', 'shift', 'meta', 'alt', 'controllerSequence'].includes(key),
    ),
  ),
)

export type KeyBind = Schema.Schema.Type<typeof KeyBindSchema>

export const KoboSyncPointDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    deviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    removedChapterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastSync: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'deviceId', 'removedChapterCount', 'lastSync'].includes(key),
    ),
  ),
)

export type KoboSyncPointDto = Schema.Schema.Type<typeof KoboSyncPointDtoSchema>

export const KoreaderBookDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    document: Schema.optionalKey(Schema.NullOr(Schema.String)),
    device_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    device: Schema.optionalKey(Schema.NullOr(Schema.String)),
    percentage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    progress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['document', 'device_id', 'device', 'percentage', 'progress', 'timestamp'].includes(key),
    ),
  ),
)

export type KoreaderBookDto = Schema.Schema.Type<typeof KoreaderBookDtoSchema>

export const KoreaderProgressUpdateDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    document: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['document', 'timestamp'].includes(key)),
  ),
)

export type KoreaderProgressUpdateDto = Schema.Schema.Type<typeof KoreaderProgressUpdateDtoSchema>

export const LanguageDtoSchema = Schema.StructWithRest(
  Schema.Struct({ isoCode: Schema.NullOr(Schema.String), title: Schema.NullOr(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['isoCode', 'title'].includes(key)),
  ),
)

export type LanguageDto = Schema.Schema.Type<typeof LanguageDtoSchema>

export const LayoutModeSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)',
})

export type LayoutMode = Schema.Schema.Type<typeof LayoutModeSchema>

export const LibraryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(LibraryTypeSchema),
    lastScanned: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    folderWatchMode: Schema.optionalKey(FolderWatchModeSchema),
    includeInDashboard: Schema.optionalKey(Schema.Boolean),
    includeInRecommended: Schema.optionalKey(Schema.Boolean),
    manageCollections: Schema.optionalKey(Schema.Boolean),
    manageReadingLists: Schema.optionalKey(Schema.Boolean),
    includeInSearch: Schema.optionalKey(Schema.Boolean),
    allowScrobbling: Schema.optionalKey(Schema.Boolean),
    folders: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    collapseSeriesRelationships: Schema.optionalKey(Schema.Boolean),
    libraryFileTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(FileTypeGroupSchema))),
    excludePatterns: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    allowMetadataMatching: Schema.optionalKey(Schema.Boolean),
    enableMetadata: Schema.optionalKey(Schema.Boolean),
    removePrefixForSortName: Schema.optionalKey(Schema.Boolean),
    inheritWebLinksFromFirstChapter: Schema.optionalKey(Schema.Boolean),
    defaultLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    metadataProvider: Schema.optionalKey(MetadataProviderSchema),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'type',
        'lastScanned',
        'folderWatchMode',
        'includeInDashboard',
        'includeInRecommended',
        'manageCollections',
        'manageReadingLists',
        'includeInSearch',
        'allowScrobbling',
        'folders',
        'collapseSeriesRelationships',
        'libraryFileTypes',
        'excludePatterns',
        'allowMetadataMatching',
        'enableMetadata',
        'removePrefixForSortName',
        'inheritWebLinksFromFirstChapter',
        'defaultLanguage',
        'metadataProvider',
        'hasCoverImage',
      ].includes(key),
    ),
  ),
)

export type LibraryDto = Schema.Schema.Type<typeof LibraryDtoSchema>

export const LibraryDtoStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(LibraryDtoSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type LibraryDtoStatCount = Schema.Schema.Type<typeof LibraryDtoStatCountSchema>

export const LicenseInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    state: Schema.optionalKey(KavitaPlusSubscriptionStateSchema),
    isActive: Schema.optionalKey(Schema.Boolean),
    isCancelled: Schema.optionalKey(Schema.Boolean),
    expirationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nextChargeDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    subscribedSince: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    productName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    priceAmount: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    priceCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
    billingInterval: Schema.optionalKey(KavitaPlusBillingIntervalSchema),
    hasActiveDiscount: Schema.optionalKey(Schema.Boolean),
    isValidVersion: Schema.optionalKey(Schema.Boolean),
    registeredEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalMonthsSubbed: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hasLicense: Schema.optionalKey(Schema.Boolean),
    installId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pastDue: Schema.optionalKey(Schema.Boolean),
    discordId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discordUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasDiscordSet: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'state',
        'isActive',
        'isCancelled',
        'expirationDate',
        'nextChargeDate',
        'subscribedSince',
        'productName',
        'priceAmount',
        'priceCurrency',
        'billingInterval',
        'hasActiveDiscount',
        'isValidVersion',
        'registeredEmail',
        'totalMonthsSubbed',
        'hasLicense',
        'installId',
        'pastDue',
        'discordId',
        'discordUsername',
        'hasDiscordSet',
      ].includes(key),
    ),
  ),
)

export type LicenseInfoDto = Schema.Schema.Type<typeof LicenseInfoDtoSchema>

export const LoginDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['username', 'password', 'apiKey'].includes(key)),
  ),
)

export type LoginDto = Schema.Schema.Type<typeof LoginDtoSchema>

export const MalStackDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.NullOr(Schema.String),
    stackId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    url: Schema.NullOr(Schema.String),
    author: Schema.NullOr(Schema.String),
    seriesCount: Schema.Number.check(Schema.isInt32()),
    restackCount: Schema.Number.check(Schema.isInt32()),
    existingId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['title', 'stackId', 'url', 'author', 'seriesCount', 'restackCount', 'existingId'].includes(
        key,
      ),
    ),
  ),
)

export type MalStackDto = Schema.Schema.Type<typeof MalStackDtoSchema>

export const MatchStateOptionSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
})

export type MatchStateOption = Schema.Schema.Type<typeof MatchStateOptionSchema>

export const ManageMatchFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    matchStateOption: Schema.optionalKey(MatchStateOptionSchema),
    libraryType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    searchTerm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['matchStateOption', 'libraryType', 'searchTerm'].includes(key),
    ),
  ),
)

export type ManageMatchFilterDto = Schema.Schema.Type<typeof ManageMatchFilterDtoSchema>

export const ManageMatchSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    series: Schema.optionalKey(SeriesDtoSchema),
    isMatched: Schema.optionalKey(Schema.Boolean),
    validUntilUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['series', 'isMatched', 'validUntilUtc'].includes(key)),
  ),
)

export type ManageMatchSeriesDto = Schema.Schema.Type<typeof ManageMatchSeriesDtoSchema>

export const MangaFormatStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(MangaFormatSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type MangaFormatStatCount = Schema.Schema.Type<typeof MangaFormatStatCountSchema>

export const MarkChapterReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['seriesId', 'chapterId', 'generateReadingSession'].includes(key),
    ),
  ),
)

export type MarkChapterReadDto = Schema.Schema.Type<typeof MarkChapterReadDtoSchema>

export const MarkMultipleSeriesAsReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['seriesIds', 'generateReadingSession'].includes(key)),
  ),
)

export type MarkMultipleSeriesAsReadDto = Schema.Schema.Type<
  typeof MarkMultipleSeriesAsReadDtoSchema
>

export const MarkReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['seriesId', 'generateReadingSession'].includes(key)),
  ),
)

export type MarkReadDto = Schema.Schema.Type<typeof MarkReadDtoSchema>

export const MarkVolumeReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['seriesId', 'volumeId', 'generateReadingSession'].includes(key),
    ),
  ),
)

export type MarkVolumeReadDto = Schema.Schema.Type<typeof MarkVolumeReadDtoSchema>

export const MarkVolumesReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    chapterIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['seriesId', 'volumeIds', 'chapterIds', 'generateReadingSession'].includes(key),
    ),
  ),
)

export type MarkVolumesReadDto = Schema.Schema.Type<typeof MarkVolumesReadDtoSchema>

export const MatchSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    query: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isStandAlone: Schema.optionalKey(Schema.Boolean),
    provider: Schema.optionalKey(MetadataProviderSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['seriesId', 'query', 'isStandAlone', 'provider'].includes(key),
    ),
  ),
)

export type MatchSeriesDto = Schema.Schema.Type<typeof MatchSeriesDtoSchema>

export const MatchSeriesInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    hasMatch: Schema.optionalKey(Schema.Boolean),
    isLegacy: Schema.optionalKey(Schema.Boolean),
    plusMediaFormat: Schema.optionalKey(PlusMediaFormatSchema),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    metadataProvider: Schema.optionalKey(MetadataProviderSchema),
    seriesFormat: Schema.optionalKey(MangaFormatSchema),
    mangaBakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    cbrId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mangaBakaEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isStandalone: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'hasMatch',
        'isLegacy',
        'plusMediaFormat',
        'libraryType',
        'metadataProvider',
        'seriesFormat',
        'mangaBakaId',
        'aniListId',
        'hardcoverId',
        'cbrId',
        'mangaBakaEditionId',
        'isStandalone',
      ].includes(key),
    ),
  ),
)

export type MatchSeriesInfoDto = Schema.Schema.Type<typeof MatchSeriesInfoDtoSchema>

export const MatchSeriesResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: Schema.optionalKey(MetadataProviderSchema),
    matches: Schema.optionalKey(Schema.NullOr(Schema.Array(ExternalSeriesMatchDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['provider', 'matches'].includes(key)),
  ),
)

export type MatchSeriesResultDto = Schema.Schema.Type<typeof MatchSeriesResultDtoSchema>

export const MatchedExternalSeriesCountDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    dontMatchCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    notMatchedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    erroredCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['totalCount', 'dontMatchCount', 'notMatchedCount', 'erroredCount'].includes(key),
    ),
  ),
)

export type MatchedExternalSeriesCountDto = Schema.Schema.Type<
  typeof MatchedExternalSeriesCountDtoSchema
>

export const MediaErrorProducerSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description:
    'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
})

export type MediaErrorProducer = Schema.Schema.Type<typeof MediaErrorProducerSchema>

export const MediaErrorDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    extension: Schema.NullOr(Schema.String),
    filePath: Schema.NullOr(Schema.String),
    details: Schema.optionalKey(Schema.NullOr(Schema.String)),
    producer: Schema.optionalKey(MediaErrorProducerSchema),
    reason: Schema.optionalKey(MediaErrorReasonSchema),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    libraryId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    libraryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isDismissed: Schema.optionalKey(Schema.Boolean),
    lastSeenUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'extension',
        'filePath',
        'details',
        'producer',
        'reason',
        'seriesId',
        'seriesName',
        'libraryId',
        'libraryName',
        'isDismissed',
        'lastSeenUtc',
        'createdUtc',
      ].includes(key),
    ),
  ),
)

export type MediaErrorDto = Schema.Schema.Type<typeof MediaErrorDtoSchema>

export const MemberDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isPending: Schema.optionalKey(Schema.Boolean),
    ageRestriction: Schema.optionalKey(AgeRestrictionDtoSchema),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastActive: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastActiveUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    libraries: Schema.optionalKey(Schema.NullOr(Schema.Array(LibraryDtoSchema))),
    roles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    identityProvider: Schema.optionalKey(IdentityProviderSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'username',
        'email',
        'isPending',
        'ageRestriction',
        'created',
        'createdUtc',
        'lastActive',
        'lastActiveUtc',
        'libraries',
        'roles',
        'identityProvider',
      ].includes(key),
    ),
  ),
)

export type MemberDto = Schema.Schema.Type<typeof MemberDtoSchema>

export const MemberInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'username', 'created', 'createdUtc'].includes(key)),
  ),
)

export type MemberInfoDto = Schema.Schema.Type<typeof MemberInfoDtoSchema>

export const MostReadAuthorsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalChaptersRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapters: Schema.optionalKey(Schema.NullOr(Schema.Array(AuthorChapterDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['authorId', 'authorName', 'totalChaptersRead', 'chapters'].includes(key),
    ),
  ),
)

export type MostReadAuthorsDto = Schema.Schema.Type<typeof MostReadAuthorsDtoSchema>

export const NextExpectedChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    volumeNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    expectedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['chapterNumber', 'volumeNumber', 'expectedDate', 'title'].includes(key),
    ),
  ),
)

export type NextExpectedChapterDto = Schema.Schema.Type<typeof NextExpectedChapterDtoSchema>

export const OAuthUpstreamSchema = Schema.Literals([0, 1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
})

export type OAuthUpstream = Schema.Schema.Type<typeof OAuthUpstreamSchema>

export const OidcConfigDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    autoLogin: Schema.optionalKey(Schema.Boolean),
    disablePasswordAuthentication: Schema.optionalKey(Schema.Boolean),
    providerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authority: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clientId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    secret: Schema.optionalKey(Schema.NullOr(Schema.String)),
    provisionAccounts: Schema.optionalKey(Schema.Boolean),
    requireVerifiedEmail: Schema.optionalKey(Schema.Boolean),
    syncUserSettings: Schema.optionalKey(Schema.Boolean),
    rolesPrefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rolesClaim: Schema.optionalKey(Schema.NullOr(Schema.String)),
    customScopes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    defaultRoles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    defaultLibraries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    defaultAgeRestriction: Schema.optionalKey(AgeRatingSchema),
    defaultIncludeUnknowns: Schema.optionalKey(Schema.Boolean),
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'autoLogin',
        'disablePasswordAuthentication',
        'providerName',
        'authority',
        'clientId',
        'secret',
        'provisionAccounts',
        'requireVerifiedEmail',
        'syncUserSettings',
        'rolesPrefix',
        'rolesClaim',
        'customScopes',
        'defaultRoles',
        'defaultLibraries',
        'defaultAgeRestriction',
        'defaultIncludeUnknowns',
        'enabled',
      ].includes(key),
    ),
  ),
)

export type OidcConfigDto = Schema.Schema.Type<typeof OidcConfigDtoSchema>

export const OidcPublicConfigDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    autoLogin: Schema.optionalKey(Schema.Boolean),
    disablePasswordAuthentication: Schema.optionalKey(Schema.Boolean),
    providerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enabled: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['autoLogin', 'disablePasswordAuthentication', 'providerName', 'enabled'].includes(key),
    ),
  ),
)

export type OidcPublicConfigDto = Schema.Schema.Type<typeof OidcPublicConfigDtoSchema>

export const PageLayoutModeSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Cards\n- `1` — List',
})

export type PageLayoutMode = Schema.Schema.Type<typeof PageLayoutModeSchema>

export const PageSplitOptionSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description:
    'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
})

export type PageSplitOption = Schema.Schema.Type<typeof PageSplitOptionSchema>

export const ParseBulkRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['names', 'libraryType'].includes(key)),
  ),
)

export type ParseBulkRequestDto = Schema.Schema.Type<typeof ParseBulkRequestDtoSchema>

export const ParseResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesYear: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minChapterNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    maxChapterNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    minVolumeNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    maxVolumeNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'seriesName',
        'seriesYear',
        'minChapterNumber',
        'maxChapterNumber',
        'minVolumeNumber',
        'maxVolumeNumber',
      ].includes(key),
    ),
  ),
)

export type ParseResultDto = Schema.Schema.Type<typeof ParseResultDtoSchema>

export const ParseBulkResponseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, ParseResultDtoSchema))),
    errors: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    errorCounts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['results', 'errors', 'errorCounts'].includes(key)),
  ),
)

export type ParseBulkResponseDto = Schema.Schema.Type<typeof ParseBulkResponseDtoSchema>

export const PdfRenderResolutionSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra',
})

export type PdfRenderResolution = Schema.Schema.Type<typeof PdfRenderResolutionSchema>

export const PdfScrollModeSchema = Schema.Literals([0, 1, 3]).annotate({
  description: 'Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page',
})

export type PdfScrollMode = Schema.Schema.Type<typeof PdfScrollModeSchema>

export const PdfSpreadModeSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even',
})

export type PdfSpreadMode = Schema.Schema.Type<typeof PdfSpreadModeSchema>

export const PdfThemeSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Dark\n- `1` — Light',
})

export type PdfTheme = Schema.Schema.Type<typeof PdfThemeSchema>

export const PersonAliasCheckDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    personId: Schema.Number.check(Schema.isInt32()),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    alias: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['personId', 'name', 'alias'].includes(key)),
  ),
)

export type PersonAliasCheckDto = Schema.Schema.Type<typeof PersonAliasCheckDtoSchema>

export const PersonDtoStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(PersonDtoSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type PersonDtoStatCount = Schema.Schema.Type<typeof PersonDtoStatCountSchema>

export const PersonFilterFieldSchema = Schema.Literals([1, 2, 3, 4, 5]).annotate({
  description:
    'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
})

export type PersonFilterField = Schema.Schema.Type<typeof PersonFilterFieldSchema>

export const PersonFilterStatementDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comparison: Schema.optionalKey(FilterComparisonSchema),
    field: Schema.optionalKey(PersonFilterFieldSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comparison', 'field', 'value'].includes(key)),
  ),
)

export type PersonFilterStatementDto = Schema.Schema.Type<typeof PersonFilterStatementDtoSchema>

export const PersonSortFieldSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount',
})

export type PersonSortField = Schema.Schema.Type<typeof PersonSortFieldSchema>

export const PersonSortOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sortField: Schema.optionalKey(PersonSortFieldSchema),
    isAscending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sortField', 'isAscending'].includes(key)),
  ),
)

export type PersonSortOptionDto = Schema.Schema.Type<typeof PersonSortOptionDtoSchema>

export const PersonFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statements: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonFilterStatementDtoSchema))),
    combination: Schema.optionalKey(FilterCombinationSchema),
    sortOptions: Schema.optionalKey(PersonSortOptionDtoSchema),
    entityType: Schema.optionalKey(FilterEntityTypeSchema),
    limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'statements', 'combination', 'sortOptions', 'entityType', 'limitTo'].includes(
        key,
      ),
    ),
  ),
)

export type PersonFilterDto = Schema.Schema.Type<typeof PersonFilterDtoSchema>

export const PersonMergeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    destId: Schema.Number.check(Schema.isInt32()),
    srcId: Schema.Number.check(Schema.isInt32()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['destId', 'srcId'].includes(key)),
  ),
)

export type PersonMergeDto = Schema.Schema.Type<typeof PersonMergeDtoSchema>

export const PersonalToCDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()),
    chapterId: Schema.Number.check(Schema.isInt32()),
    pageNumber: Schema.Number.check(Schema.isInt32()),
    title: Schema.NullOr(Schema.String),
    bookScrollId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    selectedText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'chapterId',
        'pageNumber',
        'title',
        'bookScrollId',
        'selectedText',
        'chapterTitle',
      ].includes(key),
    ),
  ),
)

export type PersonalToCDto = Schema.Schema.Type<typeof PersonalToCDtoSchema>

export const ProfileStatBarDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    booksRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    comicsRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    wordsRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorsRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    reviews: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ratings: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'booksRead',
        'comicsRead',
        'pagesRead',
        'wordsRead',
        'authorsRead',
        'reviews',
        'ratings',
      ].includes(key),
    ),
  ),
)

export type ProfileStatBarDto = Schema.Schema.Type<typeof ProfileStatBarDtoSchema>

export const ProgressDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    volumeId: Schema.Number.check(Schema.isInt32()),
    chapterId: Schema.Number.check(Schema.isInt32()),
    pageNum: Schema.Number.check(Schema.isInt32()),
    seriesId: Schema.Number.check(Schema.isInt32()),
    libraryId: Schema.Number.check(Schema.isInt32()),
    bookScrollId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    koboSpan: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'volumeId',
        'chapterId',
        'pageNum',
        'seriesId',
        'libraryId',
        'bookScrollId',
        'koboSpan',
        'lastModifiedUtc',
      ].includes(key),
    ),
  ),
)

export type ProgressDto = Schema.Schema.Type<typeof ProgressDtoSchema>

export const PromoteCollectionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    collectionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    promoted: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['collectionIds', 'promoted'].includes(key)),
  ),
)

export type PromoteCollectionsDto = Schema.Schema.Type<typeof PromoteCollectionsDtoSchema>

export const PromoteReadingListsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    readingListIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    promoted: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['readingListIds', 'promoted'].includes(key)),
  ),
)

export type PromoteReadingListsDto = Schema.Schema.Type<typeof PromoteReadingListsDtoSchema>

export const PublicationStatusStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(PublicationStatusSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type PublicationStatusStatCount = Schema.Schema.Type<typeof PublicationStatusStatCountSchema>

export const QueryContextSchema = Schema.Literals([1, 2, 4]).annotate({
  description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard',
})

export type QueryContext = Schema.Schema.Type<typeof QueryContextSchema>

export const ReadStatusTransitionRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean),
    days: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    transitionStatus: Schema.optionalKey(ScrobbleReadStatusSchema),
    excludedPublicationStatus: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PublicationStatusSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['enabled', 'days', 'transitionStatus', 'excludedPublicationStatus'].includes(key),
    ),
  ),
)

export type ReadStatusTransitionRule = Schema.Schema.Type<typeof ReadStatusTransitionRuleSchema>

export const ReadTimeByHourDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    dataSince: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    stats: Schema.optionalKey(Schema.NullOr(Schema.Array(Int32StatCountSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['dataSince', 'stats'].includes(key)),
  ),
)

export type ReadTimeByHourDto = Schema.Schema.Type<typeof ReadTimeByHourDtoSchema>

export const ReaderModeSchema = Schema.Literals([0, 1, 2]).annotate({
  description:
    'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
})

export type ReaderMode = Schema.Schema.Type<typeof ReaderModeSchema>

export const ReadingActivityDataDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endTimeUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    wordsRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalWords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chapterTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clientInfo: Schema.optionalKey(ClientInfoDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chapterId',
        'volumeId',
        'seriesId',
        'libraryId',
        'startPage',
        'endPage',
        'startTimeUtc',
        'endTimeUtc',
        'pagesRead',
        'wordsRead',
        'totalPages',
        'totalWords',
        'libraryName',
        'seriesName',
        'chapterTitle',
        'clientInfo',
      ].includes(key),
    ),
  ),
)

export type ReadingActivityDataDto = Schema.Schema.Type<typeof ReadingActivityDataDtoSchema>

export const ReadingActivityGraphEntryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    totalTimeReadingSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalWords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalChaptersFullyRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'date',
        'totalTimeReadingSeconds',
        'totalPages',
        'totalWords',
        'totalChaptersFullyRead',
      ].includes(key),
    ),
  ),
)

export type ReadingActivityGraphEntryDto = Schema.Schema.Type<
  typeof ReadingActivityGraphEntryDtoSchema
>

export const ReadingDirectionSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — LeftToRight\n- `1` — RightToLeft',
})

export type ReadingDirection = Schema.Schema.Type<typeof ReadingDirectionSchema>

export const ReadingHistoryChapterItemDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    wordsRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    durationSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    completed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chapterId',
        'label',
        'startTimeUtc',
        'endTimeUtc',
        'pagesRead',
        'wordsRead',
        'durationSeconds',
        'startPage',
        'endPage',
        'totalPages',
        'completed',
      ].includes(key),
    ),
  ),
)

export type ReadingHistoryChapterItemDto = Schema.Schema.Type<
  typeof ReadingHistoryChapterItemDtoSchema
>

export const ReadingHistoryItemDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sessionDataIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    sessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isGeneratedSession: Schema.optionalKey(Schema.Boolean),
    startTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    localDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesFormat: Schema.optionalKey(MangaFormatSchema),
    chapters: Schema.optionalKey(Schema.NullOr(Schema.Array(ReadingHistoryChapterItemDtoSchema))),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    wordsRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    durationSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'sessionDataIds',
        'sessionId',
        'isGeneratedSession',
        'startTimeUtc',
        'endTimeUtc',
        'localDate',
        'seriesId',
        'seriesName',
        'seriesFormat',
        'chapters',
        'libraryId',
        'libraryName',
        'pagesRead',
        'wordsRead',
        'durationSeconds',
        'totalPages',
      ].includes(key),
    ),
  ),
)

export type ReadingHistoryItemDto = Schema.Schema.Type<typeof ReadingHistoryItemDtoSchema>

export const ReadingListTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
    normalizedTitle: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'title', 'normalizedTitle'].includes(key)),
  ),
)

export type ReadingListTagDto = Schema.Schema.Type<typeof ReadingListTagDtoSchema>

export const ReadingListDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    promoted: Schema.optionalKey(Schema.Boolean),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    itemCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startingYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startingMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endingYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endingMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ageRating: AgeRatingSchema,
    ownerUserName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sourcePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    shaHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    provider: Schema.optionalKey(ReadingListProviderSchema),
    lastSyncCheckUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastSyncedUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    totalItemsAtImport: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(ReadingListTagDtoSchema))),
    canSync: Schema.optionalKey(Schema.Boolean),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'title',
        'summary',
        'promoted',
        'coverImageLocked',
        'itemCount',
        'startingYear',
        'startingMonth',
        'endingYear',
        'endingMonth',
        'ageRating',
        'ownerUserName',
        'sourcePath',
        'downloadUrl',
        'shaHash',
        'provider',
        'lastSyncCheckUtc',
        'lastSyncedUtc',
        'totalItemsAtImport',
        'tags',
        'canSync',
        'hasCoverImage',
      ].includes(key),
    ),
  ),
)

export type ReadingListDto = Schema.Schema.Type<typeof ReadingListDtoSchema>

export const ReadingListFilterFieldSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8]).annotate({
  description:
    'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
})

export type ReadingListFilterField = Schema.Schema.Type<typeof ReadingListFilterFieldSchema>

export const ReadingListFilterStatementDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comparison: Schema.optionalKey(FilterComparisonSchema),
    field: Schema.optionalKey(ReadingListFilterFieldSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comparison', 'field', 'value'].includes(key)),
  ),
)

export type ReadingListFilterStatementDto = Schema.Schema.Type<
  typeof ReadingListFilterStatementDtoSchema
>

export const ReadingListSortFieldSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description:
    'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
})

export type ReadingListSortField = Schema.Schema.Type<typeof ReadingListSortFieldSchema>

export const ReadingListSortOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sortField: Schema.optionalKey(ReadingListSortFieldSchema),
    isAscending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sortField', 'isAscending'].includes(key)),
  ),
)

export type ReadingListSortOptionDto = Schema.Schema.Type<typeof ReadingListSortOptionDtoSchema>

export const ReadingListFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statements: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReadingListFilterStatementDtoSchema)),
    ),
    combination: Schema.optionalKey(FilterCombinationSchema),
    sortOptions: Schema.optionalKey(ReadingListSortOptionDtoSchema),
    entityType: Schema.optionalKey(FilterEntityTypeSchema),
    limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'statements', 'combination', 'sortOptions', 'entityType', 'limitTo'].includes(
        key,
      ),
    ),
  ),
)

export type ReadingListFilterDto = Schema.Schema.Type<typeof ReadingListFilterDtoSchema>

export const ReadingListInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    wordCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    isAllEpub: Schema.optionalKey(Schema.Boolean),
    minHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    avgHoursToRead: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'pages',
        'wordCount',
        'isAllEpub',
        'minHoursToRead',
        'maxHoursToRead',
        'avgHoursToRead',
      ].includes(key),
    ),
  ),
)

export type ReadingListInfoDto = Schema.Schema.Type<typeof ReadingListInfoDtoSchema>

export const ReadingListItemChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    range: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    maxNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    sortOrder: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isSpecial: Schema.optionalKey(Schema.Boolean),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    writerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    writerId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    pencillerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pencillerId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'range',
        'titleName',
        'minNumber',
        'maxNumber',
        'sortOrder',
        'pages',
        'isSpecial',
        'releaseDate',
        'summary',
        'writerName',
        'writerId',
        'pencillerName',
        'pencillerId',
      ].includes(key),
    ),
  ),
)

export type ReadingListItemChapterDto = Schema.Schema.Type<typeof ReadingListItemChapterDtoSchema>

export const ReadingListItemVolumeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    maxNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'minNumber', 'maxNumber', 'seriesId'].includes(key),
    ),
  ),
)

export type ReadingListItemVolumeDto = Schema.Schema.Type<typeof ReadingListItemVolumeDtoSchema>

export const ReadingListItemDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesSortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesFormat: Schema.optionalKey(MangaFormatSchema),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pagesTotal: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
    ),
    chapterNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    volumeNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    chapterTitleName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    libraryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ jsonSchemaDeprecated: true }),
    ),
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastReadingProgressUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    fileSize: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaDeprecated: true }),
    ),
    summary: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    isSpecial: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
    chapter: Schema.optionalKey(ReadingListItemChapterDtoSchema),
    volume: Schema.optionalKey(ReadingListItemVolumeDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'order',
        'chapterId',
        'seriesId',
        'seriesName',
        'seriesSortName',
        'seriesFormat',
        'pagesRead',
        'pagesTotal',
        'chapterNumber',
        'volumeNumber',
        'chapterTitleName',
        'volumeId',
        'libraryId',
        'title',
        'libraryType',
        'libraryName',
        'releaseDate',
        'readingListId',
        'lastReadingProgressUtc',
        'fileSize',
        'summary',
        'isSpecial',
        'chapter',
        'volume',
      ].includes(key),
    ),
  ),
)

export type ReadingListItemDto = Schema.Schema.Type<typeof ReadingListItemDtoSchema>

export const ReadingPaceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    hoursRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    wordsRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    booksRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    comicsRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    daysInRange: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['hoursRead', 'pagesRead', 'wordsRead', 'booksRead', 'comicsRead', 'daysInRange'].includes(
        key,
      ),
    ),
  ),
)

export type ReadingPaceDto = Schema.Schema.Type<typeof ReadingPaceDtoSchema>

export const ReadingProfileKindSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit',
})

export type ReadingProfileKind = Schema.Schema.Type<typeof ReadingProfileKindSchema>

export const ReadingSessionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    endTimeUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    isActive: Schema.optionalKey(Schema.Boolean),
    activityData: Schema.optionalKey(Schema.NullOr(Schema.Array(ReadingActivityDataDtoSchema))),
    userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'startTimeUtc',
        'endTimeUtc',
        'isActive',
        'activityData',
        'userId',
        'username',
      ].includes(key),
    ),
  ),
)

export type ReadingSessionDto = Schema.Schema.Type<typeof ReadingSessionDtoSchema>

export const RecommendedSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    series: SeriesDtoSchema,
    source: Schema.optionalKey(RecommendationSourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['series', 'source'].includes(key)),
  ),
)

export type RecommendedSeriesDto = Schema.Schema.Type<typeof RecommendedSeriesDtoSchema>

export const RecommendationDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ownedSeries: Schema.optionalKey(Schema.NullOr(Schema.Array(RecommendedSeriesDtoSchema))),
    externalSeries: Schema.optionalKey(Schema.NullOr(Schema.Array(ExternalSeriesDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ownedSeries', 'externalSeries'].includes(key)),
  ),
)

export type RecommendationDto = Schema.Schema.Type<typeof RecommendationDtoSchema>

export const RefreshSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    forceUpdate: Schema.optionalKey(Schema.Boolean),
    forceColorscape: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['libraryId', 'seriesId', 'forceUpdate', 'forceColorscape'].includes(key),
    ),
  ),
)

export type RefreshSeriesDto = Schema.Schema.Type<typeof RefreshSeriesDtoSchema>

export const RegisterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['username', 'email', 'password'].includes(key)),
  ),
)

export type RegisterDto = Schema.Schema.Type<typeof RegisterDtoSchema>

export const RelatedSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sourceSeriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sequels: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    prequels: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    spinOffs: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    adaptations: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    sideStories: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    characters: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    contains: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    others: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    alternativeSettings: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    alternativeVersions: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    doujinshis: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    parent: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    editions: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    annuals: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
    cameos: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'sourceSeriesId',
        'sequels',
        'prequels',
        'spinOffs',
        'adaptations',
        'sideStories',
        'characters',
        'contains',
        'others',
        'alternativeSettings',
        'alternativeVersions',
        'doujinshis',
        'parent',
        'editions',
        'annuals',
        'cameos',
      ].includes(key),
    ),
  ),
)

export type RelatedSeriesDto = Schema.Schema.Type<typeof RelatedSeriesDtoSchema>

export const RemapRuleDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    normalizedCblSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cblSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cblVolume: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cblNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    volumeNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    kind: Schema.optionalKey(CblRemapRuleKindSchema),
    chapterRange: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chapterTitleName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chapterIsSpecial: Schema.optionalKey(Schema.Boolean),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    seriesNameAtMapping: Schema.optionalKey(Schema.NullOr(Schema.String)),
    appUserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isGlobal: Schema.optionalKey(Schema.Boolean),
    createdByUserName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'normalizedCblSeriesName',
        'cblSeriesName',
        'cblVolume',
        'cblNumber',
        'seriesId',
        'volumeId',
        'volumeNumber',
        'chapterId',
        'kind',
        'chapterRange',
        'chapterTitleName',
        'chapterIsSpecial',
        'libraryType',
        'seriesNameAtMapping',
        'appUserId',
        'isGlobal',
        'createdByUserName',
        'createdUtc',
      ].includes(key),
    ),
  ),
)

export type RemapRuleDto = Schema.Schema.Type<typeof RemapRuleDtoSchema>

export const RemoveBookmarkForSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesId'].includes(key))))

export type RemoveBookmarkForSeriesDto = Schema.Schema.Type<typeof RemoveBookmarkForSeriesDtoSchema>

export const RenewKavitaPlusLicenseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    billingInterval: KavitaPlusBillingIntervalSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'billingInterval'].includes(key)),
  ),
)

export type RenewKavitaPlusLicenseDto = Schema.Schema.Type<typeof RenewKavitaPlusLicenseDtoSchema>

export const RereadChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    format: Schema.optionalKey(MangaFormatSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['libraryId', 'seriesId', 'volumeId', 'chapterId', 'label', 'format'].includes(key),
    ),
  ),
)

export type RereadChapterDto = Schema.Schema.Type<typeof RereadChapterDtoSchema>

export const RereadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    shouldPrompt: Schema.Boolean,
    timePrompt: Schema.optionalKey(Schema.Boolean),
    fullReread: Schema.optionalKey(Schema.Boolean),
    daysSinceLastRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterOnContinue: Schema.optionalKey(RereadChapterDtoSchema),
    chapterOnReread: Schema.optionalKey(RereadChapterDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'shouldPrompt',
        'timePrompt',
        'fullReread',
        'daysSinceLastRead',
        'chapterOnContinue',
        'chapterOnReread',
      ].includes(key),
    ),
  ),
)

export type RereadDto = Schema.Schema.Type<typeof RereadDtoSchema>

export const ResetPasswordDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    userName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
    oldPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['userName', 'password', 'oldPassword'].includes(key)),
  ),
)

export type ResetPasswordDto = Schema.Schema.Type<typeof ResetPasswordDtoSchema>

export const ReviewScrobbleTargetSchema = Schema.Literals([0, 1, 2]).annotate({
  description: 'Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public',
})

export type ReviewScrobbleTarget = Schema.Schema.Type<typeof ReviewScrobbleTargetSchema>

export const RotateAuthKeyRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    keyLength: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(32),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    expiresUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['keyLength', 'name', 'expiresUtc'].includes(key)),
  ),
)

export type RotateAuthKeyRequestDto = Schema.Schema.Type<typeof RotateAuthKeyRequestDtoSchema>

export const RunMetadataMappingsRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    allLibraries: Schema.optionalKey(Schema.Boolean),
    includedLibraries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    excludedLibraries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['allLibraries', 'includedLibraries', 'excludedLibraries'].includes(key),
    ),
  ),
)

export type RunMetadataMappingsRequestDto = Schema.Schema.Type<
  typeof RunMetadataMappingsRequestDtoSchema
>

export const ScalingOptionSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description:
    'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
})

export type ScalingOption = Schema.Schema.Type<typeof ScalingOptionSchema>

export const ScanFolderDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    folderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    abortOnNoSeriesMatch: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['apiKey', 'folderPath', 'abortOnNoSeriesMatch'].includes(key),
    ),
  ),
)

export type ScanFolderDto = Schema.Schema.Type<typeof ScanFolderDtoSchema>

export const ScrobbleErrorDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    details: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['comment', 'details', 'seriesId', 'chapterId', 'libraryId', 'created'].includes(key),
    ),
  ),
)

export type ScrobbleErrorDto = Schema.Schema.Type<typeof ScrobbleErrorDtoSchema>

export const ScrobbleEventDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isProcessed: Schema.optionalKey(Schema.Boolean),
    volumeNumber: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    chapterNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    rating: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
    readStatus: Schema.optionalKey(ScrobbleReadStatusSchema),
    scrobbleEventType: Schema.optionalKey(ScrobbleEventTypeSchema),
    scrobbleProvider: Schema.optionalKey(ScrobbleProviderSchema),
    isErrored: Schema.optionalKey(Schema.Boolean),
    errorDetails: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'seriesName',
        'seriesId',
        'libraryId',
        'isProcessed',
        'volumeNumber',
        'chapterNumber',
        'lastModifiedUtc',
        'createdUtc',
        'rating',
        'readStatus',
        'scrobbleEventType',
        'scrobbleProvider',
        'isErrored',
        'errorDetails',
      ].includes(key),
    ),
  ),
)

export type ScrobbleEventDto = Schema.Schema.Type<typeof ScrobbleEventDtoSchema>

export const ScrobbleEventSortFieldSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6]).annotate({
  description:
    'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
})

export type ScrobbleEventSortField = Schema.Schema.Type<typeof ScrobbleEventSortFieldSchema>

export const ScrobbleEventFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(ScrobbleEventSortFieldSchema),
    isDescending: Schema.optionalKey(Schema.Boolean),
    query: Schema.optionalKey(Schema.NullOr(Schema.String)),
    includeReviews: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['field', 'isDescending', 'query', 'includeReviews'].includes(key),
    ),
  ),
)

export type ScrobbleEventFilter = Schema.Schema.Type<typeof ScrobbleEventFilterSchema>

export const ScrobbleHoldDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['seriesName', 'seriesId', 'libraryId', 'created', 'createdUtc'].includes(key),
    ),
  ),
)

export type ScrobbleHoldDto = Schema.Schema.Type<typeof ScrobbleHoldDtoSchema>

export const ScrobbleProviderSettingsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    progressScrobbling: Schema.optionalKey(Schema.Boolean),
    wantToReadSync: Schema.optionalKey(Schema.Boolean),
    ratingScrobbling: Schema.optionalKey(Schema.Boolean),
    reviewsScrobbling: Schema.optionalKey(Schema.Boolean),
    reviewScrobbleTarget: Schema.optionalKey(ReviewScrobbleTargetSchema),
    allLibraries: Schema.optionalKey(Schema.Boolean),
    libraries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    highestAgeRating: Schema.optionalKey(AgeRatingSchema),
    inactiveSeriesRule: Schema.optionalKey(ReadStatusTransitionRuleSchema),
    droppedSeriesRule: Schema.optionalKey(ReadStatusTransitionRuleSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'progressScrobbling',
        'wantToReadSync',
        'ratingScrobbling',
        'reviewsScrobbling',
        'reviewScrobbleTarget',
        'allLibraries',
        'libraries',
        'highestAgeRating',
        'inactiveSeriesRule',
        'droppedSeriesRule',
      ].includes(key),
    ),
  ),
)

export type ScrobbleProviderSettingsDto = Schema.Schema.Type<
  typeof ScrobbleProviderSettingsDtoSchema
>

export const ScrobbleProviderDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authenticationToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    refreshToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    validUntilUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastSyncedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasRunScrobbleEventGeneration: Schema.optionalKey(Schema.Boolean),
    scrobbleEventGenerationRan: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    settings: Schema.optionalKey(ScrobbleProviderSettingsDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'provider',
        'userName',
        'authenticationToken',
        'refreshToken',
        'validUntilUtc',
        'lastSyncedUtc',
        'hasRunScrobbleEventGeneration',
        'scrobbleEventGenerationRan',
        'settings',
      ].includes(key),
    ),
  ),
)

export type ScrobbleProviderDto = Schema.Schema.Type<typeof ScrobbleProviderDtoSchema>

export const SearchResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originalName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    format: Schema.optionalKey(MangaFormatSchema),
    libraryName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'seriesId',
        'name',
        'originalName',
        'sortName',
        'localizedName',
        'format',
        'libraryName',
        'libraryId',
        'releaseYear',
        'volumeCount',
        'chapterCount',
      ].includes(key),
    ),
  ),
)

export type SearchResultDto = Schema.Schema.Type<typeof SearchResultDtoSchema>

export const SearchResultGroupDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraries: Schema.optionalKey(Schema.NullOr(Schema.Array(LibraryDtoSchema))),
    series: Schema.optionalKey(Schema.NullOr(Schema.Array(SearchResultDtoSchema))),
    collections: Schema.optionalKey(Schema.NullOr(Schema.Array(AppUserCollectionDtoSchema))),
    readingLists: Schema.optionalKey(Schema.NullOr(Schema.Array(ReadingListDtoSchema))),
    persons: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(GenreTagDtoSchema))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagDtoSchema))),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(MangaFileDtoSchema))),
    chapters: Schema.optionalKey(Schema.NullOr(Schema.Array(ChapterDtoSchema))),
    bookmarks: Schema.optionalKey(Schema.NullOr(Schema.Array(BookmarkSearchResultDtoSchema))),
    annotations: Schema.optionalKey(Schema.NullOr(Schema.Array(AnnotationDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'libraries',
        'series',
        'collections',
        'readingLists',
        'persons',
        'genres',
        'tags',
        'files',
        'chapters',
        'bookmarks',
        'annotations',
      ].includes(key),
    ),
  ),
)

export type SearchResultGroupDto = Schema.Schema.Type<typeof SearchResultGroupDtoSchema>

export const SendSeriesToEmailDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['deviceId', 'seriesId'].includes(key)),
  ),
)

export type SendSeriesToEmailDeviceDto = Schema.Schema.Type<typeof SendSeriesToEmailDeviceDtoSchema>

export const SendToEmailDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['deviceId', 'chapterIds'].includes(key)),
  ),
)

export type SendToEmailDeviceDto = Schema.Schema.Type<typeof SendToEmailDeviceDtoSchema>

export const SeriesByIdsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
)

export type SeriesByIdsDto = Schema.Schema.Type<typeof SeriesByIdsDtoSchema>

export const VolumeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    maxNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
    ),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastModified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapters: Schema.optionalKey(Schema.NullOr(Schema.Array(ChapterDtoSchema))),
    minHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    avgHoursToRead: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    wordCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
    aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    malId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    hardcoverId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metronId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cbrId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'minNumber',
        'maxNumber',
        'name',
        'number',
        'pages',
        'pagesRead',
        'lastModifiedUtc',
        'createdUtc',
        'created',
        'lastModified',
        'seriesId',
        'chapters',
        'minHoursToRead',
        'maxHoursToRead',
        'avgHoursToRead',
        'wordCount',
        'coverImageLocked',
        'hasCoverImage',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'cbrId',
      ].includes(key),
    ),
  ),
)

export type VolumeDto = Schema.Schema.Type<typeof VolumeDtoSchema>

export const SeriesDetailDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    specials: Schema.optionalKey(Schema.NullOr(Schema.Array(ChapterDtoSchema))),
    chapters: Schema.optionalKey(Schema.NullOr(Schema.Array(ChapterDtoSchema))),
    volumes: Schema.optionalKey(Schema.NullOr(Schema.Array(VolumeDtoSchema))),
    storylineChapters: Schema.optionalKey(Schema.NullOr(Schema.Array(ChapterDtoSchema))),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    unreadCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'specials',
        'chapters',
        'volumes',
        'storylineChapters',
        'libraryType',
        'unreadCount',
        'totalCount',
      ].includes(key),
    ),
  ),
)

export type SeriesDetailDto = Schema.Schema.Type<typeof SeriesDetailDtoSchema>

export const SeriesDetailPlusDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    recommendations: Schema.optionalKey(RecommendationDtoSchema),
    reviews: Schema.optionalKey(Schema.NullOr(Schema.Array(UserReviewDtoSchema))),
    ratings: Schema.optionalKey(Schema.NullOr(Schema.Array(RatingDtoSchema))),
    series: Schema.optionalKey(ExternalSeriesDetailDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['recommendations', 'reviews', 'ratings', 'series'].includes(key),
    ),
  ),
)

export type SeriesDetailPlusDto = Schema.Schema.Type<typeof SeriesDetailPlusDtoSchema>

export const SeriesDtoStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(SeriesDtoSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type SeriesDtoStatCount = Schema.Schema.Type<typeof SeriesDtoStatCountSchema>

export const SeriesFilterFieldSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26,
  27, 28, 29, 30, 31, 32, 33, 34,
]).annotate({
  description:
    'Members:\n- `0` — Summary\n- `1` — SeriesName\n- `2` — PublicationStatus\n- `3` — Languages\n- `4` — AgeRating\n- `5` — UserRating\n- `6` — Tags\n- `7` — CollectionTags\n- `8` — Translators\n- `9` — Characters\n- `10` — Publisher\n- `11` — Editor\n- `12` — CoverArtist\n- `13` — Letterer\n- `14` — Colorist\n- `15` — Inker\n- `16` — Penciller\n- `17` — Writers\n- `18` — Genres\n- `19` — Libraries\n- `20` — ReadProgress\n- `21` — Formats\n- `22` — ReleaseYear\n- `23` — ReadTime\n- `24` — Path\n- `25` — FilePath\n- `26` — WantToRead\n- `27` — ReadingDate\n- `28` — AverageRating\n- `29` — Imprint\n- `30` — Team\n- `31` — Location\n- `32` — ReadLast\n- `33` — FileSize\n- `34` — CollapseSeriesRelationships',
})

export type SeriesFilterField = Schema.Schema.Type<typeof SeriesFilterFieldSchema>

export const SeriesFilterStatementDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comparison: Schema.optionalKey(FilterComparisonSchema),
    field: Schema.optionalKey(SeriesFilterFieldSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comparison', 'field', 'value'].includes(key)),
  ),
)

export type SeriesFilterStatementDto = Schema.Schema.Type<typeof SeriesFilterStatementDtoSchema>

export const SeriesSortFieldSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).annotate({
  description:
    'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
})

export type SeriesSortField = Schema.Schema.Type<typeof SeriesSortFieldSchema>

export const SeriesSortOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sortField: Schema.optionalKey(SeriesSortFieldSchema),
    isAscending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sortField', 'isAscending'].includes(key)),
  ),
)

export type SeriesSortOptionDto = Schema.Schema.Type<typeof SeriesSortOptionDtoSchema>

export const SeriesFilterV2DtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statements: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesFilterStatementDtoSchema))),
    combination: Schema.optionalKey(FilterCombinationSchema),
    sortOptions: Schema.optionalKey(SeriesSortOptionDtoSchema),
    entityType: Schema.optionalKey(FilterEntityTypeSchema),
    limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'statements', 'combination', 'sortOptions', 'entityType', 'limitTo'].includes(
        key,
      ),
    ),
  ),
)

export type SeriesFilterV2Dto = Schema.Schema.Type<typeof SeriesFilterV2DtoSchema>

export const SeriesMetadataDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(GenreTagDtoSchema))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagDtoSchema))),
    writers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    coverArtists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    publishers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    characters: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    pencillers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    inkers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    imprints: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    colorists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    letterers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    editors: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    translators: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    teams: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    locations: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    ageRating: Schema.optionalKey(AgeRatingSchema),
    releaseYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    maxCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    publicationStatus: Schema.optionalKey(PublicationStatusSchema),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.String)),
    languageLocked: Schema.optionalKey(Schema.Boolean),
    summaryLocked: Schema.optionalKey(Schema.Boolean),
    ageRatingLocked: Schema.optionalKey(Schema.Boolean),
    publicationStatusLocked: Schema.optionalKey(Schema.Boolean),
    genresLocked: Schema.optionalKey(Schema.Boolean),
    tagsLocked: Schema.optionalKey(Schema.Boolean),
    writerLocked: Schema.optionalKey(Schema.Boolean),
    characterLocked: Schema.optionalKey(Schema.Boolean),
    coloristLocked: Schema.optionalKey(Schema.Boolean),
    editorLocked: Schema.optionalKey(Schema.Boolean),
    inkerLocked: Schema.optionalKey(Schema.Boolean),
    imprintLocked: Schema.optionalKey(Schema.Boolean),
    lettererLocked: Schema.optionalKey(Schema.Boolean),
    pencillerLocked: Schema.optionalKey(Schema.Boolean),
    publisherLocked: Schema.optionalKey(Schema.Boolean),
    translatorLocked: Schema.optionalKey(Schema.Boolean),
    teamLocked: Schema.optionalKey(Schema.Boolean),
    locationLocked: Schema.optionalKey(Schema.Boolean),
    coverArtistLocked: Schema.optionalKey(Schema.Boolean),
    releaseYearLocked: Schema.optionalKey(Schema.Boolean),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'summary',
        'genres',
        'tags',
        'writers',
        'coverArtists',
        'publishers',
        'characters',
        'pencillers',
        'inkers',
        'imprints',
        'colorists',
        'letterers',
        'editors',
        'translators',
        'teams',
        'locations',
        'ageRating',
        'releaseYear',
        'language',
        'maxCount',
        'totalCount',
        'publicationStatus',
        'webLinks',
        'languageLocked',
        'summaryLocked',
        'ageRatingLocked',
        'publicationStatusLocked',
        'genresLocked',
        'tagsLocked',
        'writerLocked',
        'characterLocked',
        'coloristLocked',
        'editorLocked',
        'inkerLocked',
        'imprintLocked',
        'lettererLocked',
        'pencillerLocked',
        'publisherLocked',
        'translatorLocked',
        'teamLocked',
        'locationLocked',
        'coverArtistLocked',
        'releaseYearLocked',
        'seriesId',
      ].includes(key),
    ),
  ),
)

export type SeriesMetadataDto = Schema.Schema.Type<typeof SeriesMetadataDtoSchema>

export const ServerInfoSlimDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    installId: Schema.NullOr(Schema.String),
    isDocker: Schema.optionalKey(Schema.Boolean),
    kavitaVersion: Schema.NullOr(Schema.String),
    firstInstallDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    firstInstallVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'installId',
        'isDocker',
        'kavitaVersion',
        'firstInstallDate',
        'firstInstallVersion',
      ].includes(key),
    ),
  ),
)

export type ServerInfoSlimDto = Schema.Schema.Type<typeof ServerInfoSlimDtoSchema>

export const SmtpConfigDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    senderAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    senderDisplayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    host: Schema.optionalKey(Schema.NullOr(Schema.String)),
    port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    enableSsl: Schema.optionalKey(Schema.Boolean),
    sizeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    customizedTemplates: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'senderAddress',
        'senderDisplayName',
        'userName',
        'password',
        'host',
        'port',
        'enableSsl',
        'sizeLimit',
        'customizedTemplates',
      ].includes(key),
    ),
  ),
)

export type SmtpConfigDto = Schema.Schema.Type<typeof SmtpConfigDtoSchema>

export const ServerSettingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    cacheDirectory: Schema.optionalKey(Schema.NullOr(Schema.String)),
    taskScan: Schema.optionalKey(Schema.NullOr(Schema.String)),
    taskBackup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    taskCleanup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    taskCblSync: Schema.optionalKey(Schema.NullOr(Schema.String)),
    taskCompositeCovers: Schema.optionalKey(Schema.NullOr(Schema.String)),
    loggingLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ipAddresses: Schema.optionalKey(Schema.NullOr(Schema.String)),
    allowStatCollection: Schema.optionalKey(Schema.Boolean),
    enableOpds: Schema.optionalKey(Schema.Boolean),
    baseUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookmarksDirectory: Schema.optionalKey(Schema.NullOr(Schema.String)),
    installVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    installId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    encodeMediaAs: Schema.optionalKey(EncodeFormatSchema),
    totalBackups: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    enableFolderWatching: Schema.optionalKey(Schema.Boolean),
    totalLogs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hostName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cacheSize: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    onDeckProgressDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    onDeckUpdateDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    coverImageSize: Schema.optionalKey(CoverImageSizeSchema),
    pdfRenderResolution: Schema.optionalKey(PdfRenderResolutionSchema),
    smtpConfig: Schema.optionalKey(SmtpConfigDtoSchema),
    oidcConfig: Schema.optionalKey(OidcConfigDtoSchema),
    enableKobo: Schema.optionalKey(Schema.Boolean),
    enableKepubify: Schema.optionalKey(Schema.Boolean),
    firstInstallDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    firstInstallVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statsApiHits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cacheDirectory',
        'taskScan',
        'taskBackup',
        'taskCleanup',
        'taskCblSync',
        'taskCompositeCovers',
        'loggingLevel',
        'port',
        'ipAddresses',
        'allowStatCollection',
        'enableOpds',
        'baseUrl',
        'bookmarksDirectory',
        'installVersion',
        'installId',
        'encodeMediaAs',
        'totalBackups',
        'enableFolderWatching',
        'totalLogs',
        'hostName',
        'cacheSize',
        'onDeckProgressDays',
        'onDeckUpdateDays',
        'coverImageSize',
        'pdfRenderResolution',
        'smtpConfig',
        'oidcConfig',
        'enableKobo',
        'enableKepubify',
        'firstInstallDate',
        'firstInstallVersion',
        'statsApiHits',
      ].includes(key),
    ),
  ),
)

export type ServerSettingDto = Schema.Schema.Type<typeof ServerSettingDtoSchema>

export const ServerStatisticsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    volumeCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    seriesCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalFiles: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalSize: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalGenres: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalTags: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalPeople: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalReadingTime: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chapterCount',
        'volumeCount',
        'seriesCount',
        'totalFiles',
        'totalSize',
        'totalGenres',
        'totalTags',
        'totalPeople',
        'totalReadingTime',
      ].includes(key),
    ),
  ),
)

export type ServerStatisticsDto = Schema.Schema.Type<typeof ServerStatisticsDtoSchema>

export const SideNavStreamTypeSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9]).annotate({
  description:
    'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
})

export type SideNavStreamType = Schema.Schema.Type<typeof SideNavStreamTypeSchema>

export const SideNavStreamDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.NullOr(Schema.String),
    isProvided: Schema.optionalKey(Schema.Boolean),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    smartFilterEncoded: Schema.optionalKey(Schema.NullOr(Schema.String)),
    smartFilterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    externalSourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    externalSource: Schema.optionalKey(ExternalSourceDtoSchema),
    streamType: Schema.optionalKey(SideNavStreamTypeSchema),
    visible: Schema.optionalKey(Schema.Boolean),
    libraryId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    library: Schema.optionalKey(LibraryDtoSchema),
    entityType: Schema.optionalKey(FilterEntityTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'isProvided',
        'order',
        'smartFilterEncoded',
        'smartFilterId',
        'externalSourceId',
        'externalSource',
        'streamType',
        'visible',
        'libraryId',
        'library',
        'entityType',
      ].includes(key),
    ),
  ),
)

export type SideNavStreamDto = Schema.Schema.Type<typeof SideNavStreamDtoSchema>

export const ThemeProviderSchema = Schema.Literals([1, 2]).annotate({
  description: 'Members:\n- `1` — System\n- `2` — Custom',
})

export type ThemeProvider = Schema.Schema.Type<typeof ThemeProviderSchema>

export const SiteThemeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.NullOr(Schema.String),
    normalizedName: Schema.NullOr(Schema.String),
    fileName: Schema.NullOr(Schema.String),
    isDefault: Schema.optionalKey(Schema.Boolean),
    provider: Schema.optionalKey(ThemeProviderSchema),
    previewUrls: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    author: Schema.optionalKey(Schema.NullOr(Schema.String)),
    compatibleVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    selector: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'normalizedName',
        'fileName',
        'isDefault',
        'provider',
        'previewUrls',
        'description',
        'author',
        'compatibleVersion',
        'selector',
      ].includes(key),
    ),
  ),
)

export type SiteThemeDto = Schema.Schema.Type<typeof SiteThemeDtoSchema>

export const SmartFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.NullOr(Schema.String),
    filter: Schema.NullOr(Schema.String),
    entityType: FilterEntityTypeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'filter', 'entityType'].includes(key)),
  ),
)

export type SmartFilterDto = Schema.Schema.Type<typeof SmartFilterDtoSchema>

export const StatBucketDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    rangeStart: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rangeEnd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    percentage: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['rangeStart', 'rangeEnd', 'count', 'percentage'].includes(key),
    ),
  ),
)

export type StatBucketDto = Schema.Schema.Type<typeof StatBucketDtoSchema>

export const SpreadStatsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    buckets: Schema.optionalKey(Schema.NullOr(Schema.Array(StatBucketDtoSchema))),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['buckets', 'totalCount'].includes(key)),
  ),
)

export type SpreadStatsDto = Schema.Schema.Type<typeof SpreadStatsDtoSchema>

export const StandaloneChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    range: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
    ),
    minNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    maxNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    sortOrder: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isSpecial: Schema.optionalKey(Schema.Boolean),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(MangaFileDtoSchema))),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalReads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastReadingProgressUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastReadingProgress: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    titleName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ageRating: Schema.optionalKey(AgeRatingSchema),
    wordCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    minHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    avgHoursToRead: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isbn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    writers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    coverArtists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    publishers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    characters: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    pencillers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    inkers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    imprints: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    colorists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    letterers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    editors: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    translators: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    teams: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    locations: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(GenreTagDtoSchema))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagDtoSchema))),
    publicationStatus: Schema.optionalKey(PublicationStatusSchema),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    languageLocked: Schema.optionalKey(Schema.Boolean),
    summaryLocked: Schema.optionalKey(Schema.Boolean),
    ageRatingLocked: Schema.optionalKey(Schema.Boolean),
    publicationStatusLocked: Schema.optionalKey(Schema.Boolean),
    genresLocked: Schema.optionalKey(Schema.Boolean),
    tagsLocked: Schema.optionalKey(Schema.Boolean),
    writerLocked: Schema.optionalKey(Schema.Boolean),
    characterLocked: Schema.optionalKey(Schema.Boolean),
    coloristLocked: Schema.optionalKey(Schema.Boolean),
    editorLocked: Schema.optionalKey(Schema.Boolean),
    inkerLocked: Schema.optionalKey(Schema.Boolean),
    imprintLocked: Schema.optionalKey(Schema.Boolean),
    lettererLocked: Schema.optionalKey(Schema.Boolean),
    pencillerLocked: Schema.optionalKey(Schema.Boolean),
    publisherLocked: Schema.optionalKey(Schema.Boolean),
    translatorLocked: Schema.optionalKey(Schema.Boolean),
    teamLocked: Schema.optionalKey(Schema.Boolean),
    locationLocked: Schema.optionalKey(Schema.Boolean),
    coverArtistLocked: Schema.optionalKey(Schema.Boolean),
    releaseDateLocked: Schema.optionalKey(Schema.Boolean),
    titleNameLocked: Schema.optionalKey(Schema.Boolean),
    sortOrderLocked: Schema.optionalKey(Schema.Boolean),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
    format: Schema.optionalKey(MangaFormatSchema),
    aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    malId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    hardcoverId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metronId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cbrId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
    volumeTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'range',
        'number',
        'minNumber',
        'maxNumber',
        'sortOrder',
        'pages',
        'isSpecial',
        'title',
        'files',
        'pagesRead',
        'totalReads',
        'lastReadingProgressUtc',
        'lastReadingProgress',
        'coverImageLocked',
        'volumeId',
        'createdUtc',
        'lastModifiedUtc',
        'created',
        'releaseDate',
        'titleName',
        'summary',
        'ageRating',
        'wordCount',
        'minHoursToRead',
        'maxHoursToRead',
        'avgHoursToRead',
        'webLinks',
        'isbn',
        'writers',
        'coverArtists',
        'publishers',
        'characters',
        'pencillers',
        'inkers',
        'imprints',
        'colorists',
        'letterers',
        'editors',
        'translators',
        'teams',
        'locations',
        'genres',
        'tags',
        'publicationStatus',
        'language',
        'count',
        'totalCount',
        'languageLocked',
        'summaryLocked',
        'ageRatingLocked',
        'publicationStatusLocked',
        'genresLocked',
        'tagsLocked',
        'writerLocked',
        'characterLocked',
        'coloristLocked',
        'editorLocked',
        'inkerLocked',
        'imprintLocked',
        'lettererLocked',
        'pencillerLocked',
        'publisherLocked',
        'translatorLocked',
        'teamLocked',
        'locationLocked',
        'coverArtistLocked',
        'releaseDateLocked',
        'titleNameLocked',
        'sortOrderLocked',
        'hasCoverImage',
        'format',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'cbrId',
        'seriesId',
        'libraryId',
        'libraryType',
        'volumeTitle',
      ].includes(key),
    ),
  ),
)

export type StandaloneChapterDto = Schema.Schema.Type<typeof StandaloneChapterDtoSchema>

export const StringStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type StringStatCount = Schema.Schema.Type<typeof StringStatCountSchema>

export const StringBreakDownDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(StringStatCountSchema))),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalOptions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    missing: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'total', 'totalOptions', 'missing'].includes(key)),
  ),
)

export type StringBreakDownDto = Schema.Schema.Type<typeof StringBreakDownDtoSchema>

export const TachiyomiChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    range: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    maxNumber: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    sortOrder: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    pages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isSpecial: Schema.optionalKey(Schema.Boolean),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(MangaFileDtoSchema))),
    pagesRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalReads: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastReadingProgressUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastReadingProgress: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastModifiedUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    titleName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ageRating: Schema.optionalKey(AgeRatingSchema),
    wordCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    volumeTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maxHoursToRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    avgHoursToRead: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isbn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    writers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    coverArtists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    publishers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    characters: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    pencillers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    inkers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    imprints: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    colorists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    letterers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    editors: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    translators: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    teams: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    locations: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(GenreTagDtoSchema))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagDtoSchema))),
    publicationStatus: Schema.optionalKey(PublicationStatusSchema),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    languageLocked: Schema.optionalKey(Schema.Boolean),
    summaryLocked: Schema.optionalKey(Schema.Boolean),
    ageRatingLocked: Schema.optionalKey(Schema.Boolean),
    publicationStatusLocked: Schema.optionalKey(Schema.Boolean),
    genresLocked: Schema.optionalKey(Schema.Boolean),
    tagsLocked: Schema.optionalKey(Schema.Boolean),
    writerLocked: Schema.optionalKey(Schema.Boolean),
    characterLocked: Schema.optionalKey(Schema.Boolean),
    coloristLocked: Schema.optionalKey(Schema.Boolean),
    editorLocked: Schema.optionalKey(Schema.Boolean),
    inkerLocked: Schema.optionalKey(Schema.Boolean),
    imprintLocked: Schema.optionalKey(Schema.Boolean),
    lettererLocked: Schema.optionalKey(Schema.Boolean),
    pencillerLocked: Schema.optionalKey(Schema.Boolean),
    publisherLocked: Schema.optionalKey(Schema.Boolean),
    translatorLocked: Schema.optionalKey(Schema.Boolean),
    teamLocked: Schema.optionalKey(Schema.Boolean),
    locationLocked: Schema.optionalKey(Schema.Boolean),
    coverArtistLocked: Schema.optionalKey(Schema.Boolean),
    releaseDateLocked: Schema.optionalKey(Schema.Boolean),
    titleNameLocked: Schema.optionalKey(Schema.Boolean),
    sortOrderLocked: Schema.optionalKey(Schema.Boolean),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
    format: Schema.optionalKey(MangaFormatSchema),
    aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    malId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    hardcoverId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metronId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cbrId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'range',
        'minNumber',
        'maxNumber',
        'sortOrder',
        'pages',
        'isSpecial',
        'title',
        'files',
        'pagesRead',
        'totalReads',
        'lastReadingProgressUtc',
        'lastReadingProgress',
        'coverImageLocked',
        'volumeId',
        'createdUtc',
        'lastModifiedUtc',
        'created',
        'releaseDate',
        'titleName',
        'summary',
        'ageRating',
        'wordCount',
        'volumeTitle',
        'minHoursToRead',
        'maxHoursToRead',
        'avgHoursToRead',
        'webLinks',
        'isbn',
        'writers',
        'coverArtists',
        'publishers',
        'characters',
        'pencillers',
        'inkers',
        'imprints',
        'colorists',
        'letterers',
        'editors',
        'translators',
        'teams',
        'locations',
        'genres',
        'tags',
        'publicationStatus',
        'language',
        'count',
        'totalCount',
        'languageLocked',
        'summaryLocked',
        'ageRatingLocked',
        'publicationStatusLocked',
        'genresLocked',
        'tagsLocked',
        'writerLocked',
        'characterLocked',
        'coloristLocked',
        'editorLocked',
        'inkerLocked',
        'imprintLocked',
        'lettererLocked',
        'pencillerLocked',
        'publisherLocked',
        'translatorLocked',
        'teamLocked',
        'locationLocked',
        'coverArtistLocked',
        'releaseDateLocked',
        'titleNameLocked',
        'sortOrderLocked',
        'hasCoverImage',
        'format',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'cbrId',
        'number',
      ].includes(key),
    ),
  ),
)

export type TachiyomiChapterDto = Schema.Schema.Type<typeof TachiyomiChapterDtoSchema>

export const TagDtoStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(TagDtoSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type TagDtoStatCount = Schema.Schema.Type<typeof TagDtoStatCountSchema>

export const TokenRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    token: Schema.optionalKey(Schema.NullOr(Schema.String)),
    refreshToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['token', 'refreshToken'].includes(key)),
  ),
)

export type TokenRequestDto = Schema.Schema.Type<typeof TokenRequestDtoSchema>

export const TokenValidityInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    validUntilUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['provider', 'validUntilUtc'].includes(key)),
  ),
)

export type TokenValidityInfoDto = Schema.Schema.Type<typeof TokenValidityInfoDtoSchema>

export const TopReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    comicsTime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    booksTime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    mangaTime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['userId', 'username', 'comicsTime', 'booksTime', 'mangaTime'].includes(key),
    ),
  ),
)

export type TopReadDto = Schema.Schema.Type<typeof TopReadDtoSchema>

export const UndoKoboRemoveBookDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    syncPointId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    undoBookIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['syncPointId', 'undoBookIds'].includes(key)),
  ),
)

export type UndoKoboRemoveBookDto = Schema.Schema.Type<typeof UndoKoboRemoveBookDtoSchema>

export const UpdateAgeRestrictionDtoSchema = Schema.StructWithRest(
  Schema.Struct({ ageRating: AgeRatingSchema, includeUnknowns: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ageRating', 'includeUnknowns'].includes(key)),
  ),
)

export type UpdateAgeRestrictionDto = Schema.Schema.Type<typeof UpdateAgeRestrictionDtoSchema>

export const UpdateChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(GenreTagDtoSchema))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(TagDtoSchema))),
    writers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    coverArtists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    publishers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    characters: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    pencillers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    inkers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    imprints: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    colorists: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    letterers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    editors: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    translators: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    teams: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    locations: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
    ageRating: Schema.optionalKey(AgeRatingSchema),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ageRatingLocked: Schema.optionalKey(Schema.Boolean),
    titleNameLocked: Schema.optionalKey(Schema.Boolean),
    genresLocked: Schema.optionalKey(Schema.Boolean),
    tagsLocked: Schema.optionalKey(Schema.Boolean),
    writerLocked: Schema.optionalKey(Schema.Boolean),
    characterLocked: Schema.optionalKey(Schema.Boolean),
    coloristLocked: Schema.optionalKey(Schema.Boolean),
    editorLocked: Schema.optionalKey(Schema.Boolean),
    inkerLocked: Schema.optionalKey(Schema.Boolean),
    imprintLocked: Schema.optionalKey(Schema.Boolean),
    lettererLocked: Schema.optionalKey(Schema.Boolean),
    pencillerLocked: Schema.optionalKey(Schema.Boolean),
    publisherLocked: Schema.optionalKey(Schema.Boolean),
    translatorLocked: Schema.optionalKey(Schema.Boolean),
    teamLocked: Schema.optionalKey(Schema.Boolean),
    locationLocked: Schema.optionalKey(Schema.Boolean),
    coverArtistLocked: Schema.optionalKey(Schema.Boolean),
    languageLocked: Schema.optionalKey(Schema.Boolean),
    summaryLocked: Schema.optionalKey(Schema.Boolean),
    isbnLocked: Schema.optionalKey(Schema.Boolean),
    releaseDateLocked: Schema.optionalKey(Schema.Boolean),
    sortOrder: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    sortOrderLocked: Schema.optionalKey(Schema.Boolean),
    webLinks: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isbn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    titleName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    malId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    metronId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    cbrId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'summary',
        'genres',
        'tags',
        'writers',
        'coverArtists',
        'publishers',
        'characters',
        'pencillers',
        'inkers',
        'imprints',
        'colorists',
        'letterers',
        'editors',
        'translators',
        'teams',
        'locations',
        'ageRating',
        'language',
        'ageRatingLocked',
        'titleNameLocked',
        'genresLocked',
        'tagsLocked',
        'writerLocked',
        'characterLocked',
        'coloristLocked',
        'editorLocked',
        'inkerLocked',
        'imprintLocked',
        'lettererLocked',
        'pencillerLocked',
        'publisherLocked',
        'translatorLocked',
        'teamLocked',
        'locationLocked',
        'coverArtistLocked',
        'languageLocked',
        'summaryLocked',
        'isbnLocked',
        'releaseDateLocked',
        'sortOrder',
        'sortOrderLocked',
        'webLinks',
        'isbn',
        'releaseDate',
        'titleName',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'cbrId',
      ].includes(key),
    ),
  ),
)

export type UpdateChapterDto = Schema.Schema.Type<typeof UpdateChapterDtoSchema>

export const UpdateClientDeviceNameDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['deviceId', 'name'].includes(key)),
  ),
)

export type UpdateClientDeviceNameDto = Schema.Schema.Type<typeof UpdateClientDeviceNameDtoSchema>

export const UpdateDefaultThemeDtoSchema = Schema.StructWithRest(
  Schema.Struct({ themeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['themeId'].includes(key))))

export type UpdateDefaultThemeDto = Schema.Schema.Type<typeof UpdateDefaultThemeDtoSchema>

export const UpdateEmailDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    platform: EmailDevicePlatformSchema,
    emailAddress: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'platform', 'emailAddress'].includes(key)),
  ),
)

export type UpdateEmailDeviceDto = Schema.Schema.Type<typeof UpdateEmailDeviceDtoSchema>

export const UpdateEmailDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'password'].includes(key)),
  ),
)

export type UpdateEmailDto = Schema.Schema.Type<typeof UpdateEmailDtoSchema>

export const UpdateKepubifyDtoSchema = Schema.StructWithRest(
  Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type UpdateKepubifyDto = Schema.Schema.Type<typeof UpdateKepubifyDtoSchema>

export const UpdateLibraryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    type: LibraryTypeSchema,
    folders: Schema.Array(Schema.String),
    folderWatchMode: Schema.optionalKey(FolderWatchModeSchema),
    includeInDashboard: Schema.Boolean,
    includeInSearch: Schema.Boolean,
    manageCollections: Schema.Boolean,
    manageReadingLists: Schema.Boolean,
    allowScrobbling: Schema.Boolean,
    allowMetadataMatching: Schema.Boolean,
    enableMetadata: Schema.Boolean,
    removePrefixForSortName: Schema.Boolean,
    inheritWebLinksFromFirstChapter: Schema.Boolean,
    defaultLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    metadataProvider: Schema.optionalKey(MetadataProviderSchema),
    fileGroupTypes: Schema.Array(FileTypeGroupSchema),
    excludePatterns: Schema.Array(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'type',
        'folders',
        'folderWatchMode',
        'includeInDashboard',
        'includeInSearch',
        'manageCollections',
        'manageReadingLists',
        'allowScrobbling',
        'allowMetadataMatching',
        'enableMetadata',
        'removePrefixForSortName',
        'inheritWebLinksFromFirstChapter',
        'defaultLanguage',
        'metadataProvider',
        'fileGroupTypes',
        'excludePatterns',
      ].includes(key),
    ),
  ),
)

export type UpdateLibraryDto = Schema.Schema.Type<typeof UpdateLibraryDtoSchema>

export const UpdateLibraryForUserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.NullOr(Schema.String),
    selectedLibraries: Schema.NullOr(Schema.Array(LibraryDtoSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['username', 'selectedLibraries'].includes(key)),
  ),
)

export type UpdateLibraryForUserDto = Schema.Schema.Type<typeof UpdateLibraryForUserDtoSchema>

export const UpdateLicenseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    license: Schema.NullOr(Schema.String),
    email: Schema.NullOr(Schema.String),
    discordId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['license', 'email', 'discordId'].includes(key)),
  ),
)

export type UpdateLicenseDto = Schema.Schema.Type<typeof UpdateLicenseDtoSchema>

export const UpdateNotificationDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    currentVersion: Schema.NullOr(Schema.String),
    updateVersion: Schema.NullOr(Schema.String),
    updateBody: Schema.NullOr(Schema.String),
    updateTitle: Schema.NullOr(Schema.String),
    updateUrl: Schema.NullOr(Schema.String),
    isDocker: Schema.optionalKey(Schema.Boolean),
    isPrerelease: Schema.optionalKey(Schema.Boolean),
    publishDate: Schema.NullOr(Schema.String),
    isOnNightlyInRelease: Schema.optionalKey(Schema.Boolean),
    isReleaseNewer: Schema.optionalKey(Schema.Boolean),
    isReleaseEqual: Schema.optionalKey(Schema.Boolean),
    added: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    removed: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    changed: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    fixed: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    theme: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    developer: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    api: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    featureRequests: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    knownIssues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    blogPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'currentVersion',
        'updateVersion',
        'updateBody',
        'updateTitle',
        'updateUrl',
        'isDocker',
        'isPrerelease',
        'publishDate',
        'isOnNightlyInRelease',
        'isReleaseNewer',
        'isReleaseEqual',
        'added',
        'removed',
        'changed',
        'fixed',
        'theme',
        'developer',
        'api',
        'featureRequests',
        'knownIssues',
        'blogPart',
      ].includes(key),
    ),
  ),
)

export type UpdateNotificationDto = Schema.Schema.Type<typeof UpdateNotificationDtoSchema>

export const UpdatePersonDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()),
    coverImageLocked: Schema.Boolean,
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    aliases: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    malId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asin: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'coverImageLocked',
        'name',
        'aliases',
        'description',
        'aniListId',
        'malId',
        'hardcoverId',
        'asin',
      ].includes(key),
    ),
  ),
)

export type UpdatePersonDto = Schema.Schema.Type<typeof UpdatePersonDtoSchema>

export const UpdateRatingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    userRating: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['seriesId', 'chapterId', 'userRating'].includes(key)),
  ),
)

export type UpdateRatingDto = Schema.Schema.Type<typeof UpdateRatingDtoSchema>

export const UpdateReadingListByChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['chapterId', 'seriesId', 'readingListId'].includes(key)),
  ),
)

export type UpdateReadingListByChapterDto = Schema.Schema.Type<
  typeof UpdateReadingListByChapterDtoSchema
>

export const UpdateReadingListByMultipleDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    chapterIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['seriesId', 'readingListId', 'volumeIds', 'chapterIds'].includes(key),
    ),
  ),
)

export type UpdateReadingListByMultipleDto = Schema.Schema.Type<
  typeof UpdateReadingListByMultipleDtoSchema
>

export const UpdateReadingListByMultipleSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['readingListId', 'seriesIds'].includes(key)),
  ),
)

export type UpdateReadingListByMultipleSeriesDto = Schema.Schema.Type<
  typeof UpdateReadingListByMultipleSeriesDtoSchema
>

export const UpdateReadingListBySeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['seriesId', 'readingListId'].includes(key)),
  ),
)

export type UpdateReadingListBySeriesDto = Schema.Schema.Type<
  typeof UpdateReadingListBySeriesDtoSchema
>

export const UpdateReadingListByVolumeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['volumeId', 'seriesId', 'readingListId'].includes(key)),
  ),
)

export type UpdateReadingListByVolumeDto = Schema.Schema.Type<
  typeof UpdateReadingListByVolumeDtoSchema
>

export const UpdateReadingListDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    readingListId: Schema.Number.check(Schema.isInt32()),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    promoted: Schema.optionalKey(Schema.Boolean),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    startingMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    startingYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endingMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    endingYear: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'readingListId',
        'title',
        'summary',
        'promoted',
        'coverImageLocked',
        'startingMonth',
        'startingYear',
        'endingMonth',
        'endingYear',
        'tags',
      ].includes(key),
    ),
  ),
)

export type UpdateReadingListDto = Schema.Schema.Type<typeof UpdateReadingListDtoSchema>

export const UpdateReadingListPositionSchema = Schema.StructWithRest(
  Schema.Struct({
    readingListId: Schema.Number.check(Schema.isInt32()),
    readingListItemId: Schema.Number.check(Schema.isInt32()),
    fromPosition: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    toPosition: Schema.Number.check(Schema.isInt32()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['readingListId', 'readingListItemId', 'fromPosition', 'toPosition'].includes(key),
    ),
  ),
)

export type UpdateReadingListPosition = Schema.Schema.Type<typeof UpdateReadingListPositionSchema>

export const UpdateRelatedSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    adaptations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    characters: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    contains: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    others: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    prequels: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    sequels: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    sideStories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    spinOffs: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    alternativeSettings: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    alternativeVersions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    doujinshis: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    editions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    annuals: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    cameos: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'seriesId',
        'adaptations',
        'characters',
        'contains',
        'others',
        'prequels',
        'sequels',
        'sideStories',
        'spinOffs',
        'alternativeSettings',
        'alternativeVersions',
        'doujinshis',
        'editions',
        'annuals',
        'cameos',
      ].includes(key),
    ),
  ),
)

export type UpdateRelatedSeriesDto = Schema.Schema.Type<typeof UpdateRelatedSeriesDtoSchema>

export const UpdateRemapRuleDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    cblSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    volumeId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    cblVolume: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cblNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cblSeriesName', 'seriesId', 'volumeId', 'chapterId', 'cblVolume', 'cblNumber'].includes(
        key,
      ),
    ),
  ),
)

export type UpdateRemapRuleDto = Schema.Schema.Type<typeof UpdateRemapRuleDtoSchema>

export const UpdateScrobbleProviderDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: ScrobbleProviderSchema,
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authenticationToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    refreshToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['provider', 'userName', 'authenticationToken', 'refreshToken'].includes(key),
    ),
  ),
)

export type UpdateScrobbleProviderDto = Schema.Schema.Type<typeof UpdateScrobbleProviderDtoSchema>

export const UpdateSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    coverImageLocked: Schema.optionalKey(Schema.Boolean),
    nameLocked: Schema.optionalKey(Schema.Boolean),
    sortNameLocked: Schema.optionalKey(Schema.Boolean),
    localizedNameLocked: Schema.optionalKey(Schema.Boolean),
    metadataProviderOverride: Schema.optionalKey(MetadataProviderSchema),
    aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    malId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    metronId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    cbrId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'localizedName',
        'sortName',
        'coverImageLocked',
        'nameLocked',
        'sortNameLocked',
        'localizedNameLocked',
        'metadataProviderOverride',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'cbrId',
      ].includes(key),
    ),
  ),
)

export type UpdateSeriesDto = Schema.Schema.Type<typeof UpdateSeriesDtoSchema>

export const UpdateSeriesForTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.optionalKey(AppUserCollectionDtoSchema),
    seriesIdsToRemove: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['tag', 'seriesIdsToRemove'].includes(key)),
  ),
)

export type UpdateSeriesForTagDto = Schema.Schema.Type<typeof UpdateSeriesForTagDtoSchema>

export const UpdateSeriesMetadataDtoSchema = Schema.StructWithRest(
  Schema.Struct({ seriesMetadata: Schema.optionalKey(SeriesMetadataDtoSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesMetadata'].includes(key))),
)

export type UpdateSeriesMetadataDto = Schema.Schema.Type<typeof UpdateSeriesMetadataDtoSchema>

export const UpdateStreamPositionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    streamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    fromPosition: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    toPosition: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    positionIncludesInvisible: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['streamName', 'id', 'fromPosition', 'toPosition', 'positionIncludesInvisible'].includes(key),
    ),
  ),
)

export type UpdateStreamPositionDto = Schema.Schema.Type<typeof UpdateStreamPositionDtoSchema>

export const UpdateUserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    roles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    libraries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    ageRestriction: Schema.optionalKey(AgeRestrictionDtoSchema),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    identityProvider: Schema.optionalKey(IdentityProviderSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'userId',
        'username',
        'roles',
        'libraries',
        'ageRestriction',
        'email',
        'identityProvider',
      ].includes(key),
    ),
  ),
)

export type UpdateUserDto = Schema.Schema.Type<typeof UpdateUserDtoSchema>

export const UpdateUserReviewDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    body: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['seriesId', 'chapterId', 'body'].includes(key)),
  ),
)

export type UpdateUserReviewDto = Schema.Schema.Type<typeof UpdateUserReviewDtoSchema>

export const UpdateUsernameRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({ username: Schema.NullOr(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))))

export type UpdateUsernameRequestDto = Schema.Schema.Type<typeof UpdateUsernameRequestDtoSchema>

export const UpdateVolumeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    malId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    metronId: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    ),
    comicVineId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mangaBakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    cbrId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'aniListId',
        'malId',
        'hardcoverId',
        'metronId',
        'comicVineId',
        'mangaBakaId',
        'cbrId',
      ].includes(key),
    ),
  ),
)

export type UpdateVolumeDto = Schema.Schema.Type<typeof UpdateVolumeDtoSchema>

export const UpdateWantToReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
)

export type UpdateWantToReadDto = Schema.Schema.Type<typeof UpdateWantToReadDtoSchema>

export const UploadCoverFileDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lockCover: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'url', 'fileName', 'lockCover'].includes(key)),
  ),
)

export type UploadCoverFileDto = Schema.Schema.Type<typeof UploadCoverFileDtoSchema>

export const UploadUrlDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))

export type UploadUrlDto = Schema.Schema.Type<typeof UploadUrlDtoSchema>

export const UserPreferencesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    theme: SiteThemeDtoSchema,
    globalPageLayoutMode: Schema.optionalKey(PageLayoutModeSchema),
    blurUnreadSummaries: Schema.Boolean,
    promptForDownloadSize: Schema.Boolean,
    noTransitions: Schema.Boolean,
    collapseSeriesRelationships: Schema.Boolean,
    locale: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    colorScapeEnabled: Schema.Boolean,
    dataSaver: Schema.Boolean,
    promptForRereadsAfter: Schema.Number.check(Schema.isInt32()),
    onDeckProgressDays: Schema.Number.check(Schema.isInt32()),
    onDeckUpdateDays: Schema.Number.check(Schema.isInt32()),
    customKeyBinds: Schema.StructWithRest(
      Schema.Struct({
        NavigateToSettings: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        OpenSearch: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        NavigateToScrobbling: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        ToggleFullScreen: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        BookmarkPage: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        OpenHelp: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        GoTo: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        ToggleMenu: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        PageLeft: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        PageRight: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        Escape: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        PageUp: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        PageDown: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        OffsetDoublePage: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        NextChapter: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        PreviousChapter: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        FirstPage: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        LastPage: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        NavigateHome: Schema.optionalKey(Schema.Array(KeyBindSchema)),
        OpenEventWidget: Schema.optionalKey(Schema.Array(KeyBindSchema)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'NavigateToSettings',
            'OpenSearch',
            'NavigateToScrobbling',
            'ToggleFullScreen',
            'BookmarkPage',
            'OpenHelp',
            'GoTo',
            'ToggleMenu',
            'PageLeft',
            'PageRight',
            'Escape',
            'PageUp',
            'PageDown',
            'OffsetDoublePage',
            'NextChapter',
            'PreviousChapter',
            'FirstPage',
            'LastPage',
            'NavigateHome',
            'OpenEventWidget',
          ].includes(key),
        ),
      ),
    ),
    aniListScrobblingEnabled: Schema.optionalKey(Schema.Boolean),
    wantToReadSync: Schema.optionalKey(Schema.Boolean),
    bookReaderHighlightSlots: Schema.Array(HighlightSlotSchema),
    socialPreferences: AppUserSocialPreferencesSchema,
    opdsPreferences: AppUserOpdsPreferencesSchema,
    koboSyncPreferences: AppUserKoboSyncPreferencesSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'theme',
        'globalPageLayoutMode',
        'blurUnreadSummaries',
        'promptForDownloadSize',
        'noTransitions',
        'collapseSeriesRelationships',
        'locale',
        'colorScapeEnabled',
        'dataSaver',
        'promptForRereadsAfter',
        'onDeckProgressDays',
        'onDeckUpdateDays',
        'customKeyBinds',
        'aniListScrobblingEnabled',
        'wantToReadSync',
        'bookReaderHighlightSlots',
        'socialPreferences',
        'opdsPreferences',
        'koboSyncPreferences',
      ].includes(key),
    ),
  ),
)

export type UserPreferencesDto = Schema.Schema.Type<typeof UserPreferencesDtoSchema>

export const UserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    oidcId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    roles: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    token: Schema.optionalKey(Schema.NullOr(Schema.String)),
    refreshToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preferences: Schema.optionalKey(UserPreferencesDtoSchema),
    ageRestriction: Schema.optionalKey(AgeRestrictionDtoSchema),
    kavitaVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    identityProvider: Schema.optionalKey(IdentityProviderSchema),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    authKeys: Schema.optionalKey(Schema.NullOr(Schema.Array(AuthKeyDtoSchema))),
    hasCoverImage: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'oidcId',
        'username',
        'email',
        'roles',
        'token',
        'refreshToken',
        'apiKey',
        'preferences',
        'ageRestriction',
        'kavitaVersion',
        'identityProvider',
        'created',
        'createdUtc',
        'authKeys',
        'hasCoverImage',
      ].includes(key),
    ),
  ),
)

export type UserDto = Schema.Schema.Type<typeof UserDtoSchema>

export const UserParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['pageNumber', 'pageSize'].includes(key)),
  ),
)

export type UserParams = Schema.Schema.Type<typeof UserParamsSchema>

export const UserRatingAndReviewDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    rating: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    review: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hasBeenRated: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['rating', 'review', 'hasBeenRated'].includes(key)),
  ),
)

export type UserRatingAndReviewDto = Schema.Schema.Type<typeof UserRatingAndReviewDtoSchema>

export const UserReadStatisticsSchema = Schema.StructWithRest(
  Schema.Struct({
    totalPagesRead: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    totalWordsRead: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    timeSpentReading: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    lastActiveUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    avgHoursPerWeekSpentReading: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'totalPagesRead',
        'totalWordsRead',
        'timeSpentReading',
        'lastActiveUtc',
        'avgHoursPerWeekSpentReading',
      ].includes(key),
    ),
  ),
)

export type UserReadStatistics = Schema.Schema.Type<typeof UserReadStatisticsSchema>

export const WritingStyleSchema = Schema.Literals([0, 1]).annotate({
  description: 'Members:\n- `0` — Horizontal\n- `1` — Vertical',
})

export type WritingStyle = Schema.Schema.Type<typeof WritingStyleSchema>

export const UserReadingProfileDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    kind: Schema.optionalKey(ReadingProfileKindSchema),
    deviceIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    libraryIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    readingDirection: ReadingDirectionSchema,
    scalingOption: ScalingOptionSchema,
    pageSplitOption: PageSplitOptionSchema,
    readerMode: ReaderModeSchema,
    autoCloseMenu: Schema.Boolean,
    showScreenHints: Schema.Boolean,
    emulateBook: Schema.Boolean,
    layoutMode: LayoutModeSchema,
    backgroundColor: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    swipeToPaginate: Schema.Boolean,
    allowAutomaticWebtoonReaderDetection: Schema.Boolean,
    widthOverride: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    disableWidthOverride: Schema.optionalKey(BreakPointSchema),
    bookReaderMargin: Schema.Number.check(Schema.isInt32()),
    bookReaderLineSpacing: Schema.Number.check(Schema.isInt32()),
    bookReaderFontSize: Schema.Number.check(Schema.isInt32()),
    bookReaderFontFamily: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    bookReaderTapToPaginate: Schema.Boolean,
    bookReaderReadingDirection: ReadingDirectionSchema,
    bookReaderWritingStyle: WritingStyleSchema,
    bookReaderThemeName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    bookReaderLayoutMode: BookPageLayoutModeSchema,
    bookReaderImmersiveMode: Schema.Boolean,
    bookReaderDisableBookmarkIcon: Schema.Boolean,
    pdfTheme: PdfThemeSchema,
    pdfScrollMode: PdfScrollModeSchema,
    pdfSpreadMode: PdfSpreadModeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'userId',
        'name',
        'kind',
        'deviceIds',
        'seriesIds',
        'libraryIds',
        'readingDirection',
        'scalingOption',
        'pageSplitOption',
        'readerMode',
        'autoCloseMenu',
        'showScreenHints',
        'emulateBook',
        'layoutMode',
        'backgroundColor',
        'swipeToPaginate',
        'allowAutomaticWebtoonReaderDetection',
        'widthOverride',
        'disableWidthOverride',
        'bookReaderMargin',
        'bookReaderLineSpacing',
        'bookReaderFontSize',
        'bookReaderFontFamily',
        'bookReaderTapToPaginate',
        'bookReaderReadingDirection',
        'bookReaderWritingStyle',
        'bookReaderThemeName',
        'bookReaderLayoutMode',
        'bookReaderImmersiveMode',
        'bookReaderDisableBookmarkIcon',
        'pdfTheme',
        'pdfScrollMode',
        'pdfSpreadMode',
      ].includes(key),
    ),
  ),
)

export type UserReadingProfileDto = Schema.Schema.Type<typeof UserReadingProfileDtoSchema>

export const UserReviewExtendedDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    body: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rating: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    series: Schema.optionalKey(SeriesDtoSchema),
    chapter: Schema.optionalKey(ChapterDtoSchema),
    createdUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    writers: Schema.optionalKey(Schema.NullOr(Schema.Array(PersonDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'body',
        'seriesId',
        'chapterId',
        'libraryId',
        'username',
        'rating',
        'series',
        'chapter',
        'createdUtc',
        'writers',
      ].includes(key),
    ),
  ),
)

export type UserReviewExtendedDto = Schema.Schema.Type<typeof UserReviewExtendedDtoSchema>

export const UserTokenInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tokens: Schema.optionalKey(Schema.NullOr(Schema.Array(TokenValidityInfoDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['userId', 'username', 'tokens'].includes(key)),
  ),
)

export type UserTokenInfoDto = Schema.Schema.Type<typeof UserTokenInfoDtoSchema>

export const YearMonthGroupingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    month: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['year', 'month'].includes(key))),
)

export type YearMonthGroupingDto = Schema.Schema.Type<typeof YearMonthGroupingDtoSchema>

export const YearMonthGroupingDtoStatCountSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(YearMonthGroupingDtoSchema),
    count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type YearMonthGroupingDtoStatCount = Schema.Schema.Type<
  typeof YearMonthGroupingDtoStatCountSchema
>

export const AuthKeySecurityScheme = {
  type: 'apiKey',
  description: 'Auth Key authentication. Enter your Auth key from your user settings',
  name: 'x-api-key',
  in: 'header',
}

export const getApiAccountOidcAuthenticatedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiAccountClearOidcLinkHandler = defineHandler({})

export const getApiAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const postApiAccountResetPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ResetPasswordDtoSchema),
})

export const postApiAccountRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterDtoSchema),
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const postApiAccountLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginDtoSchema),
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const getApiAccountRefreshAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const postApiAccountRefreshTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TokenRequestDtoSchema),
  response: Schema.toStandardSchemaV1(TokenRequestDtoSchema),
})

export const getApiAccountRolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postApiAccountUpdateUsernameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUsernameRequestDtoSchema),
  response: Schema.toStandardSchemaV1(InviteUserResponseSchema),
})

export const postApiAccountUpdateEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateEmailDtoSchema),
  response: Schema.toStandardSchemaV1(InviteUserResponseSchema),
})

export const postApiAccountUpdateAgeRestrictionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateAgeRestrictionDtoSchema),
})

export const postApiAccountUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUserDtoSchema),
})

export const getApiAccountInviteUrlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      withBaseUrl: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiAccountInviteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InviteUserDtoSchema),
  response: Schema.toStandardSchemaV1(InviteUserResponseSchema),
})

export const postApiAccountConfirmEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConfirmEmailDtoSchema),
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const postApiAccountConfirmEmailUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConfirmEmailUpdateDtoSchema),
})

export const postApiAccountConfirmPasswordResetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConfirmPasswordResetDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiAccountForgotPasswordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiAccountEmailConfirmedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiAccountConfirmMigrationEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConfirmMigrationEmailDtoSchema),
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const postApiAccountResendConfirmationEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InviteUserResponseSchema),
})

export const getApiAccountOpdsUrlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ authKeyName: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiAccountIsEmailValidHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiAccountAuthKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AuthKeyDtoSchema)),
})

export const postApiAccountRotateAuthKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authKeyId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RotateAuthKeyRequestDtoSchema),
  response: Schema.toStandardSchemaV1(AuthKeyDtoSchema),
})

export const postApiAccountCreateAuthKeyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RotateAuthKeyRequestDtoSchema),
  response: Schema.toStandardSchemaV1(AuthKeyDtoSchema),
})

export const deleteApiAccountAuthKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authKeyId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiActivityCurrentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingSessionDtoSchema)),
})

export const getApiAdminExistsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiAnnotationAllFilteredHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotationFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AnnotationDtoSchema)),
})

export const getApiAnnotationAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AnnotationDtoSchema)),
})

export const getApiAnnotationAllForSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnnotationDtoSchema),
})

export const getApiAnnotationAnnotationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      annotationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnnotationDtoSchema),
})

export const postApiAnnotationCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotationDtoSchema),
  response: Schema.toStandardSchemaV1(AnnotationDtoSchema),
})

export const postApiAnnotationUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotationDtoSchema),
  response: Schema.toStandardSchemaV1(AnnotationDtoSchema),
})

export const postApiAnnotationLikeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const postApiAnnotationUnlikeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const deleteApiAnnotationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      annotationId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiAnnotationBulkDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const postApiAnnotationExportFilterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotationFilterDtoSchema),
})

export const postApiAnnotationExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getApiBookChapterIdBookInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookInfoDtoSchema),
})

export const getApiBookChapterIdBookResourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.optionalKey(Schema.String) })),
})

export const getApiBookChapterIdChaptersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BookChapterItemSchema)),
})

export const getApiBookChapterIdBookPageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiCblSyncHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postApiCblFileImportHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ cblFile: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(CblSavedFileDtoSchema),
})

export const postApiCblUploadCblFileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadUrlDtoSchema),
  response: Schema.toStandardSchemaV1(CblSavedFileDtoSchema),
})

export const postApiCblRepoImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CblRepoImportRequestDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(CblSavedFileDtoSchema)),
})

export const postApiCblReValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CblReValidateRequestDtoSchema),
  response: Schema.toStandardSchemaV1(CblImportSummaryDtoSchema),
})

export const postApiCblFinalizeImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CblFinalizeRequestDtoSchema),
  response: Schema.toStandardSchemaV1(CblImportSummaryDtoSchema),
})

export const getApiCblRemapRulesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RemapRuleDtoSchema)),
})

export const postApiCblRemapRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateRemapRuleDtoSchema),
  response: Schema.toStandardSchemaV1(RemapRuleDtoSchema),
})

export const getApiCblRemapRulesAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RemapRuleDtoSchema)),
})

export const postApiCblRemapRulesIdPromoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(RemapRuleDtoSchema),
})

export const postApiCblRemapRulesIdDemoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(RemapRuleDtoSchema),
})

export const postApiCblRemapRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateRemapRuleDtoSchema),
  response: Schema.toStandardSchemaV1(RemapRuleDtoSchema),
})

export const deleteApiCblRemapRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiCblBrowseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))) }),
  ),
  response: Schema.toStandardSchemaV1(CblRepoBrowseResultDtoSchema),
})

export const getApiChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChapterDtoSchema),
})

export const deleteApiChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiChapterRestoreInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      syncPointId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChapterRestoreInfoDtoSchema)),
})

export const postApiChapterDeleteMultipleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeleteChaptersDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiChapterUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateChapterDtoSchema),
  response: Schema.toStandardSchemaV1(ChapterDtoSchema),
})

export const getApiChapterChapterDetailPlusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChapterDetailPlusDtoSchema),
})

export const getApiCollectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ownedOnly: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sortByLastModified: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AppUserCollectionDtoSchema)),
})

export const deleteApiCollectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiCollectionSingleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppUserCollectionDtoSchema),
})

export const getApiCollectionAllSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      ownedOnly: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AppUserCollectionDtoSchema)),
})

export const getApiCollectionNameExistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiCollectionUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppUserCollectionDtoSchema),
  response: Schema.toStandardSchemaV1(AppUserCollectionDtoSchema),
})

export const postApiCollectionPromoteMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PromoteCollectionsDtoSchema),
})

export const postApiCollectionDeleteMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteCollectionsDtoSchema),
})

export const postApiCollectionUpdateForSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollectionTagBulkAddDtoSchema),
})

export const postApiCollectionUpdateSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateSeriesForTagDtoSchema),
})

export const getApiCollectionMalStacksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MalStackDtoSchema)),
})

export const postApiCollectionImportStackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MalStackDtoSchema),
})

export const getApiColorScapeSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ColorScapeDtoSchema),
})

export const getApiColorScapeVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ColorScapeDtoSchema),
})

export const getApiColorScapeChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ColorScapeDtoSchema),
})

export const getApiColorScapePersonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ColorScapeDtoSchema),
})

export const getApiColorScapeReadingListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ColorScapeDtoSchema),
})

export const getApiColorScapeCollectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ColorScapeDtoSchema),
})

export const postApiDeviceCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateEmailDeviceDtoSchema),
  response: Schema.toStandardSchemaV1(EmailDeviceDtoSchema),
})

export const postApiDeviceUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateEmailDeviceDtoSchema),
  response: Schema.toStandardSchemaV1(EmailDeviceDtoSchema),
})

export const getApiDeviceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EmailDeviceDtoSchema)),
})

export const deleteApiDeviceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiDeviceSendToHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendToEmailDeviceDtoSchema),
})

export const postApiDeviceSendSeriesToHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendSeriesToEmailDeviceDtoSchema),
})

export const getApiDeviceClientDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeInactive: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientDeviceDtoSchema)),
})

export const getApiDeviceClientAllDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeInactive: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ClientDeviceDtoSchema)),
})

export const deleteApiDeviceClientDeviceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientDeviceId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiDeviceClientUpdateNameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateClientDeviceNameDtoSchema),
})

export const getApiDownloadVolumeSizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export const postApiDownloadBulkVolumeSizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkVolumeSizeRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export const getApiDownloadChapterSizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export const postApiDownloadBulkChapterSizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkChapterSizeRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export const getApiDownloadSeriesSizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export const getApiDownloadReadinglistSizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export const postApiDownloadBulkReadinglistSizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkReadingListSizeRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export const postApiDownloadBulkSeriesSizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkSeriesSizeRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export const getApiDownloadVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      correlationId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiDownloadChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      correlationId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiDownloadSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      correlationId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiDownloadBookmarksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DownloadBookmarkDtoSchema),
})

export const getApiEmailAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EmailHistoryDtoSchema)),
})

export const postApiFilterUpdateSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema),
})

export const postApiFilterUpdateReadingListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReadingListFilterDtoSchema),
})

export const postApiFilterUpdatePersonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PersonFilterDtoSchema),
})

export const postApiFilterUpdateAnnotationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotationFilterDtoSchema),
})

export const getApiFilterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SmartFilterDtoSchema)),
})

export const deleteApiFilterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiFilterEncodeSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiFilterEncodeReadingListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReadingListFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiFilterEncodePersonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PersonFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiFilterEncodeAnnotationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnnotationFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiFilterDecodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DecodeFilterDtoSchema),
  response: Schema.toStandardSchemaV1(IFilterDtoSchema),
})

export const postApiFilterRenameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      name: Schema.String,
    }),
  ),
})

export const getApiFontAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EpubFontDtoSchema)),
})

export const getApiFontHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fontId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const deleteApiFontHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fontId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FontDeleteResultDtoSchema),
})

export const postApiFontUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      formFile: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(EpubFontDtoSchema),
})

export const postApiFontUploadByUrlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(EpubFontDtoSchema)),
})

export const getApiHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiImageChapterCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiImageLibraryCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiImageVolumeCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiImageSeriesCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiImageCollectionCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionTagId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiImageReadinglistCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiImageBookmarkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageNum: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      imageOffset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getApiImageWebLinkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
})

export const getApiImagePublisherHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ publisherName: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiImagePersonCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiImageUserCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiImageCoverUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.optionalKey(Schema.String) })),
})

export const getApiImageExternalSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExternalCoverResponseDtoSchema)),
})

export const getApiImageExternalVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExternalCoverResponseDtoSchema)),
})

export const getApiImageExternalChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExternalCoverResponseDtoSchema)),
})

export const postApiKavitaPlusAuditEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(KavitaPlusAuditFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(KavitaPlusAuditEntryDtoSchema)),
})

export const getApiKavitaPlusAuditEntriesSeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(KavitaPlusAuditSeriesInfoDtoSchema),
})

export const getApiKavitaPlusAuditStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(KavitaPlusAuditStatsDtoSchema),
})

export const getApiKavitaPlusAuditMyStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(KavitaPlusMyAuditStatsDtoSchema),
})

export const postApiKavitaPlusAuditMyActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(KavitaPlusAuditFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(KavitaPlusAuditEntryDtoSchema)),
})

export const getApiKavitaPlusAuditFailedScrobbleEventsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiV3ContentBookIdAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})

export const patchApiV3ContentBookIdAnnotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })),
})

export const postApiV3ContentCheckforchangesHandler = defineHandler({})

export const getApiKoreaderApiKeyUsersAuthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const putApiKoreaderApiKeySyncsProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  json: Schema.toStandardSchemaV1(KoreaderBookDtoSchema),
  response: Schema.toStandardSchemaV1(KoreaderProgressUpdateDtoSchema),
})

export const getApiKoreaderApiKeySyncsProgressEbookHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiKey: Schema.String, ebookHash: Schema.String }),
  ),
})

export const postApiLibraryCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateLibraryDtoSchema),
  response: Schema.toStandardSchemaV1(LibraryDtoSchema),
})

export const getApiLibraryListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(DirectoryDtoSchema)),
})

export const postApiLibraryHasFilesAtRootHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckForFilesInFolderRootsDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiLibraryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LibraryDtoSchema),
})

export const getApiLibraryLibrariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LibraryDtoSchema)),
})

export const getApiLibraryUserLibrariesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LibraryDtoSchema)),
})

export const getApiLibraryJumpBarHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(JumpKeyDtoSchema)),
})

export const postApiLibraryGrantAccessHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateLibraryForUserDtoSchema),
  response: Schema.toStandardSchemaV1(MemberDtoSchema),
})

export const postApiLibraryScanHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postApiLibraryFolderWatchRetryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FolderWatchStatusDtoSchema),
})

export const getApiLibraryWatchStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FolderWatchStatusDtoSchema),
})

export const postApiLibraryScanMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkActionDtoSchema),
})

export const postApiLibraryScanAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postApiLibraryRefreshMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      force: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      forceColorscape: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const postApiLibraryRefreshMetadataMultipleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceColorscape: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(BulkActionDtoSchema),
})

export const postApiLibraryCopySettingsFromHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CopySettingsFromLibraryDtoSchema),
})

export const postApiLibraryScanFolderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScanFolderDtoSchema),
})

export const deleteApiLibraryDeleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const deleteApiLibraryDeleteMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getApiLibraryNameExistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiLibraryUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateLibraryDtoSchema),
})

export const getApiLibraryMetadataProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryType: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5])))
          .annotate({
            description:
              'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MetadataProviderSchema)),
})

export const getApiLibraryMetadataEnabledLibrariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LibraryTypeSchema)),
})

export const getApiLibraryScrobbleEnabledLibrariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LibraryTypeSchema)),
})

export const getApiLibraryTypeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LibraryTypeSchema),
})

export const getApiLicenseValidLicenseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceCheck: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiLicenseHasLicenseHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiLicenseInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceCheck: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LicenseInfoDtoSchema),
})

export const postApiLicenseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateLicenseDtoSchema),
  response: Schema.toStandardSchemaV1(KavitaPlusRegisterResultDtoSchema),
})

export const deleteApiLicenseHandler = defineHandler({})

export const postApiLicenseResetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateLicenseDtoSchema),
})

export const postApiLicenseResendLicenseHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiLicenseProviderHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceCheck: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KavitaPlusProviderHealthSnapshotDtoSchema)),
})

export const getApiLicenseStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(KavitaPlusLicenseUsageDtoSchema),
})

export const deleteApiLicenseCancelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CancelKavitaPlusLicenseDtoSchema),
})

export const getApiLicenseProductsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(KavitaPlusProductInfoDtoSchema)),
})

export const postApiLicenseRenewHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RenewKavitaPlusLicenseDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiLicenseChangeEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangeEmailOnLicenseDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiLocaleHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(KavitaLocaleSchema)),
})

export const postApiManageSeriesMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ManageMatchFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ManageMatchSeriesDtoSchema)),
})

export const getApiManageMatchedSeriesCountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MatchedExternalSeriesCountDtoSchema),
})

export const getApiMetadataGenresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryIds: Schema.optionalKey(Schema.String),
      context: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 4])))
          .annotate({ description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GenreTagDtoSchema)),
})

export const postApiMetadataGenresWithCountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserParamsSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(BrowseGenreDtoSchema)),
})

export const getApiMetadataPeopleByRoleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])))
          .annotate({
            description:
              'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)),
})

export const getApiMetadataPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)),
})

export const getApiMetadataTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagDtoSchema)),
})

export const getApiMetadataReadinglistTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingListTagDtoSchema)),
})

export const postApiMetadataTagsWithCountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserParamsSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(BrowseTagDtoSchema)),
})

export const getApiMetadataAgeRatingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AgeRatingDtoSchema)),
})

export const getApiMetadataPublicationStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AgeRatingDtoSchema)),
})

export const getApiMetadataLanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LanguageDtoSchema)),
})

export const getApiMetadataAllLanguagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LanguageDtoSchema)),
})

export const getApiMetadataAllBcp47LanguagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LanguageDtoSchema)),
})

export const getApiMetadataLanguageTitleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiMetadataSeriesDetailPlusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      libraryType: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5])))
          .annotate({
            description:
              'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesDetailPlusDtoSchema),
})

export const getApiOAuthStartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      upstream: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4])))
          .annotate({
            description:
              'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
          }),
      ),
    }),
  ),
})

export const getApiOAuthCallbackHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      upstream: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4])))
          .annotate({
            description:
              'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
          }),
      ),
      token: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
      refreshToken: Schema.optionalKey(Schema.String),
      expiresIn: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiOpdsApiKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const postApiOpdsApiKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const getApiOpdsApiKeySmartFiltersFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey: Schema.String,
      filterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeySmartFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyLibrariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyWantToReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      apiKey: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyReadingListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyReadingListReadingListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      apiKey: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyLibrariesLibraryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      apiKey: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyRecentlyAddedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyRecentlyUpdatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeyOnDeckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getApiOpdsApiKeySeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
})

export const getApiOpdsApiKeySearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const getApiOpdsApiKeySeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey: Schema.String,
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey: Schema.String,
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      volumeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey: Schema.String,
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      volumeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilenameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiKey: Schema.String,
        seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        volumeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        filename: Schema.String,
      }),
    ),
  })

export const getApiOpdsApiKeyImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      saveProgress: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getApiOpdsApiKeyFaviconHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const postApiPanelsSaveProgressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ProgressDtoSchema),
})

export const getApiPanelsGetProgressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProgressDtoSchema),
})

export const getApiPersonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(PersonDtoSchema),
})

export const getApiPersonSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ queryString: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)),
})

export const getApiPersonRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonRoleSchema)),
})

export const postApiPersonAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PersonFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(BrowsePersonDtoSchema)),
})

export const postApiPersonUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdatePersonDtoSchema),
  response: Schema.toStandardSchemaV1(PersonDtoSchema),
})

export const getApiPersonCoversdbImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiPersonSeriesKnownForHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const getApiPersonChaptersByRoleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      personId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])))
          .annotate({
            description:
              'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StandaloneChapterDtoSchema)),
})

export const postApiPersonMergeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PersonMergeDtoSchema),
  response: Schema.toStandardSchemaV1(PersonDtoSchema),
})

export const postApiPersonValidAliasHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PersonAliasCheckDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiPluginAuthenticateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ apiKey: Schema.String, pluginName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(UserDtoSchema),
})

export const getApiPluginVersionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiPluginAuthkeyExpiresHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AuthKeyExpiresAtDtoSchema),
})

export const getApiPluginParseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
      libraryType: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5])))
          .annotate({
            description:
              'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ParseResultDtoSchema),
})

export const postApiPluginParseBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ParseBulkRequestDtoSchema),
  response: Schema.toStandardSchemaV1(ParseBulkResponseDtoSchema),
})

export const postApiRatingSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateRatingDtoSchema),
})

export const postApiRatingChapterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateRatingDtoSchema),
})

export const getApiRatingOverallSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RatingDtoSchema),
})

export const getApiRatingOverallChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RatingDtoSchema),
})

export const getApiReaderPdfHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
      extractPdf: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiReaderImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
      extractPdf: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiReaderThumbnailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageNum: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiReaderBookmarkImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiReaderFileDimensionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      extractPdf: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FileDimensionDtoSchema)),
})

export const getApiReaderChapterInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      extractPdf: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      includeDimensions: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChapterInfoDtoSchema),
})

export const getApiReaderBookmarkInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      includeDimensions: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookmarkInfoDtoSchema),
})

export const postApiReaderMarkChapterReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkChapterReadDtoSchema),
})

export const postApiReaderMarkReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkReadDtoSchema),
})

export const postApiReaderMarkUnreadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkReadDtoSchema),
})

export const postApiReaderMarkVolumeUnreadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkVolumeReadDtoSchema),
})

export const postApiReaderMarkVolumeReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkVolumeReadDtoSchema),
})

export const postApiReaderMarkMultipleReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkVolumesReadDtoSchema),
})

export const postApiReaderMarkMultipleUnreadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkVolumesReadDtoSchema),
})

export const postApiReaderMarkMultipleSeriesReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkMultipleSeriesAsReadDtoSchema),
})

export const postApiReaderMarkMultipleSeriesUnreadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkMultipleSeriesAsReadDtoSchema),
})

export const getApiReaderGetProgressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProgressDtoSchema),
})

export const postApiReaderProgressHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProgressDtoSchema),
})

export const getApiReaderContinuePointHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChapterDtoSchema),
})

export const getApiReaderHasProgressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiReaderChapterBookmarksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BookmarkDtoSchema)),
})

export const postApiReaderAllBookmarksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(BookmarkDtoSchema)),
})

export const postApiReaderRemoveBookmarksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RemoveBookmarkForSeriesDtoSchema),
})

export const postApiReaderBulkRemoveBookmarksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkRemoveBookmarkForSeriesDtoSchema),
})

export const getApiReaderVolumeBookmarksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BookmarkDtoSchema)),
})

export const getApiReaderSeriesBookmarksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BookmarkDtoSchema)),
})

export const postApiReaderBookmarkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookmarkDtoSchema),
})

export const postApiReaderUnbookmarkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookmarkDtoSchema),
})

export const getApiReaderNextChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      currentChapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiReaderPrevChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      currentChapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiReaderTimeLeftHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HourEstimateRangeDtoSchema),
})

export const getApiReaderTimeLeftForChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HourEstimateRangeDtoSchema),
})

export const getApiReaderPtocHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonalToCDtoSchema)),
})

export const deleteApiReaderPtocHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageNum: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      title: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiReaderCreatePtocHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePersonalToCDtoSchema),
})

export const getApiReaderPromptRereadSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RereadDtoSchema),
})

export const getApiReaderPromptRereadVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RereadDtoSchema),
})

export const getApiReaderPromptRereadChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RereadDtoSchema),
})

export const getApiReaderFirstProgressDateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export const getApiReadingListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReadingListDtoSchema),
})

export const deleteApiReadingListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiReadingListListsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      includePromoted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      sortByLastModified: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingListDtoSchema)),
})

export const postApiReadingListAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReadingListFilterDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingListDtoSchema)),
})

export const getApiReadingListListsForSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingListDtoSchema)),
})

export const getApiReadingListListsForChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingListDtoSchema)),
})

export const getApiReadingListItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingListItemDtoSchema)),
})

export const postApiReadingListUpdatePositionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateReadingListPositionSchema),
})

export const postApiReadingListDeleteItemHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateReadingListPositionSchema),
})

export const postApiReadingListRemoveReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiReadingListCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateReadingListDtoSchema),
  response: Schema.toStandardSchemaV1(ReadingListDtoSchema),
})

export const postApiReadingListUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateReadingListDtoSchema),
  response: Schema.toStandardSchemaV1(ReadingListDtoSchema),
})

export const postApiReadingListUpdateBySeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateReadingListBySeriesDtoSchema),
})

export const postApiReadingListUpdateByMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateReadingListByMultipleDtoSchema),
})

export const postApiReadingListUpdateByMultipleSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateReadingListByMultipleSeriesDtoSchema),
})

export const postApiReadingListUpdateByVolumeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateReadingListByVolumeDtoSchema),
})

export const postApiReadingListUpdateByChapterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateReadingListByChapterDtoSchema),
})

export const getApiReadingListPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])))
          .annotate({
            description:
              'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)),
})

export const getApiReadingListAllPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)),
})

export const getApiReadingListNextChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentChapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiReadingListPrevChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentChapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiReadingListNameExistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiReadingListPromoteMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PromoteReadingListsDtoSchema),
})

export const postApiReadingListDeleteMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteReadingListsDtoSchema),
})

export const getApiReadingListInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReadingListInfoDtoSchema),
})

export const postApiReadingListExportAsCblHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      asV2: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postApiReadingListRegenerateCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      readingListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiReadingProfileAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UserReadingProfileDtoSchema)),
})

export const getApiReadingProfileLibraryIdSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skipImplicit: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      deviceId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
})

export const getApiReadingProfileSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserReadingProfileDtoSchema)),
})

export const postApiReadingProfileSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      deviceId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
  response: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
})

export const getApiReadingProfileLibraryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserReadingProfileDtoSchema)),
})

export const postApiReadingProfileCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
  response: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
})

export const postApiReadingProfilePromoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profileId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      deviceId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
})

export const postApiReadingProfileUpdateParentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      deviceId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
  response: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
})

export const postApiReadingProfileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
  response: Schema.toStandardSchemaV1(UserReadingProfileDtoSchema),
})

export const deleteApiReadingProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profileId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiReadingProfileSeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const deleteApiReadingProfileSeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postApiReadingProfileLibraryLibraryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const deleteApiReadingProfileLibraryLibraryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postApiReadingProfileBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkSetSeriesProfilesSchema),
})

export const postApiReadingProfileSetDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profileId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const postApiReviewSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUserReviewDtoSchema),
  response: Schema.toStandardSchemaV1(UserReviewDtoSchema),
})

export const deleteApiReviewSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiReviewChapterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUserReviewDtoSchema),
  response: Schema.toStandardSchemaV1(UserReviewDtoSchema),
})

export const deleteApiReviewChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiReviewAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      rating: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      filterQuery: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserReviewExtendedDtoSchema)),
})

export const getApiReviewMySeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRatingAndReviewDtoSchema),
})

export const getApiScrobblingScrobbleSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ScrobbleProviderDtoSchema)),
})

export const postApiScrobblingUpdateScrobbleSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 5, 6])))
          .annotate({
            description:
              'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
          }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ScrobbleProviderSettingsDtoSchema),
})

export const postApiScrobblingUpdateUserScrobbleProviderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateScrobbleProviderDtoSchema),
})

export const postApiScrobblingGenerateScrobbleEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scrobbleProvider: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 5, 6])))
          .annotate({
            description:
              'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
          }),
      ),
    }),
  ),
})

export const postApiScrobblingGenerateScrobbleEventsAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiScrobblingTokenExpiredHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 5, 6])))
          .annotate({
            description:
              'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiScrobblingExpiredTokensHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ScrobbleProviderSchema)),
})

export const getApiScrobblingScrobbleErrorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ScrobbleErrorDtoSchema)),
})

export const postApiScrobblingClearErrorsHandler = defineHandler({})

export const postApiScrobblingScrobbleEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ScrobbleEventFilterSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ScrobbleEventDtoSchema)),
})

export const getApiScrobblingHoldsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ScrobbleHoldDtoSchema)),
})

export const getApiScrobblingHasHoldHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiScrobblingLibraryAllowsScrobblingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiScrobblingAddHoldHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const deleteApiScrobblingRemoveHoldHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiScrobblingBulkRemoveEventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export const deleteApiScrobblingRemoveErrorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const postApiScrobblingRetryScrobbleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(KavitaPlusAuditEntryDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiScrobblingNextScrobbleTimeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export const getApiSearchSeriesForMangafileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mangaFileId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesDtoSchema),
})

export const getApiSearchSeriesForChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesDtoSchema),
})

export const getApiSearchSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queryString: Schema.optionalKey(Schema.String),
      includeChapterAndFiles: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchResultGroupDtoSchema),
})

export const getApiSearchChaptersBySeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChapterDtoSchema)),
})

export const postApiSeriesV2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const getApiSeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesDtoSchema),
})

export const deleteApiSeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiSeriesDeleteMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteSeriesDtoSchema),
})

export const getApiSeriesVolumesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VolumeDtoSchema)),
})

export const getApiSeriesVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumeDtoSchema),
})

export const getApiSeriesChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChapterDtoSchema),
})

export const postApiSeriesUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateSeriesDtoSchema),
  response: Schema.toStandardSchemaV1(SeriesDtoSchema),
})

export const postApiSeriesRecentlyAddedV2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const postApiSeriesRecentlyUpdatedSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupedSeriesDtoSchema)),
})

export const postApiSeriesAllV2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      context: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 4])))
          .annotate({ description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const postApiSeriesOnDeckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const postApiSeriesRemoveFromOnDeckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiSeriesCurrentlyReadingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const postApiSeriesRefreshMetadataHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RefreshSeriesDtoSchema),
})

export const postApiSeriesScanHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RefreshSeriesDtoSchema),
})

export const postApiSeriesAnalyzeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RefreshSeriesDtoSchema),
})

export const getApiSeriesMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesMetadataDtoSchema),
})

export const postApiSeriesMetadataHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateSeriesMetadataDtoSchema),
})

export const getApiSeriesSeriesByCollectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const postApiSeriesSeriesByIdsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SeriesByIdsDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const getApiSeriesAgeRatingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ageRating: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiSeriesSeriesDetailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesDetailDtoSchema),
})

export const getApiSeriesRelatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      relation: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(
            Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16])),
          )
          .annotate({
            description:
              'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const getApiSeriesAllRelatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RelatedSeriesDtoSchema),
})

export const postApiSeriesUpdateRelatedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateRelatedSeriesDtoSchema),
})

export const getApiSeriesExternalSeriesDetailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      aniListId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      malId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      mangaBakaId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      hardcoverId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      recommendedSeriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalSeriesDetailDtoSchema),
})

export const getApiSeriesNextExpectedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NextExpectedChapterDtoSchema),
})

export const postApiSeriesMatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MatchSeriesDtoSchema),
  response: Schema.toStandardSchemaV1(MatchSeriesResultDtoSchema),
})

export const postApiSeriesUpdateMatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      provider: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([2, 3, 4])))
          .annotate({
            description: 'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
          }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExternalMetadataIdsDtoSchema),
})

export const postApiSeriesDontMatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      dontMatch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getApiSeriesMatchInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MatchSeriesInfoDtoSchema),
})

export const getApiSeriesSeriesWithAnnotationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const postApiServerClearCacheHandler = defineHandler({})

export const postApiServerCleanupWantToReadHandler = defineHandler({})

export const postApiServerCleanupHandler = defineHandler({})

export const postApiServerBackupDbHandler = defineHandler({})

export const postApiServerAnalyzeFilesHandler = defineHandler({})

export const getApiServerServerInfoSlimHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerInfoSlimDtoSchema),
})

export const postApiServerConvertMediaHandler = defineHandler({})

export const getApiServerLogsHandler = defineHandler({})

export const postApiServerDebugExportHandler = defineHandler({})

export const getApiServerDebugExportExportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String })),
})

export const getApiServerCheckForUpdatesHandler = defineHandler({})

export const getApiServerCheckUpdateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceRefresh: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdateNotificationDtoSchema),
})

export const getApiServerCheckOutOfDateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stableOnly: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiServerChangelogHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UpdateNotificationDtoSchema)),
})

export const getApiServerJobsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(JobDtoSchema)),
})

export const getApiServerActivityHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ActivitySnapshotDtoSchema),
})

export const getApiServerMediaErrorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MediaErrorDtoSchema)),
})

export const postApiServerMediaErrorsDismissHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const postApiServerMediaErrorsUndismissHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getApiServerMediaErrorsForSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MediaErrorDtoSchema)),
})

export const postApiServerClearMediaAlertsHandler = defineHandler({})

export const postApiServerBustKavitaplusCacheHandler = defineHandler({})

export const postApiServerSyncThemesHandler = defineHandler({})

export const getApiServerIsTaskRunningHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      methodName: Schema.optionalKey(Schema.String),
      queue: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiSettingsBaseUrlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerSettingDtoSchema),
})

export const postApiSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ServerSettingDtoSchema),
  response: Schema.toStandardSchemaV1(ServerSettingDtoSchema),
})

export const postApiSettingsResetHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerSettingDtoSchema),
})

export const postApiSettingsResetIpAddressesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerSettingDtoSchema),
})

export const postApiSettingsResetBaseUrlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerSettingDtoSchema),
})

export const getApiSettingsIsEmailSetupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forDevice: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiSettingsTaskFrequenciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiSettingsLibraryTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiSettingsLogLevelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiSettingsOpdsEnabledHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiSettingsKoboEnabledHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiSettingsKepubifySupportedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(KepubifyStatusDtoSchema),
})

export const postApiSettingsKepubifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateKepubifyDtoSchema),
  response: Schema.toStandardSchemaV1(KepubifyStatusDtoSchema),
})

export const getApiSettingsIsValidCronHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ cronExpression: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiSettingsTestEmailUrlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmailTestResultDtoSchema),
})

export const getApiSettingsMetadataSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MetadataSettingsDtoSchema),
})

export const postApiSettingsMetadataSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MetadataSettingsDtoSchema),
  response: Schema.toStandardSchemaV1(MetadataSettingsDtoSchema),
})

export const postApiSettingsRunMetadataMappingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RunMetadataMappingsRequestDtoSchema),
})

export const postApiSettingsImportFieldMappingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportFieldMappingsDtoSchema),
  response: Schema.toStandardSchemaV1(FieldMappingsImportResultDtoSchema),
})

export const getApiSettingsOidcHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OidcPublicConfigDtoSchema),
})

export const postApiSettingsResetExternalIdsHandler = defineHandler({})

export const postApiSettingsIsValidAuthorityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuthorityValidationDtoSchema),
  response: Schema.toStandardSchemaV1(AuthorityValidationResultSchema),
})

export const getApiStatsServerStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerStatisticsDtoSchema),
})

export const getApiStatsServerCountPublicationStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PublicationStatusStatCountSchema)),
})

export const getApiStatsServerCountMangaFormatHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MangaFormatStatCountSchema)),
})

export const getApiStatsPopularDecadesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(StatBucketDtoSchema)),
})

export const getApiStatsPopularLibrariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LibraryDtoStatCountSchema)),
})

export const getApiStatsPopularSeriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoStatCountSchema)),
})

export const getApiStatsPopularReadingListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoStatCountSchema)),
})

export const getApiStatsPopularGenresHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(GenreTagDtoStatCountSchema)),
})

export const getApiStatsPopularTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagDtoStatCountSchema)),
})

export const getApiStatsPopularPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])))
          .annotate({
            description:
              'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonDtoStatCountSchema)),
})

export const getApiStatsMostActiveUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TopReadDtoSchema)),
})

export const getApiStatsServerFileBreakdownHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FileExtensionBreakdownDtoSchema)),
})

export const getApiStatsServerFileExtensionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fileExtension: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiStatsReadingCountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DateTimeStatCountWithFormatSchema)),
})

export const getApiStatsDayBreakdownHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DayOfWeekStatCountSchema)),
})

export const getApiStatsPagesPerYearHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Int32StatCountSchema)),
})

export const getApiStatsWordsPerYearHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Int32StatCountSchema)),
})

export const getApiStatsFilesAddedOverTimeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DateTimeStatCountWithFormatSchema)),
})

export const getApiStatsDeviceClientTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DeviceClientBreakdownDtoSchema),
})

export const getApiStatsDeviceDeviceTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StringStatCountSchema),
})

export const getApiStatsReadingActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      year: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, ReadingActivityGraphEntryDtoSchema),
  ),
})

export const getApiStatsReadingPaceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      year: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      booksOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReadingPaceDtoSchema),
})

export const getApiStatsGenreBreakdownHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StringBreakDownDtoSchema),
})

export const getApiStatsTagBreakdownHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StringBreakDownDtoSchema),
})

export const getApiStatsPageSpreadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpreadStatsDtoSchema),
})

export const getApiStatsWordSpreadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpreadStatsDtoSchema),
})

export const getApiStatsFavoriteAuthorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MostReadAuthorsDtoSchema),
})

export const getApiStatsAvgTimeByHourHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReadTimeByHourDtoSchema),
})

export const getApiStatsReadsByMonthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(YearMonthGroupingDtoStatCountSchema)),
})

export const getApiStatsTotalReadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getApiStatsUserStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileStatBarDtoSchema),
})

export const getApiStatsUserReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserReadStatisticsSchema),
})

export const getApiStatsReadingHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      StartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeZoneId: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Libraries: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingHistoryItemDtoSchema)),
})

export const getApiStatsReadingHistorySeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tzId: Schema.optionalKey(Schema.String),
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReadingHistoryItemDtoSchema)),
})

export const getApiStreamDashboardHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      visibleOnly: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DashboardStreamDtoSchema)),
})

export const getApiStreamSidenavHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      visibleOnly: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SideNavStreamDtoSchema)),
})

export const getApiStreamExternalSourcesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ExternalSourceDtoSchema)),
})

export const postApiStreamCreateExternalSourceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExternalSourceDtoSchema),
  response: Schema.toStandardSchemaV1(ExternalSourceDtoSchema),
})

export const postApiStreamUpdateExternalSourceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExternalSourceDtoSchema),
  response: Schema.toStandardSchemaV1(ExternalSourceDtoSchema),
})

export const postApiStreamExternalSourceExistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExternalSourceDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const deleteApiStreamDeleteExternalSourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      externalSourceId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiStreamAddDashboardStreamHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      smartFilterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DashboardStreamDtoSchema),
})

export const postApiStreamUpdateDashboardStreamHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DashboardStreamDtoSchema),
})

export const postApiStreamUpdateDashboardPositionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateStreamPositionDtoSchema),
})

export const postApiStreamAddSidenavStreamHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      smartFilterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SideNavStreamDtoSchema),
})

export const postApiStreamAddSidenavStreamFromExternalSourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      externalSourceId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SideNavStreamDtoSchema),
})

export const postApiStreamUpdateSidenavStreamHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SideNavStreamDtoSchema),
})

export const postApiStreamUpdateSidenavPositionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateStreamPositionDtoSchema),
})

export const postApiStreamBulkSidenavStreamVisibilityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkUpdateSideNavStreamVisibilityDtoSchema),
})

export const deleteApiStreamSmartFilterSideNavStreamHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sideNavStreamId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const deleteApiStreamSmartFilterDashboardStreamHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dashboardStreamId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiTachiyomiLatestChapterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TachiyomiChapterDtoSchema),
})

export const postApiTachiyomiMarkChapterUntilAsReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      chapterNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      generateReadingSessions: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiThemeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SiteThemeDtoSchema)),
})

export const deleteApiThemeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      themeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DownloadableSiteThemeDtoSchema)),
})

export const postApiThemeUpdateDefaultHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateDefaultThemeDtoSchema),
})

export const getApiThemeDownloadContentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      themeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiThemeBrowseHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DownloadableSiteThemeDtoSchema)),
})

export const postApiThemeDownloadThemeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DownloadableSiteThemeDtoSchema),
  response: Schema.toStandardSchemaV1(SiteThemeDtoSchema),
})

export const postApiThemeUploadThemeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      formFile: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: '' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteThemeDtoSchema),
})

export const postApiUploadUploadByUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadUrlDtoSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiUploadUploadChapterCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chapterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiUploadUploadVolumeCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiUploadUploadSeriesCoverHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiUploadUploadByFileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'The image file to stage' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postApiUploadSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadCoverFileDtoSchema),
})

export const postApiUploadCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadCoverFileDtoSchema),
})

export const postApiUploadReadingListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadCoverFileDtoSchema),
})

export const postApiUploadChapterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadCoverFileDtoSchema),
})

export const postApiUploadVolumeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadCoverFileDtoSchema),
})

export const postApiUploadLibraryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadCoverFileDtoSchema),
})

export const postApiUploadPersonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadCoverFileDtoSchema),
})

export const postApiUploadUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadCoverFileDtoSchema),
})

export const deleteApiUsersDeleteUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getApiUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includePending: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MemberDtoSchema)),
})

export const getApiUsersProfileInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberInfoDtoSchema),
})

export const getApiUsersHasProfileSharedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiUsersHasReadingProgressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getApiUsersHasLibraryAccessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiUsersUpdatePreferencesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserPreferencesDtoSchema),
  response: Schema.toStandardSchemaV1(UserPreferencesDtoSchema),
})

export const getApiUsersGetPreferencesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserPreferencesDtoSchema),
})

export const getApiUsersKoboSyncPointsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(KoboSyncPointDtoSchema)),
})

export const deleteApiUsersKoboSyncPointHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      syncPointId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const postApiUsersKoboSyncPointUndoRemoveBooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UndoKoboRemoveBookDtoSchema),
})

export const getApiUsersNamesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiUsersTokensHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UserTokenInfoDtoSchema)),
})

export const getApiVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumeDtoSchema),
})

export const deleteApiVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiVolumeUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateVolumeDtoSchema),
  response: Schema.toStandardSchemaV1(VolumeDtoSchema),
})

export const postApiVolumeMultipleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiWantToReadV2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      PageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)),
})

export const getApiWantToReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seriesId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postApiWantToReadAddSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateWantToReadDtoSchema),
})

export const postApiWantToReadRemoveSeriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateWantToReadDtoSchema),
})

export const getKoboApiKeyV1InitializationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const getKoboApiKeyV1LibrarySyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const getKoboApiKeyV1LibraryBookIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const getKoboApiKeyV1LibraryBookIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const putKoboApiKeyV1LibraryBookIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const getKoboApiKeyV1LibraryBookIdFileEpubHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      apiKey: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      convert: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpgHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        thumbnailId: Schema.String,
        width: Schema.String,
        height: Schema.String,
        isGreyScale: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        apiKey: Schema.String,
      }),
    ),
  })

export const getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpgHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        thumbnailId: Schema.String,
        width: Schema.String,
        height: Schema.String,
        quality: Schema.String,
        isGreyScale: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        apiKey: Schema.String,
      }),
    ),
  })

export const postKoboApiKeyV1LibraryBookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const deleteKoboApiKeyV1LibraryBookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const getKoboApiKeyV1ProductsBookIdReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const putKoboApiKeyV1ProductsBookIdReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const getKoboApiKeyV1ProductsBookIdRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const getKoboApiKeyV1ProductsBooksBookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const getKoboApiKeyV1ProductsBookIdNextreadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const getKoboApiKeyV1ProductsBooksSeriesBookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
})

export const getKoboApiKeyV1ProductsBookIdsPricesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bookIds: Schema.String, apiKey: Schema.String }),
  ),
})

export const getKoboApiKeyV1UserReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ProductIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getKoboApiKeyV1UserWishlistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const getKoboApiKeyV1AnalyticsGettestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const postKoboApiKeyV1AnalyticsGettestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })),
})

export const getOidcLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      returnUrl: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
    }),
  ),
})

export const getOidcLogoutHandler = defineHandler({})
