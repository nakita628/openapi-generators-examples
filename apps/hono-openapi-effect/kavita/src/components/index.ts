import { Schema, SchemaTransformation } from 'effect'

export const ALMediaTitleSchema = Schema.StructWithRest(
  Schema.Struct({
    englishTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    romajiTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nativeTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preferredTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['englishTitle', 'romajiTitle', 'nativeTitle', 'preferredTitle'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ALMediaTitle' })

export type ALMediaTitle = Schema.Schema.Type<typeof ALMediaTitleSchema>

export const MessageEventPrioritySchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
  })
  .annotate({ identifier: 'MessageEventPriority' })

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
)
  .check(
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
  .annotate({ identifier: 'SignalRMessageDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['jobId', 'libraryId', 'seriesId', 'runAtUtc'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduledScanDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['libraryId', 'fromFolderWatcher', 'runAtUtc', 'folders', 'folderCount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduledFolderScanDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['taskId', 'cron', 'nextRunUtc'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpcomingTaskDto' })

export type UpcomingTaskDto = Schema.Schema.Type<typeof UpcomingTaskDtoSchema>

export const MediaErrorReasonSchema = Schema.Literals([0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13])
  .annotate({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
  })
  .annotate({ identifier: 'MediaErrorReason' })

export type MediaErrorReason = Schema.Schema.Type<typeof MediaErrorReasonSchema>

export const ScanIssueSummaryItemDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    filePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(MediaErrorReasonSchema),
    seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['filePath', 'reason', 'seriesId', 'seriesName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScanIssueSummaryItemDto' })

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
)
  .check(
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
  .annotate({ identifier: 'LibraryScanEndedEventBodyDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['correlationId', 'startedUtc', 'endedUtc', 'steps', 'completed', 'scanSummaries'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'RecentJobDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ActivitySnapshotDto' })

export type ActivitySnapshotDto = Schema.Schema.Type<typeof ActivitySnapshotDtoSchema>

export const AgeRatingSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, -1,
])
  .annotate({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
  })
  .annotate({ identifier: 'AgeRating' })

export type AgeRating = Schema.Schema.Type<typeof AgeRatingSchema>

export const AgeRatingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(AgeRatingSchema),
    title: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'title'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AgeRatingDto' })

export type AgeRatingDto = Schema.Schema.Type<typeof AgeRatingDtoSchema>

export const AgeRestrictionDtoSchema = Schema.StructWithRest(
  Schema.Struct({ ageRating: AgeRatingSchema, includeUnknowns: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ageRating', 'includeUnknowns'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AgeRestrictionDto' })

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
)
  .check(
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
  .annotate({ identifier: 'AnnotationDto' })

export type AnnotationDto = Schema.Schema.Type<typeof AnnotationDtoSchema>

export const FilterComparisonSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
])
  .annotate({
    description:
      'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
  })
  .annotate({ identifier: 'FilterComparison' })

export type FilterComparison = Schema.Schema.Type<typeof FilterComparisonSchema>

export const AnnotationFilterFieldSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9])
  .annotate({
    description:
      'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
  })
  .annotate({ identifier: 'AnnotationFilterField' })

export type AnnotationFilterField = Schema.Schema.Type<typeof AnnotationFilterFieldSchema>

export const AnnotationFilterStatementDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comparison: Schema.optionalKey(FilterComparisonSchema),
    field: Schema.optionalKey(AnnotationFilterFieldSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comparison', 'field', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AnnotationFilterStatementDto' })

export type AnnotationFilterStatementDto = Schema.Schema.Type<
  typeof AnnotationFilterStatementDtoSchema
>

export const FilterCombinationSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Or\n- `1` — And' })
  .annotate({ identifier: 'FilterCombination' })

export type FilterCombination = Schema.Schema.Type<typeof FilterCombinationSchema>

export const AnnotationSortFieldSchema = Schema.Literals([1, 2, 3, 4])
  .annotate({
    description: 'Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color',
  })
  .annotate({ identifier: 'AnnotationSortField' })

export type AnnotationSortField = Schema.Schema.Type<typeof AnnotationSortFieldSchema>

export const AnnotationSortOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sortField: Schema.optionalKey(AnnotationSortFieldSchema),
    isAscending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['sortField', 'isAscending'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AnnotationSortOptionDto' })

export type AnnotationSortOptionDto = Schema.Schema.Type<typeof AnnotationSortOptionDtoSchema>

export const FilterEntityTypeSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description:
      'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
  })
  .annotate({ identifier: 'FilterEntityType' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'statements',
          'combination',
          'sortOptions',
          'entityType',
          'limitTo',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AnnotationFilterDto' })

export type AnnotationFilterDto = Schema.Schema.Type<typeof AnnotationFilterDtoSchema>

export const KavitaPlusApiNameSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8])
  .annotate({
    description:
      'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
  })
  .annotate({ identifier: 'KavitaPlusApiName' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['date', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DailyBucketDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['apiName', 'lifetimeCount', 'last30DaysCount', 'dailyBuckets'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ApiUsageDto' })

export type ApiUsageDto = Schema.Schema.Type<typeof ApiUsageDtoSchema>

export const ScrobbleProviderSchema = Schema.Literals([0, 1, 2, 4, 5, 6])
  .annotate({
    description:
      'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
  })
  .annotate({ identifier: 'ScrobbleProvider' })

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
)
  .check(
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
  .annotate({ identifier: 'AppUserCollectionDto' })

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
)
  .check(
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
  .annotate({ identifier: 'AppUserKoboSyncPreferences' })

export type AppUserKoboSyncPreferences = Schema.Schema.Type<typeof AppUserKoboSyncPreferencesSchema>

export const AppUserOpdsPreferencesSchema = Schema.StructWithRest(
  Schema.Struct({
    embedProgressIndicator: Schema.optionalKey(Schema.Boolean),
    includeContinueFrom: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['embedProgressIndicator', 'includeContinueFrom'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppUserOpdsPreferences' })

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
)
  .check(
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
  .annotate({ identifier: 'AppUserSocialPreferences' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'aniListId',
          'malId',
          'mangaBakaId',
          'mangaBakaEditionId',
          'cbrId',
          'hardcoverId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AuditLogMatchExternalIdsParamsDto' })

export type AuditLogMatchExternalIdsParamsDto = Schema.Schema.Type<
  typeof AuditLogMatchExternalIdsParamsDtoSchema
>

export const AuditStatusSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info' })
  .annotate({ identifier: 'AuditStatus' })

export type AuditStatus = Schema.Schema.Type<typeof AuditStatusSchema>

export const AuditSubjectTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5])
  .annotate({
    description:
      'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
  })
  .annotate({ identifier: 'AuditSubjectType' })

export type AuditSubjectType = Schema.Schema.Type<typeof AuditSubjectTypeSchema>

export const AuthKeyProviderSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — User\n- `1` — System' })
  .annotate({ identifier: 'AuthKeyProvider' })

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
)
  .check(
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
  .annotate({ identifier: 'AuthKeyDto' })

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
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['expiresAt'].includes(key))),
  )
  .annotate({ identifier: 'AuthKeyExpiresAtDto' })

export type AuthKeyExpiresAtDto = Schema.Schema.Type<typeof AuthKeyExpiresAtDtoSchema>

export const AuthenticationTypeSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
  })
  .annotate({ identifier: 'AuthenticationType' })

export type AuthenticationType = Schema.Schema.Type<typeof AuthenticationTypeSchema>

export const AuthorChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['libraryId', 'seriesId', 'chapterId', 'title'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AuthorChapterDto' })

export type AuthorChapterDto = Schema.Schema.Type<typeof AuthorChapterDtoSchema>

export const AuthorityValidationDtoSchema = Schema.StructWithRest(
  Schema.Struct({ authority: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['authority'].includes(key))),
  )
  .annotate({ identifier: 'AuthorityValidationDto' })

export type AuthorityValidationDto = Schema.Schema.Type<typeof AuthorityValidationDtoSchema>

export const AuthorityValidationResultSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
  })
  .annotate({ identifier: 'AuthorityValidationResult' })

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
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['title', 'part', 'page', 'children'].includes(key)),
      ),
    )
    .annotate({ identifier: 'BookChapterItem' })

export type BookChapterItem = Schema.Schema.Type<typeof BookChapterItemSchema>

export const MangaFormatSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
  })
  .annotate({ identifier: 'MangaFormat' })

export type MangaFormat = Schema.Schema.Type<typeof MangaFormatSchema>

export const PublicationStatusSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
  })
  .annotate({ identifier: 'PublicationStatus' })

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
)
  .check(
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
  .annotate({ identifier: 'BookInfoDto' })

export type BookInfoDto = Schema.Schema.Type<typeof BookInfoDtoSchema>

export const BookPageLayoutModeSchema = Schema.Literals([0, 1, 2])
  .annotate({
    description:
      'Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)',
  })
  .annotate({ identifier: 'BookPageLayoutMode' })

export type BookPageLayoutMode = Schema.Schema.Type<typeof BookPageLayoutModeSchema>

export const MetadataProviderSchema = Schema.Literals([2, 3, 4])
  .annotate({
    description: 'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
  })
  .annotate({ identifier: 'MetadataProvider' })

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
)
  .check(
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
  .annotate({ identifier: 'SeriesDto' })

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
)
  .check(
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
  .annotate({ identifier: 'BookmarkDto' })

export type BookmarkDto = Schema.Schema.Type<typeof BookmarkDtoSchema>

export const LibraryTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5])
  .annotate({
    description:
      'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
  })
  .annotate({ identifier: 'LibraryType' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['width', 'height', 'pageNumber', 'fileName', 'isWide'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FileDimensionDto' })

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
)
  .check(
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
  .annotate({ identifier: 'BookmarkInfoDto' })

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
)
  .check(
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
  .annotate({ identifier: 'BookmarkSearchResultDto' })

export type BookmarkSearchResultDto = Schema.Schema.Type<typeof BookmarkSearchResultDtoSchema>

export const BreakPointSchema = Schema.Literals([0, 768, 1280, 1440])
  .annotate({
    description: 'Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop',
  })
  .annotate({ identifier: 'BreakPoint' })

export type BreakPoint = Schema.Schema.Type<typeof BreakPointSchema>

export const BrowseGenreDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
    seriesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'title', 'seriesCount', 'chapterCount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BrowseGenreDto' })

export type BrowseGenreDto = Schema.Schema.Type<typeof BrowseGenreDtoSchema>

export const PersonRoleSchema = Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
  .annotate({
    description:
      'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
  })
  .annotate({ identifier: 'PersonRole' })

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
)
  .check(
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
  .annotate({ identifier: 'BrowsePersonDto' })

export type BrowsePersonDto = Schema.Schema.Type<typeof BrowsePersonDtoSchema>

export const BrowseTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
    seriesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'title', 'seriesCount', 'chapterCount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BrowseTagDto' })

export type BrowseTagDto = Schema.Schema.Type<typeof BrowseTagDtoSchema>

export const BulkActionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    force: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids', 'force'].includes(key))),
  )
  .annotate({ identifier: 'BulkActionDto' })

export type BulkActionDto = Schema.Schema.Type<typeof BulkActionDtoSchema>

export const BulkChapterSizeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['chapterIds'].includes(key))),
  )
  .annotate({ identifier: 'BulkChapterSizeRequest' })

export type BulkChapterSizeRequest = Schema.Schema.Type<typeof BulkChapterSizeRequestSchema>

export const BulkReadingListSizeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    readingListIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['readingListIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BulkReadingListSizeRequest' })

export type BulkReadingListSizeRequest = Schema.Schema.Type<typeof BulkReadingListSizeRequestSchema>

export const BulkRemoveBookmarkForSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
  )
  .annotate({ identifier: 'BulkRemoveBookmarkForSeriesDto' })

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
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
  )
  .annotate({ identifier: 'BulkSeriesSizeRequest' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['profileIds', 'seriesIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BulkSetSeriesProfiles' })

export type BulkSetSeriesProfiles = Schema.Schema.Type<typeof BulkSetSeriesProfilesSchema>

export const BulkUpdateSideNavStreamVisibilityDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    visibility: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ids', 'visibility'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BulkUpdateSideNavStreamVisibilityDto' })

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
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['volumeIds'].includes(key))),
  )
  .annotate({ identifier: 'BulkVolumeSizeRequest' })

export type BulkVolumeSizeRequest = Schema.Schema.Type<typeof BulkVolumeSizeRequestSchema>

export const CancelKavitaPlusLicenseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.NullOr(Schema.String),
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'comment'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CancelKavitaPlusLicenseDto' })

export type CancelKavitaPlusLicenseDto = Schema.Schema.Type<typeof CancelKavitaPlusLicenseDtoSchema>

export const CblImportReasonSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
  .annotate({
    description:
      'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
  })
  .annotate({ identifier: 'CblImportReason' })

export type CblImportReason = Schema.Schema.Type<typeof CblImportReasonSchema>

export const CblMatchTierSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, -1])
  .annotate({
    description:
      'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
  })
  .annotate({ identifier: 'CblMatchTier' })

export type CblMatchTier = Schema.Schema.Type<typeof CblMatchTierSchema>

export const CblSeriesCandidateSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesId', 'libraryId', 'seriesName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CblSeriesCandidate' })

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
)
  .check(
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
  .annotate({ identifier: 'CblBookResult' })

export type CblBookResult = Schema.Schema.Type<typeof CblBookResultSchema>

export const CblItemDecisionSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesId', 'volumeId', 'chapterId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CblItemDecision' })

export type CblItemDecision = Schema.Schema.Type<typeof CblItemDecisionSchema>

export const CblImportDecisionsSchema = Schema.StructWithRest(
  Schema.Struct({
    itemResolutions: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, CblItemDecisionSchema)),
    ),
    saveAsRemapRules: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['itemResolutions', 'saveAsRemapRules'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CblImportDecisions' })

export type CblImportDecisions = Schema.Schema.Type<typeof CblImportDecisionsSchema>

export const ReadingListProviderSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url' })
  .annotate({ identifier: 'ReadingListProvider' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fileName', 'decisions', 'provider', 'repoPath', 'downloadUrl', 'sha', 'promote'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'CblFinalizeRequestDto' })

export type CblFinalizeRequestDto = Schema.Schema.Type<typeof CblFinalizeRequestDtoSchema>

export const CblImportResultSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success' })
  .annotate({ identifier: 'CblImportResult' })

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
)
  .check(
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
  .annotate({ identifier: 'CblImportSummaryDto' })

export type CblImportSummaryDto = Schema.Schema.Type<typeof CblImportSummaryDtoSchema>

export const CblReValidateRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({ fileName: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['fileName'].includes(key))),
  )
  .annotate({ identifier: 'CblReValidateRequestDto' })

export type CblReValidateRequestDto = Schema.Schema.Type<typeof CblReValidateRequestDtoSchema>

export const CblRemapRuleKindSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter' })
  .annotate({ identifier: 'CblRemapRuleKind' })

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
)
  .check(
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
  .annotate({ identifier: 'CblRepoItemDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['remaining', 'limit', 'resetsAtUtc', 'isLow', 'isExhausted'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GithubRateLimitDto' })

export type GithubRateLimitDto = Schema.Schema.Type<typeof GithubRateLimitDtoSchema>

export const CblRepoBrowseResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(CblRepoItemDtoSchema))),
    rateLimit: Schema.optionalKey(GithubRateLimitDtoSchema),
    fromCache: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'rateLimit', 'fromCache'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CblRepoBrowseResultDto' })

export type CblRepoBrowseResultDto = Schema.Schema.Type<typeof CblRepoBrowseResultDtoSchema>

export const CblRepoImportRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({ items: Schema.optionalKey(Schema.NullOr(Schema.Array(CblRepoItemDtoSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))
  .annotate({ identifier: 'CblRepoImportRequestDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'fileName', 'provider', 'repoPath', 'downloadUrl', 'sha'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CblSavedFileDto' })

export type CblSavedFileDto = Schema.Schema.Type<typeof CblSavedFileDtoSchema>

export const ChangeEmailOnLicenseDtoSchema = Schema.StructWithRest(
  Schema.Struct({ oldEmail: Schema.NullOr(Schema.String), newEmail: Schema.NullOr(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['oldEmail', 'newEmail'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ChangeEmailOnLicenseDto' })

export type ChangeEmailOnLicenseDto = Schema.Schema.Type<typeof ChangeEmailOnLicenseDtoSchema>

export const RatingAuthoritySchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — User\n- `1` — Critic' })
  .annotate({ identifier: 'RatingAuthority' })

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
)
  .check(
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
  .annotate({ identifier: 'UserReviewDto' })

export type UserReviewDto = Schema.Schema.Type<typeof UserReviewDtoSchema>

export const RatingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    averageScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    provider: Schema.optionalKey(ScrobbleProviderSchema),
    authority: Schema.optionalKey(RatingAuthoritySchema),
    providerUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['averageScore', 'provider', 'authority', 'providerUrl'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RatingDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['rating', 'hasBeenRated', 'reviews', 'ratings'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ChapterDetailPlusDto' })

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
)
  .check(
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
  .annotate({ identifier: 'MangaFileDto' })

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
)
  .check(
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
  .annotate({ identifier: 'PersonDto' })

export type PersonDto = Schema.Schema.Type<typeof PersonDtoSchema>

export const GenreTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'title'].includes(key))),
  )
  .annotate({ identifier: 'GenreTagDto' })

export type GenreTagDto = Schema.Schema.Type<typeof GenreTagDtoSchema>

export const TagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'title'].includes(key))),
  )
  .annotate({ identifier: 'TagDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ChapterDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ChapterInfoDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['chapterId', 'seriesId', 'seriesTitle', 'title', 'removedAtUtc'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ChapterRestoreInfoDto' })

export type ChapterRestoreInfoDto = Schema.Schema.Type<typeof ChapterRestoreInfoDtoSchema>

export const CharacterRoleSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background' })
  .annotate({ identifier: 'CharacterRole' })

export type CharacterRole = Schema.Schema.Type<typeof CharacterRoleSchema>

export const CheckForFilesInFolderRootsDtoSchema = Schema.StructWithRest(
  Schema.Struct({ roots: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['roots'].includes(key))))
  .annotate({ identifier: 'CheckForFilesInFolderRootsDto' })

export type CheckForFilesInFolderRootsDto = Schema.Schema.Type<
  typeof CheckForFilesInFolderRootsDtoSchema
>

export const ClientDeviceTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7])
  .annotate({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
  })
  .annotate({ identifier: 'ClientDeviceType' })

export type ClientDeviceType = Schema.Schema.Type<typeof ClientDeviceTypeSchema>

export const ClientDevicePlatformSchema = Schema.Literals([0, 1, 2, 3, 4, 5])
  .annotate({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
  })
  .annotate({ identifier: 'ClientDevicePlatform' })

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
)
  .check(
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
  .annotate({ identifier: 'ClientInfoDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ClientDeviceDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ClientDeviceTypeStatCount' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['collectionTagId', 'collectionTagTitle', 'seriesIds'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CollectionTagBulkAddDto' })

export type CollectionTagBulkAddDto = Schema.Schema.Type<typeof CollectionTagBulkAddDtoSchema>

export const ColorScapeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    primary: Schema.optionalKey(Schema.NullOr(Schema.String)),
    secondary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['primary', 'secondary'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ColorScapeDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'token', 'password', 'username'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConfirmEmailDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConfirmEmailUpdateDto' })

export type ConfirmEmailUpdateDto = Schema.Schema.Type<typeof ConfirmEmailUpdateDtoSchema>

export const ConfirmMigrationEmailDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    token: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConfirmMigrationEmailDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'token', 'password'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConfirmPasswordResetDto' })

export type ConfirmPasswordResetDto = Schema.Schema.Type<typeof ConfirmPasswordResetDtoSchema>

export const ConflictResolutionSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace' })
  .annotate({ identifier: 'ConflictResolution' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['sourceLibraryId', 'targetLibraryIds', 'includeType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CopySettingsFromLibraryDto' })

export type CopySettingsFromLibraryDto = Schema.Schema.Type<typeof CopySettingsFromLibraryDtoSchema>

export const CoverImageSizeSchema = Schema.Literals([1, 2, 3, 4])
  .annotate({
    description: 'Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge',
  })
  .annotate({ identifier: 'CoverImageSize' })

export type CoverImageSize = Schema.Schema.Type<typeof CoverImageSizeSchema>

export const EmailDevicePlatformSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description: 'Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo',
  })
  .annotate({ identifier: 'EmailDevicePlatform' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'platform', 'emailAddress'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateEmailDeviceDto' })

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
)
  .check(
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
  .annotate({ identifier: 'CreatePersonalToCDto' })

export type CreatePersonalToCDto = Schema.Schema.Type<typeof CreatePersonalToCDtoSchema>

export const CreateReadingListDtoSchema = Schema.StructWithRest(
  Schema.Struct({ title: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['title'].includes(key))))
  .annotate({ identifier: 'CreateReadingListDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cblSeriesName', 'seriesId', 'cblVolume', 'cblNumber', 'volumeId', 'chapterId'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'CreateRemapRuleDto' })

export type CreateRemapRuleDto = Schema.Schema.Type<typeof CreateRemapRuleDtoSchema>

export const DashboardStreamTypeSchema = Schema.Literals([1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
  })
  .annotate({ identifier: 'DashboardStreamType' })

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
)
  .check(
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
  .annotate({ identifier: 'DashboardStreamDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count', 'format'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DateTimeStatCountWithFormat' })

export type DateTimeStatCountWithFormat = Schema.Schema.Type<
  typeof DateTimeStatCountWithFormatSchema
>

export const DayOfWeekSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6])
  .annotate({
    description:
      'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
  })
  .annotate({ identifier: 'DayOfWeek' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DayOfWeekStatCount' })

export type DayOfWeekStatCount = Schema.Schema.Type<typeof DayOfWeekStatCountSchema>

export const DecodeFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({ encodedFilter: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['encodedFilter'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DecodeFilterDto' })

export type DecodeFilterDto = Schema.Schema.Type<typeof DecodeFilterDtoSchema>

export const DeleteChaptersDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['chapterIds'].includes(key))),
  )
  .annotate({ identifier: 'DeleteChaptersDto' })

export type DeleteChaptersDto = Schema.Schema.Type<typeof DeleteChaptersDtoSchema>

export const DeleteCollectionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({ collectionIds: Schema.Array(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['collectionIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteCollectionsDto' })

export type DeleteCollectionsDto = Schema.Schema.Type<typeof DeleteCollectionsDtoSchema>

export const DeleteReadingListsDtoSchema = Schema.StructWithRest(
  Schema.Struct({ readingListIds: Schema.Array(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['readingListIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteReadingListsDto' })

export type DeleteReadingListsDto = Schema.Schema.Type<typeof DeleteReadingListsDtoSchema>

export const DeleteSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
  )
  .annotate({ identifier: 'DeleteSeriesDto' })

export type DeleteSeriesDto = Schema.Schema.Type<typeof DeleteSeriesDtoSchema>

export const DeviceClientBreakdownDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(ClientDeviceTypeStatCountSchema))),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['records', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeviceClientBreakdownDto' })

export type DeviceClientBreakdownDto = Schema.Schema.Type<typeof DeviceClientBreakdownDtoSchema>

export const DirectoryDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fullPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'fullPath'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DirectoryDto' })

export type DirectoryDto = Schema.Schema.Type<typeof DirectoryDtoSchema>

export const DownloadBookmarkDtoSchema = Schema.StructWithRest(
  Schema.Struct({ bookmarks: Schema.Array(BookmarkDtoSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['bookmarks'].includes(key))),
  )
  .annotate({ identifier: 'DownloadBookmarkDto' })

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
)
  .check(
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
  .annotate({ identifier: 'DownloadableSiteThemeDto' })

export type DownloadableSiteThemeDto = Schema.Schema.Type<typeof DownloadableSiteThemeDtoSchema>

export const EditionEntryTypeSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other' })
  .annotate({ identifier: 'EditionEntryType' })

export type EditionEntryType = Schema.Schema.Type<typeof EditionEntryTypeSchema>

export const EmailDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    platform: Schema.optionalKey(EmailDevicePlatformSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'emailAddress', 'platform'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EmailDeviceDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'sent', 'sendDate', 'emailTemplate', 'errorMessage', 'toUserName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EmailHistoryDto' })

export type EmailHistoryDto = Schema.Schema.Type<typeof EmailHistoryDtoSchema>

export const EmailTestResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    successful: Schema.optionalKey(Schema.Boolean),
    errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['successful', 'errorMessage', 'emailAddress'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EmailTestResultDto' })

export type EmailTestResultDto = Schema.Schema.Type<typeof EmailTestResultDtoSchema>

export const EncodeFormatSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description: 'Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG',
  })
  .annotate({ identifier: 'EncodeFormat' })

export type EncodeFormat = Schema.Schema.Type<typeof EncodeFormatSchema>

export const FontProviderSchema = Schema.Literals([1, 2])
  .annotate({ description: 'Members:\n- `1` — System\n- `2` — User' })
  .annotate({ identifier: 'FontProvider' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'family', 'name', 'provider', 'fileName', 'style', 'weight'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EpubFontDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ExternalChapterDto' })

export type ExternalChapterDto = Schema.Schema.Type<typeof ExternalChapterDtoSchema>

export const ExternalCoverImageTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8])
  .annotate({
    description:
      'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
  })
  .annotate({ identifier: 'ExternalCoverImageType' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['url', 'type', 'number', 'language'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ExternalCoverResponseDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ExternalEditionDto' })

export type ExternalEditionDto = Schema.Schema.Type<typeof ExternalEditionDtoSchema>

export const PlusMediaFormatSchema = Schema.Literals([1, 2, 3, 4, 5])
  .annotate({
    description:
      'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
  })
  .annotate({ identifier: 'PlusMediaFormat' })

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
)
  .check(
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
  .annotate({ identifier: 'ExternalMetadataIdsDto' })

export type ExternalMetadataIdsDto = Schema.Schema.Type<typeof ExternalMetadataIdsDtoSchema>

export const LocalizedTitleDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isPrimary: Schema.optionalKey(Schema.Boolean),
    isOfficial: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['title', 'isPrimary', 'isOfficial'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LocalizedTitleDto' })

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
)
  .check(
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
  .annotate({ identifier: 'SeriesStaffDto' })

export type SeriesStaffDto = Schema.Schema.Type<typeof SeriesStaffDtoSchema>

export const TagWeightSchema = Schema.Literals([1, 2, 3, 4, 5])
  .annotate({
    description:
      'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
  })
  .annotate({ identifier: 'TagWeight' })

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
)
  .check(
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
  .annotate({ identifier: 'MetadataTagDto' })

export type MetadataTagDto = Schema.Schema.Type<typeof MetadataTagDtoSchema>

export const RelationKindSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16,
])
  .annotate({
    description:
      'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
  })
  .annotate({ identifier: 'RelationKind' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'description', 'url', 'imageUrl', 'role'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesCharacter' })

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
  )
    .check(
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
    .annotate({ identifier: 'ExternalSeriesDetailDto' })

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
  )
    .check(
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
    .annotate({ identifier: 'SeriesRelationship' })

export type SeriesRelationship = Schema.Schema.Type<typeof SeriesRelationshipSchema>

export const RecommendationSourceSchema = Schema.Literals([1, 2, 3])
  .annotate({ description: 'Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized' })
  .annotate({ identifier: 'RecommendationSource' })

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
)
  .check(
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
  .annotate({ identifier: 'ExternalSeriesDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['series', 'matchRating'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ExternalSeriesMatchDto' })

export type ExternalSeriesMatchDto = Schema.Schema.Type<typeof ExternalSeriesMatchDtoSchema>

export const ExternalSourceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()),
    name: Schema.NullOr(Schema.String),
    host: Schema.NullOr(Schema.String),
    apiKey: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'host', 'apiKey'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ExternalSourceDto' })

export type ExternalSourceDto = Schema.Schema.Type<typeof ExternalSourceDtoSchema>

export const MetadataFieldTypeSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Genre\n- `1` — Tag' })
  .annotate({ identifier: 'MetadataFieldType' })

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
)
  .check(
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
  .annotate({ identifier: 'MetadataFieldMappingDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['blacklist', 'whitelist', 'ageRatingMappings', 'fieldMappings'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FieldMappingsDto' })

export type FieldMappingsDto = Schema.Schema.Type<typeof FieldMappingsDtoSchema>

export const SeriesNameLanguageDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localizedName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'localizedName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeriesNameLanguageDto' })

export type SeriesNameLanguageDto = Schema.Schema.Type<typeof SeriesNameLanguageDtoSchema>

export const MetadataSettingFieldSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 20, 21, 22, 23, 24, 25, 40,
])
  .annotate({
    description:
      'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
  })
  .annotate({ identifier: 'MetadataSettingField' })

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
)
  .check(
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
  .annotate({ identifier: 'MetadataSettingsDto' })

export type MetadataSettingsDto = Schema.Schema.Type<typeof MetadataSettingsDtoSchema>

export const FieldMappingsImportResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    success: Schema.optionalKey(Schema.Boolean),
    resultingMetadataSettings: Schema.optionalKey(MetadataSettingsDtoSchema),
    ageRatingConflicts: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['success', 'resultingMetadataSettings', 'ageRatingConflicts'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FieldMappingsImportResultDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['extension', 'format', 'totalSize', 'totalFiles'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FileExtensionDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['totalFileSize', 'fileBreakdown'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FileExtensionBreakdownDto' })

export type FileExtensionBreakdownDto = Schema.Schema.Type<typeof FileExtensionBreakdownDtoSchema>

export const FileTypeGroupSchema = Schema.Literals([1, 2, 3, 4])
  .annotate({
    description: 'Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images',
  })
  .annotate({ identifier: 'FileTypeGroup' })

export type FileTypeGroup = Schema.Schema.Type<typeof FileTypeGroupSchema>

export const FolderWatchFallbackReasonSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Errors\n- `1` — MissedChange' })
  .annotate({ identifier: 'FolderWatchFallbackReason' })

export type FolderWatchFallbackReason = Schema.Schema.Type<typeof FolderWatchFallbackReasonSchema>

export const FolderWatchMethodSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
  })
  .annotate({ identifier: 'FolderWatchMethod' })

export type FolderWatchMethod = Schema.Schema.Type<typeof FolderWatchMethodSchema>

export const FolderWatchModeSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description:
      'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
  })
  .annotate({ identifier: 'FolderWatchMode' })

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
)
  .check(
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
  .annotate({ identifier: 'FolderWatchStatusDto' })

export type FolderWatchStatusDto = Schema.Schema.Type<typeof FolderWatchStatusDtoSchema>

export const FontDeleteResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    deleted: Schema.optionalKey(Schema.Boolean),
    inUse: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deleted', 'inUse'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FontDeleteResultDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GenreTagDtoStatCount' })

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
)
  .check(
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
  .annotate({ identifier: 'GroupedSeriesDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['r', 'g', 'b', 'a'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RgbaColor' })

export type RgbaColor = Schema.Schema.Type<typeof RgbaColorSchema>

export const HighlightSlotSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    slotNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    color: Schema.optionalKey(RgbaColorSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'slotNumber', 'color'].includes(key)),
    ),
  )
  .annotate({ identifier: 'HighlightSlot' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['minHours', 'maxHours', 'avgHours', 'wordCount', 'pageCount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HourEstimateRangeDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'combination', 'limitTo', 'entityType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IFilterDto' })

export type IFilterDto = Schema.Schema.Type<typeof IFilterDtoSchema>

export const IdentityProviderSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)' })
  .annotate({ identifier: 'IdentityProvider' })

export type IdentityProvider = Schema.Schema.Type<typeof IdentityProviderSchema>

export const ImportModeSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Replace\n- `1` — Merge' })
  .annotate({ identifier: 'ImportMode' })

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
)
  .check(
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
  .annotate({ identifier: 'ImportSettingsDto' })

export type ImportSettingsDto = Schema.Schema.Type<typeof ImportSettingsDtoSchema>

export const ImportFieldMappingsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    settings: Schema.optionalKey(ImportSettingsDtoSchema),
    data: Schema.optionalKey(FieldMappingsDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['settings', 'data'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ImportFieldMappingsDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Int32StatCount' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['email', 'roles', 'libraries', 'ageRestriction'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'InviteUserDto' })

export type InviteUserDto = Schema.Schema.Type<typeof InviteUserDtoSchema>

export const InviteUserResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    emailLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    emailSent: Schema.optionalKey(Schema.Boolean),
    invalidEmail: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['emailLink', 'emailSent', 'invalidEmail'].includes(key)),
    ),
  )
  .annotate({ identifier: 'InviteUserResponse' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'title', 'createdAtUtc', 'lastExecutionUtc', 'cron'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'JobDto' })

export type JobDto = Schema.Schema.Type<typeof JobDtoSchema>

export const JumpKeyDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['size', 'key', 'title'].includes(key)),
    ),
  )
  .annotate({ identifier: 'JumpKeyDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fileName', 'renderName', 'translationCompletion', 'isRtL', 'hash'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KavitaLocale' })

export type KavitaLocale = Schema.Schema.Type<typeof KavitaLocaleSchema>

export const KavitaPlusAuditCategorySchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
  })
  .annotate({ identifier: 'KavitaPlusAuditCategory' })

export type KavitaPlusAuditCategory = Schema.Schema.Type<typeof KavitaPlusAuditCategorySchema>

export const KavitaPlusEventTypeSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 10, 11, 13, 20, 21, 22, 30, 31, 40, 41, 50, 51, 52, 53, 54, 55, 56, 57, 60, 61,
  62, 80, 81,
])
  .annotate({
    description:
      'Members:\n- `0` — SeriesMatched\n- `1` — SeriesMatchFailed\n- `2` — SeriesBlacklisted\n- `3` — SeriesMatchFixed\n- `4` — SeriesDontMatchSet\n- `5` — SeriesMetadataProviderOverrideSet\n- `10` — MetadataFetched\n- `11` — MetadataUpdated\n- `13` — CoverUpdated\n- `20` — ChapterMetadataUpdated\n- `21` — ChapterCoverUpdated\n- `22` — VolumeCoverUpdated\n- `30` — PersonCoverUpdated\n- `31` — PersonAliasAdded\n- `40` — CollectionSynced\n- `41` — CollectionItemAdded\n- `50` — ScrobbleEventCreated\n- `51` — ScrobbleEventUpdated\n- `52` — ScrobbleEventSent\n- `53` — ScrobbleEventFailed\n- `54` — ScrobbleRateLimitHit\n- `55` — ScrobbleEventSkipped\n- `56` — ScrobbleHoldRemoved\n- `57` — ScrobbleHoldAdded\n- `60` — SyncStarted\n- `61` — SyncCompleted\n- `62` — SyncFailed\n- `80` — SystemTokenRefresh\n- `81` — SystemProviderInfoSync',
  })
  .annotate({ identifier: 'KavitaPlusEventType' })

export type KavitaPlusEventType = Schema.Schema.Type<typeof KavitaPlusEventTypeSchema>

export const MetadataFieldChangeKindSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
])
  .annotate({
    description:
      'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
  })
  .annotate({ identifier: 'MetadataFieldChangeKind' })

export type MetadataFieldChangeKind = Schema.Schema.Type<typeof MetadataFieldChangeKindSchema>

export const MetadataFieldChangeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(MetadataFieldChangeKindSchema),
    from: Schema.optionalKey(Schema.Unknown),
    to: Schema.optionalKey(Schema.Unknown),
    note: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'from', 'to', 'note'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MetadataFieldChangeDto' })

export type MetadataFieldChangeDto = Schema.Schema.Type<typeof MetadataFieldChangeDtoSchema>

export const ScrobbleEventTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5])
  .annotate({
    description:
      'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
  })
  .annotate({ identifier: 'ScrobbleEventType' })

export type ScrobbleEventType = Schema.Schema.Type<typeof ScrobbleEventTypeSchema>

export const ScrobbleReadStatusSchema = Schema.Literals([0, 1, 2, 3, 4, 5])
  .annotate({
    description:
      'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
  })
  .annotate({ identifier: 'ScrobbleReadStatus' })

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
)
  .check(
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
  .annotate({ identifier: 'KavitaPlusScrobbleDetailsDto' })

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
)
  .check(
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
  .annotate({ identifier: 'KavitaPlusAuditMatchDetailsDto' })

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
)
  .check(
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
  .annotate({ identifier: 'KavitaPlusAuditSyncDetailsDto' })

export type KavitaPlusAuditSyncDetailsDto = Schema.Schema.Type<
  typeof KavitaPlusAuditSyncDetailsDtoSchema
>

export const MetadataFetchTriggerSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
  })
  .annotate({ identifier: 'MetadataFetchTrigger' })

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
)
  .check(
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
  .annotate({ identifier: 'KavitaPlusAuditMetadataExtrasDto' })

export type KavitaPlusAuditMetadataExtrasDto = Schema.Schema.Type<
  typeof KavitaPlusAuditMetadataExtrasDtoSchema
>

export const KavitaPlusUserInfoSchema = Schema.StructWithRest(
  Schema.Struct({ username: Schema.NullOr(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))),
  )
  .annotate({ identifier: 'KavitaPlusUserInfo' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['provider', 'validUntilUtc', 'userInfo'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KavitaPlusAuditSystemDetailsDto' })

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
)
  .check(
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
  .annotate({ identifier: 'KavitaPlusAuditEntryDto' })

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
)
  .check(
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
  .annotate({ identifier: 'KavitaPlusAuditFilterDto' })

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
)
  .check(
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
  .annotate({ identifier: 'KavitaPlusAuditSeriesInfoDto' })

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
)
  .check(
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
  .annotate({ identifier: 'KavitaPlusAuditStatsDto' })

export type KavitaPlusAuditStatsDto = Schema.Schema.Type<typeof KavitaPlusAuditStatsDtoSchema>

export const KavitaPlusBillingIntervalSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({ description: 'Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year' })
  .annotate({ identifier: 'KavitaPlusBillingInterval' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['generatedAtUtc', 'stats'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KavitaPlusLicenseUsageDto' })

export type KavitaPlusLicenseUsageDto = Schema.Schema.Type<typeof KavitaPlusLicenseUsageDtoSchema>

export const KavitaPlusMyAuditStatsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    events24H: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    failures24H: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    scrobbleQueueCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['events24H', 'failures24H', 'scrobbleQueueCount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KavitaPlusMyAuditStatsDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['productName', 'priceAmount', 'priceCurrency', 'billingInterval'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KavitaPlusProductInfoDto' })

export type KavitaPlusProductInfoDto = Schema.Schema.Type<typeof KavitaPlusProductInfoDtoSchema>

export const KavitaPlusProviderHealthIncidentTypeSchema = Schema.Literals([1, 2])
  .annotate({ description: 'Members:\n- `1` — Degraded\n- `2` — Down' })
  .annotate({ identifier: 'KavitaPlusProviderHealthIncidentType' })

export type KavitaPlusProviderHealthIncidentType = Schema.Schema.Type<
  typeof KavitaPlusProviderHealthIncidentTypeSchema
>

export const KavitaPlusProviderHealthStatusSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description: 'Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down',
  })
  .annotate({ identifier: 'KavitaPlusProviderHealthStatus' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['startedAtUtc', 'endedAtUtc', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KavitaPlusProviderIncidentDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['provider', 'avgLatencyMs', 'status', 'lastIncident'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KavitaPlusProviderHealthSnapshotDto' })

export type KavitaPlusProviderHealthSnapshotDto = Schema.Schema.Type<
  typeof KavitaPlusProviderHealthSnapshotDtoSchema
>

export const KavitaPlusRegistrationErrorCodeSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
  })
  .annotate({ identifier: 'KavitaPlusRegistrationErrorCode' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['success', 'isSubscriptionActive', 'errorCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KavitaPlusRegisterResultDto' })

export type KavitaPlusRegisterResultDto = Schema.Schema.Type<
  typeof KavitaPlusRegisterResultDtoSchema
>

export const KavitaPlusSubscriptionStateSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
  })
  .annotate({ identifier: 'KavitaPlusSubscriptionState' })

export type KavitaPlusSubscriptionState = Schema.Schema.Type<
  typeof KavitaPlusSubscriptionStateSchema
>

export const KepubifyCheckStatusSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported' })
  .annotate({ identifier: 'KepubifyCheckStatus' })

export type KepubifyCheckStatus = Schema.Schema.Type<typeof KepubifyCheckStatusSchema>

export const KepubifyOffReasonSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description:
      'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
  })
  .annotate({ identifier: 'KepubifyOffReason' })

export type KepubifyOffReason = Schema.Schema.Type<typeof KepubifyOffReasonSchema>

export const KepubifySourceSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Shipped\n- `1` — Custom' })
  .annotate({ identifier: 'KepubifySource' })

export type KepubifySource = Schema.Schema.Type<typeof KepubifySourceSchema>

export const KepubifyStatusDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(KepubifyCheckStatusSchema),
    source: Schema.optionalKey(KepubifySourceSchema),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    reason: Schema.optionalKey(KepubifyOffReasonSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'source', 'path', 'reason'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KepubifyStatusDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['key', 'control', 'shift', 'meta', 'alt', 'controllerSequence'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KeyBind' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'deviceId', 'removedChapterCount', 'lastSync'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KoboSyncPointDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['document', 'device_id', 'device', 'percentage', 'progress', 'timestamp'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'KoreaderBookDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['document', 'timestamp'].includes(key)),
    ),
  )
  .annotate({ identifier: 'KoreaderProgressUpdateDto' })

export type KoreaderProgressUpdateDto = Schema.Schema.Type<typeof KoreaderProgressUpdateDtoSchema>

export const LanguageDtoSchema = Schema.StructWithRest(
  Schema.Struct({ isoCode: Schema.NullOr(Schema.String), title: Schema.NullOr(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['isoCode', 'title'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LanguageDto' })

export type LanguageDto = Schema.Schema.Type<typeof LanguageDtoSchema>

export const LayoutModeSchema = Schema.Literals([1, 2, 3])
  .annotate({
    description:
      'Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)',
  })
  .annotate({ identifier: 'LayoutMode' })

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
)
  .check(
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
  .annotate({ identifier: 'LibraryDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LibraryDtoStatCount' })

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
)
  .check(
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
  .annotate({ identifier: 'LicenseInfoDto' })

export type LicenseInfoDto = Schema.Schema.Type<typeof LicenseInfoDtoSchema>

export const LoginDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'password', 'apiKey'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LoginDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['title', 'stackId', 'url', 'author', 'seriesCount', 'restackCount', 'existingId'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'MalStackDto' })

export type MalStackDto = Schema.Schema.Type<typeof MalStackDtoSchema>

export const MatchStateOptionSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
  })
  .annotate({ identifier: 'MatchStateOption' })

export type MatchStateOption = Schema.Schema.Type<typeof MatchStateOptionSchema>

export const ManageMatchFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    matchStateOption: Schema.optionalKey(MatchStateOptionSchema),
    libraryType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    searchTerm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['matchStateOption', 'libraryType', 'searchTerm'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ManageMatchFilterDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['series', 'isMatched', 'validUntilUtc'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ManageMatchSeriesDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MangaFormatStatCount' })

export type MangaFormatStatCount = Schema.Schema.Type<typeof MangaFormatStatCountSchema>

export const MarkChapterReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['seriesId', 'chapterId', 'generateReadingSession'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MarkChapterReadDto' })

export type MarkChapterReadDto = Schema.Schema.Type<typeof MarkChapterReadDtoSchema>

export const MarkMultipleSeriesAsReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesIds', 'generateReadingSession'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MarkMultipleSeriesAsReadDto' })

export type MarkMultipleSeriesAsReadDto = Schema.Schema.Type<
  typeof MarkMultipleSeriesAsReadDtoSchema
>

export const MarkReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesId', 'generateReadingSession'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MarkReadDto' })

export type MarkReadDto = Schema.Schema.Type<typeof MarkReadDtoSchema>

export const MarkVolumeReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    generateReadingSession: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['seriesId', 'volumeId', 'generateReadingSession'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MarkVolumeReadDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['seriesId', 'volumeIds', 'chapterIds', 'generateReadingSession'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MarkVolumesReadDto' })

export type MarkVolumesReadDto = Schema.Schema.Type<typeof MarkVolumesReadDtoSchema>

export const MatchSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    query: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isStandAlone: Schema.optionalKey(Schema.Boolean),
    provider: Schema.optionalKey(MetadataProviderSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['seriesId', 'query', 'isStandAlone', 'provider'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MatchSeriesDto' })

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
)
  .check(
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
  .annotate({ identifier: 'MatchSeriesInfoDto' })

export type MatchSeriesInfoDto = Schema.Schema.Type<typeof MatchSeriesInfoDtoSchema>

export const MatchSeriesResultDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: Schema.optionalKey(MetadataProviderSchema),
    matches: Schema.optionalKey(Schema.NullOr(Schema.Array(ExternalSeriesMatchDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['provider', 'matches'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MatchSeriesResultDto' })

export type MatchSeriesResultDto = Schema.Schema.Type<typeof MatchSeriesResultDtoSchema>

export const MatchedExternalSeriesCountDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    dontMatchCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    notMatchedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    erroredCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['totalCount', 'dontMatchCount', 'notMatchedCount', 'erroredCount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MatchedExternalSeriesCountDto' })

export type MatchedExternalSeriesCountDto = Schema.Schema.Type<
  typeof MatchedExternalSeriesCountDtoSchema
>

export const MediaErrorProducerSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description:
      'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
  })
  .annotate({ identifier: 'MediaErrorProducer' })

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
)
  .check(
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
  .annotate({ identifier: 'MediaErrorDto' })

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
)
  .check(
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
  .annotate({ identifier: 'MemberDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'username', 'created', 'createdUtc'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MemberInfoDto' })

export type MemberInfoDto = Schema.Schema.Type<typeof MemberInfoDtoSchema>

export const MostReadAuthorsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalChaptersRead: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapters: Schema.optionalKey(Schema.NullOr(Schema.Array(AuthorChapterDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['authorId', 'authorName', 'totalChaptersRead', 'chapters'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MostReadAuthorsDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['chapterNumber', 'volumeNumber', 'expectedDate', 'title'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'NextExpectedChapterDto' })

export type NextExpectedChapterDto = Schema.Schema.Type<typeof NextExpectedChapterDtoSchema>

export const OAuthUpstreamSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
  })
  .annotate({ identifier: 'OAuthUpstream' })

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
)
  .check(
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
  .annotate({ identifier: 'OidcConfigDto' })

export type OidcConfigDto = Schema.Schema.Type<typeof OidcConfigDtoSchema>

export const OidcPublicConfigDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    autoLogin: Schema.optionalKey(Schema.Boolean),
    disablePasswordAuthentication: Schema.optionalKey(Schema.Boolean),
    providerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enabled: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['autoLogin', 'disablePasswordAuthentication', 'providerName', 'enabled'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OidcPublicConfigDto' })

export type OidcPublicConfigDto = Schema.Schema.Type<typeof OidcPublicConfigDtoSchema>

export const PageLayoutModeSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Cards\n- `1` — List' })
  .annotate({ identifier: 'PageLayoutMode' })

export type PageLayoutMode = Schema.Schema.Type<typeof PageLayoutModeSchema>

export const PageSplitOptionSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description:
      'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
  })
  .annotate({ identifier: 'PageSplitOption' })

export type PageSplitOption = Schema.Schema.Type<typeof PageSplitOptionSchema>

export const ParseBulkRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    names: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    libraryType: Schema.optionalKey(LibraryTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['names', 'libraryType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ParseBulkRequestDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ParseResultDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['results', 'errors', 'errorCounts'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ParseBulkResponseDto' })

export type ParseBulkResponseDto = Schema.Schema.Type<typeof ParseBulkResponseDtoSchema>

export const PdfRenderResolutionSchema = Schema.Literals([1, 2, 3])
  .annotate({ description: 'Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra' })
  .annotate({ identifier: 'PdfRenderResolution' })

export type PdfRenderResolution = Schema.Schema.Type<typeof PdfRenderResolutionSchema>

export const PdfScrollModeSchema = Schema.Literals([0, 1, 3])
  .annotate({ description: 'Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page' })
  .annotate({ identifier: 'PdfScrollMode' })

export type PdfScrollMode = Schema.Schema.Type<typeof PdfScrollModeSchema>

export const PdfSpreadModeSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even' })
  .annotate({ identifier: 'PdfSpreadMode' })

export type PdfSpreadMode = Schema.Schema.Type<typeof PdfSpreadModeSchema>

export const PdfThemeSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Dark\n- `1` — Light' })
  .annotate({ identifier: 'PdfTheme' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['personId', 'name', 'alias'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PersonAliasCheckDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PersonDtoStatCount' })

export type PersonDtoStatCount = Schema.Schema.Type<typeof PersonDtoStatCountSchema>

export const PersonFilterFieldSchema = Schema.Literals([1, 2, 3, 4, 5])
  .annotate({
    description:
      'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
  })
  .annotate({ identifier: 'PersonFilterField' })

export type PersonFilterField = Schema.Schema.Type<typeof PersonFilterFieldSchema>

export const PersonFilterStatementDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comparison: Schema.optionalKey(FilterComparisonSchema),
    field: Schema.optionalKey(PersonFilterFieldSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comparison', 'field', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PersonFilterStatementDto' })

export type PersonFilterStatementDto = Schema.Schema.Type<typeof PersonFilterStatementDtoSchema>

export const PersonSortFieldSchema = Schema.Literals([1, 2, 3])
  .annotate({ description: 'Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount' })
  .annotate({ identifier: 'PersonSortField' })

export type PersonSortField = Schema.Schema.Type<typeof PersonSortFieldSchema>

export const PersonSortOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sortField: Schema.optionalKey(PersonSortFieldSchema),
    isAscending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['sortField', 'isAscending'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PersonSortOptionDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'statements',
          'combination',
          'sortOptions',
          'entityType',
          'limitTo',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PersonFilterDto' })

export type PersonFilterDto = Schema.Schema.Type<typeof PersonFilterDtoSchema>

export const PersonMergeDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    destId: Schema.Number.check(Schema.isInt32()),
    srcId: Schema.Number.check(Schema.isInt32()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['destId', 'srcId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PersonMergeDto' })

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
)
  .check(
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
  .annotate({ identifier: 'PersonalToCDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ProfileStatBarDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ProgressDto' })

export type ProgressDto = Schema.Schema.Type<typeof ProgressDtoSchema>

export const PromoteCollectionsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    collectionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    promoted: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['collectionIds', 'promoted'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PromoteCollectionsDto' })

export type PromoteCollectionsDto = Schema.Schema.Type<typeof PromoteCollectionsDtoSchema>

export const PromoteReadingListsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    readingListIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    promoted: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['readingListIds', 'promoted'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PromoteReadingListsDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PublicationStatusStatCount' })

export type PublicationStatusStatCount = Schema.Schema.Type<typeof PublicationStatusStatCountSchema>

export const QueryContextSchema = Schema.Literals([1, 2, 4])
  .annotate({ description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard' })
  .annotate({ identifier: 'QueryContext' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['enabled', 'days', 'transitionStatus', 'excludedPublicationStatus'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReadStatusTransitionRule' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['dataSince', 'stats'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ReadTimeByHourDto' })

export type ReadTimeByHourDto = Schema.Schema.Type<typeof ReadTimeByHourDtoSchema>

export const ReaderModeSchema = Schema.Literals([0, 1, 2])
  .annotate({
    description:
      'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
  })
  .annotate({ identifier: 'ReaderMode' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingActivityDataDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingActivityGraphEntryDto' })

export type ReadingActivityGraphEntryDto = Schema.Schema.Type<
  typeof ReadingActivityGraphEntryDtoSchema
>

export const ReadingDirectionSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — LeftToRight\n- `1` — RightToLeft' })
  .annotate({ identifier: 'ReadingDirection' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingHistoryChapterItemDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingHistoryItemDto' })

export type ReadingHistoryItemDto = Schema.Schema.Type<typeof ReadingHistoryItemDtoSchema>

export const ReadingListTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.NullOr(Schema.String),
    normalizedTitle: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'title', 'normalizedTitle'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ReadingListTagDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingListDto' })

export type ReadingListDto = Schema.Schema.Type<typeof ReadingListDtoSchema>

export const ReadingListFilterFieldSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8])
  .annotate({
    description:
      'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
  })
  .annotate({ identifier: 'ReadingListFilterField' })

export type ReadingListFilterField = Schema.Schema.Type<typeof ReadingListFilterFieldSchema>

export const ReadingListFilterStatementDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comparison: Schema.optionalKey(FilterComparisonSchema),
    field: Schema.optionalKey(ReadingListFilterFieldSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comparison', 'field', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ReadingListFilterStatementDto' })

export type ReadingListFilterStatementDto = Schema.Schema.Type<
  typeof ReadingListFilterStatementDtoSchema
>

export const ReadingListSortFieldSchema = Schema.Literals([1, 2, 3, 4])
  .annotate({
    description:
      'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
  })
  .annotate({ identifier: 'ReadingListSortField' })

export type ReadingListSortField = Schema.Schema.Type<typeof ReadingListSortFieldSchema>

export const ReadingListSortOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sortField: Schema.optionalKey(ReadingListSortFieldSchema),
    isAscending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['sortField', 'isAscending'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ReadingListSortOptionDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'statements',
          'combination',
          'sortOptions',
          'entityType',
          'limitTo',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReadingListFilterDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingListInfoDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingListItemChapterDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'minNumber', 'maxNumber', 'seriesId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReadingListItemVolumeDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingListItemDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['hoursRead', 'pagesRead', 'wordsRead', 'booksRead', 'comicsRead', 'daysInRange'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ReadingPaceDto' })

export type ReadingPaceDto = Schema.Schema.Type<typeof ReadingPaceDtoSchema>

export const ReadingProfileKindSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit' })
  .annotate({ identifier: 'ReadingProfileKind' })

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
)
  .check(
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
  .annotate({ identifier: 'ReadingSessionDto' })

export type ReadingSessionDto = Schema.Schema.Type<typeof ReadingSessionDtoSchema>

export const RecommendedSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    series: SeriesDtoSchema,
    source: Schema.optionalKey(RecommendationSourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['series', 'source'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RecommendedSeriesDto' })

export type RecommendedSeriesDto = Schema.Schema.Type<typeof RecommendedSeriesDtoSchema>

export const RecommendationDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    ownedSeries: Schema.optionalKey(Schema.NullOr(Schema.Array(RecommendedSeriesDtoSchema))),
    externalSeries: Schema.optionalKey(Schema.NullOr(Schema.Array(ExternalSeriesDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ownedSeries', 'externalSeries'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RecommendationDto' })

export type RecommendationDto = Schema.Schema.Type<typeof RecommendationDtoSchema>

export const RefreshSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    forceUpdate: Schema.optionalKey(Schema.Boolean),
    forceColorscape: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['libraryId', 'seriesId', 'forceUpdate', 'forceColorscape'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RefreshSeriesDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'email', 'password'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RegisterDto' })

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
)
  .check(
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
  .annotate({ identifier: 'RelatedSeriesDto' })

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
)
  .check(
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
  .annotate({ identifier: 'RemapRuleDto' })

export type RemapRuleDto = Schema.Schema.Type<typeof RemapRuleDtoSchema>

export const RemoveBookmarkForSeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesId'].includes(key))),
  )
  .annotate({ identifier: 'RemoveBookmarkForSeriesDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'billingInterval'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RenewKavitaPlusLicenseDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['libraryId', 'seriesId', 'volumeId', 'chapterId', 'label', 'format'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RereadChapterDto' })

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
)
  .check(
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
  .annotate({ identifier: 'RereadDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['userName', 'password', 'oldPassword'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ResetPasswordDto' })

export type ResetPasswordDto = Schema.Schema.Type<typeof ResetPasswordDtoSchema>

export const ReviewScrobbleTargetSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public' })
  .annotate({ identifier: 'ReviewScrobbleTarget' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['keyLength', 'name', 'expiresUtc'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RotateAuthKeyRequestDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['allLibraries', 'includedLibraries', 'excludedLibraries'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RunMetadataMappingsRequestDto' })

export type RunMetadataMappingsRequestDto = Schema.Schema.Type<
  typeof RunMetadataMappingsRequestDtoSchema
>

export const ScalingOptionSchema = Schema.Literals([0, 1, 2, 3])
  .annotate({
    description:
      'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
  })
  .annotate({ identifier: 'ScalingOption' })

export type ScalingOption = Schema.Schema.Type<typeof ScalingOptionSchema>

export const ScanFolderDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    folderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    abortOnNoSeriesMatch: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['apiKey', 'folderPath', 'abortOnNoSeriesMatch'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScanFolderDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['comment', 'details', 'seriesId', 'chapterId', 'libraryId', 'created'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScrobbleErrorDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ScrobbleEventDto' })

export type ScrobbleEventDto = Schema.Schema.Type<typeof ScrobbleEventDtoSchema>

export const ScrobbleEventSortFieldSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6])
  .annotate({
    description:
      'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
  })
  .annotate({ identifier: 'ScrobbleEventSortField' })

export type ScrobbleEventSortField = Schema.Schema.Type<typeof ScrobbleEventSortFieldSchema>

export const ScrobbleEventFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(ScrobbleEventSortFieldSchema),
    isDescending: Schema.optionalKey(Schema.Boolean),
    query: Schema.optionalKey(Schema.NullOr(Schema.String)),
    includeReviews: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['field', 'isDescending', 'query', 'includeReviews'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScrobbleEventFilter' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['seriesName', 'seriesId', 'libraryId', 'created', 'createdUtc'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScrobbleHoldDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ScrobbleProviderSettingsDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ScrobbleProviderDto' })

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
)
  .check(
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
  .annotate({ identifier: 'SearchResultDto' })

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
)
  .check(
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
  .annotate({ identifier: 'SearchResultGroupDto' })

export type SearchResultGroupDto = Schema.Schema.Type<typeof SearchResultGroupDtoSchema>

export const SendSeriesToEmailDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deviceId', 'seriesId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SendSeriesToEmailDeviceDto' })

export type SendSeriesToEmailDeviceDto = Schema.Schema.Type<typeof SendSeriesToEmailDeviceDtoSchema>

export const SendToEmailDeviceDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deviceId', 'chapterIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SendToEmailDeviceDto' })

export type SendToEmailDeviceDto = Schema.Schema.Type<typeof SendToEmailDeviceDtoSchema>

export const SeriesByIdsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
  )
  .annotate({ identifier: 'SeriesByIdsDto' })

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
)
  .check(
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
  .annotate({ identifier: 'VolumeDto' })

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
)
  .check(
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
  .annotate({ identifier: 'SeriesDetailDto' })

export type SeriesDetailDto = Schema.Schema.Type<typeof SeriesDetailDtoSchema>

export const SeriesDetailPlusDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    recommendations: Schema.optionalKey(RecommendationDtoSchema),
    reviews: Schema.optionalKey(Schema.NullOr(Schema.Array(UserReviewDtoSchema))),
    ratings: Schema.optionalKey(Schema.NullOr(Schema.Array(RatingDtoSchema))),
    series: Schema.optionalKey(ExternalSeriesDetailDtoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['recommendations', 'reviews', 'ratings', 'series'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesDetailPlusDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeriesDtoStatCount' })

export type SeriesDtoStatCount = Schema.Schema.Type<typeof SeriesDtoStatCountSchema>

export const SeriesFilterFieldSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26,
  27, 28, 29, 30, 31, 32, 33, 34,
])
  .annotate({
    description:
      'Members:\n- `0` — Summary\n- `1` — SeriesName\n- `2` — PublicationStatus\n- `3` — Languages\n- `4` — AgeRating\n- `5` — UserRating\n- `6` — Tags\n- `7` — CollectionTags\n- `8` — Translators\n- `9` — Characters\n- `10` — Publisher\n- `11` — Editor\n- `12` — CoverArtist\n- `13` — Letterer\n- `14` — Colorist\n- `15` — Inker\n- `16` — Penciller\n- `17` — Writers\n- `18` — Genres\n- `19` — Libraries\n- `20` — ReadProgress\n- `21` — Formats\n- `22` — ReleaseYear\n- `23` — ReadTime\n- `24` — Path\n- `25` — FilePath\n- `26` — WantToRead\n- `27` — ReadingDate\n- `28` — AverageRating\n- `29` — Imprint\n- `30` — Team\n- `31` — Location\n- `32` — ReadLast\n- `33` — FileSize\n- `34` — CollapseSeriesRelationships',
  })
  .annotate({ identifier: 'SeriesFilterField' })

export type SeriesFilterField = Schema.Schema.Type<typeof SeriesFilterFieldSchema>

export const SeriesFilterStatementDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    comparison: Schema.optionalKey(FilterComparisonSchema),
    field: Schema.optionalKey(SeriesFilterFieldSchema),
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comparison', 'field', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeriesFilterStatementDto' })

export type SeriesFilterStatementDto = Schema.Schema.Type<typeof SeriesFilterStatementDtoSchema>

export const SeriesSortFieldSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
  .annotate({
    description:
      'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
  })
  .annotate({ identifier: 'SeriesSortField' })

export type SeriesSortField = Schema.Schema.Type<typeof SeriesSortFieldSchema>

export const SeriesSortOptionDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    sortField: Schema.optionalKey(SeriesSortFieldSchema),
    isAscending: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['sortField', 'isAscending'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeriesSortOptionDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'statements',
          'combination',
          'sortOptions',
          'entityType',
          'limitTo',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SeriesFilterV2Dto' })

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
)
  .check(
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
  .annotate({ identifier: 'SeriesMetadataDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ServerInfoSlimDto' })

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
)
  .check(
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
  .annotate({ identifier: 'SmtpConfigDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ServerSettingDto' })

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
)
  .check(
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
  .annotate({ identifier: 'ServerStatisticsDto' })

export type ServerStatisticsDto = Schema.Schema.Type<typeof ServerStatisticsDtoSchema>

export const SideNavStreamTypeSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9])
  .annotate({
    description:
      'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
  })
  .annotate({ identifier: 'SideNavStreamType' })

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
)
  .check(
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
  .annotate({ identifier: 'SideNavStreamDto' })

export type SideNavStreamDto = Schema.Schema.Type<typeof SideNavStreamDtoSchema>

export const ThemeProviderSchema = Schema.Literals([1, 2])
  .annotate({ description: 'Members:\n- `1` — System\n- `2` — Custom' })
  .annotate({ identifier: 'ThemeProvider' })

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
)
  .check(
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
  .annotate({ identifier: 'SiteThemeDto' })

export type SiteThemeDto = Schema.Schema.Type<typeof SiteThemeDtoSchema>

export const SmartFilterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.NullOr(Schema.String),
    filter: Schema.NullOr(Schema.String),
    entityType: FilterEntityTypeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'filter', 'entityType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SmartFilterDto' })

export type SmartFilterDto = Schema.Schema.Type<typeof SmartFilterDtoSchema>

export const StatBucketDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    rangeStart: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rangeEnd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    percentage: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['rangeStart', 'rangeEnd', 'count', 'percentage'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'StatBucketDto' })

export type StatBucketDto = Schema.Schema.Type<typeof StatBucketDtoSchema>

export const SpreadStatsDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    buckets: Schema.optionalKey(Schema.NullOr(Schema.Array(StatBucketDtoSchema))),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['buckets', 'totalCount'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SpreadStatsDto' })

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
)
  .check(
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
  .annotate({ identifier: 'StandaloneChapterDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'StringStatCount' })

export type StringStatCount = Schema.Schema.Type<typeof StringStatCountSchema>

export const StringBreakDownDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(StringStatCountSchema))),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalOptions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    missing: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'total', 'totalOptions', 'missing'].includes(key)),
    ),
  )
  .annotate({ identifier: 'StringBreakDownDto' })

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
)
  .check(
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
  .annotate({ identifier: 'TachiyomiChapterDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TagDtoStatCount' })

export type TagDtoStatCount = Schema.Schema.Type<typeof TagDtoStatCountSchema>

export const TokenRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    token: Schema.optionalKey(Schema.NullOr(Schema.String)),
    refreshToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['token', 'refreshToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TokenRequestDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['provider', 'validUntilUtc'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TokenValidityInfoDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['userId', 'username', 'comicsTime', 'booksTime', 'mangaTime'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TopReadDto' })

export type TopReadDto = Schema.Schema.Type<typeof TopReadDtoSchema>

export const UndoKoboRemoveBookDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    syncPointId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    undoBookIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['syncPointId', 'undoBookIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UndoKoboRemoveBookDto' })

export type UndoKoboRemoveBookDto = Schema.Schema.Type<typeof UndoKoboRemoveBookDtoSchema>

export const UpdateAgeRestrictionDtoSchema = Schema.StructWithRest(
  Schema.Struct({ ageRating: AgeRatingSchema, includeUnknowns: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ageRating', 'includeUnknowns'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateAgeRestrictionDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateChapterDto' })

export type UpdateChapterDto = Schema.Schema.Type<typeof UpdateChapterDtoSchema>

export const UpdateClientDeviceNameDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deviceId', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateClientDeviceNameDto' })

export type UpdateClientDeviceNameDto = Schema.Schema.Type<typeof UpdateClientDeviceNameDtoSchema>

export const UpdateDefaultThemeDtoSchema = Schema.StructWithRest(
  Schema.Struct({ themeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['themeId'].includes(key))))
  .annotate({ identifier: 'UpdateDefaultThemeDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'platform', 'emailAddress'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateEmailDeviceDto' })

export type UpdateEmailDeviceDto = Schema.Schema.Type<typeof UpdateEmailDeviceDtoSchema>

export const UpdateEmailDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'password'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateEmailDto' })

export type UpdateEmailDto = Schema.Schema.Type<typeof UpdateEmailDtoSchema>

export const UpdateKepubifyDtoSchema = Schema.StructWithRest(
  Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))
  .annotate({ identifier: 'UpdateKepubifyDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateLibraryDto' })

export type UpdateLibraryDto = Schema.Schema.Type<typeof UpdateLibraryDtoSchema>

export const UpdateLibraryForUserDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.NullOr(Schema.String),
    selectedLibraries: Schema.NullOr(Schema.Array(LibraryDtoSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'selectedLibraries'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateLibraryForUserDto' })

export type UpdateLibraryForUserDto = Schema.Schema.Type<typeof UpdateLibraryForUserDtoSchema>

export const UpdateLicenseDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    license: Schema.NullOr(Schema.String),
    email: Schema.NullOr(Schema.String),
    discordId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['license', 'email', 'discordId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateLicenseDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateNotificationDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdatePersonDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesId', 'chapterId', 'userRating'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateRatingDto' })

export type UpdateRatingDto = Schema.Schema.Type<typeof UpdateRatingDtoSchema>

export const UpdateReadingListByChapterDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['chapterId', 'seriesId', 'readingListId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateReadingListByChapterDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['seriesId', 'readingListId', 'volumeIds', 'chapterIds'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateReadingListByMultipleDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['readingListId', 'seriesIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateReadingListByMultipleSeriesDto' })

export type UpdateReadingListByMultipleSeriesDto = Schema.Schema.Type<
  typeof UpdateReadingListByMultipleSeriesDtoSchema
>

export const UpdateReadingListBySeriesDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesId', 'readingListId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateReadingListBySeriesDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['volumeId', 'seriesId', 'readingListId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateReadingListByVolumeDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateReadingListDto' })

export type UpdateReadingListDto = Schema.Schema.Type<typeof UpdateReadingListDtoSchema>

export const UpdateReadingListPositionSchema = Schema.StructWithRest(
  Schema.Struct({
    readingListId: Schema.Number.check(Schema.isInt32()),
    readingListItemId: Schema.Number.check(Schema.isInt32()),
    fromPosition: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    toPosition: Schema.Number.check(Schema.isInt32()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['readingListId', 'readingListItemId', 'fromPosition', 'toPosition'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateReadingListPosition' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateRelatedSeriesDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cblSeriesName', 'seriesId', 'volumeId', 'chapterId', 'cblVolume', 'cblNumber'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateRemapRuleDto' })

export type UpdateRemapRuleDto = Schema.Schema.Type<typeof UpdateRemapRuleDtoSchema>

export const UpdateScrobbleProviderDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: ScrobbleProviderSchema,
    userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authenticationToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
    refreshToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['provider', 'userName', 'authenticationToken', 'refreshToken'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateScrobbleProviderDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateSeriesDto' })

export type UpdateSeriesDto = Schema.Schema.Type<typeof UpdateSeriesDtoSchema>

export const UpdateSeriesForTagDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.optionalKey(AppUserCollectionDtoSchema),
    seriesIdsToRemove: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['tag', 'seriesIdsToRemove'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateSeriesForTagDto' })

export type UpdateSeriesForTagDto = Schema.Schema.Type<typeof UpdateSeriesForTagDtoSchema>

export const UpdateSeriesMetadataDtoSchema = Schema.StructWithRest(
  Schema.Struct({ seriesMetadata: Schema.optionalKey(SeriesMetadataDtoSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesMetadata'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateSeriesMetadataDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['streamName', 'id', 'fromPosition', 'toPosition', 'positionIncludesInvisible'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateStreamPositionDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateUserDto' })

export type UpdateUserDto = Schema.Schema.Type<typeof UpdateUserDtoSchema>

export const UpdateUserReviewDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    body: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seriesId', 'chapterId', 'body'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateUserReviewDto' })

export type UpdateUserReviewDto = Schema.Schema.Type<typeof UpdateUserReviewDtoSchema>

export const UpdateUsernameRequestDtoSchema = Schema.StructWithRest(
  Schema.Struct({ username: Schema.NullOr(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))),
  )
  .annotate({ identifier: 'UpdateUsernameRequestDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateVolumeDto' })

export type UpdateVolumeDto = Schema.Schema.Type<typeof UpdateVolumeDtoSchema>

export const UpdateWantToReadDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    seriesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['seriesIds'].includes(key))),
  )
  .annotate({ identifier: 'UpdateWantToReadDto' })

export type UpdateWantToReadDto = Schema.Schema.Type<typeof UpdateWantToReadDtoSchema>

export const UploadCoverFileDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt32()),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lockCover: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'url', 'fileName', 'lockCover'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UploadCoverFileDto' })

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
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ identifier: 'UploadUrlDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UserPreferencesDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UserDto' })

export type UserDto = Schema.Schema.Type<typeof UserDtoSchema>

export const UserParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pageNumber', 'pageSize'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserParams' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['rating', 'review', 'hasBeenRated'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserRatingAndReviewDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UserReadStatistics' })

export type UserReadStatistics = Schema.Schema.Type<typeof UserReadStatisticsSchema>

export const WritingStyleSchema = Schema.Literals([0, 1])
  .annotate({ description: 'Members:\n- `0` — Horizontal\n- `1` — Vertical' })
  .annotate({ identifier: 'WritingStyle' })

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
)
  .check(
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
  .annotate({ identifier: 'UserReadingProfileDto' })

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
)
  .check(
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
  .annotate({ identifier: 'UserReviewExtendedDto' })

export type UserReviewExtendedDto = Schema.Schema.Type<typeof UserReviewExtendedDtoSchema>

export const UserTokenInfoDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tokens: Schema.optionalKey(Schema.NullOr(Schema.Array(TokenValidityInfoDtoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['userId', 'username', 'tokens'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserTokenInfoDto' })

export type UserTokenInfoDto = Schema.Schema.Type<typeof UserTokenInfoDtoSchema>

export const YearMonthGroupingDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    month: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['year', 'month'].includes(key)),
    ),
  )
  .annotate({ identifier: 'YearMonthGroupingDto' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'YearMonthGroupingDtoStatCount' })

export type YearMonthGroupingDtoStatCount = Schema.Schema.Type<
  typeof YearMonthGroupingDtoStatCountSchema
>

export const AuthKeySecurityScheme = {
  type: 'apiKey',
  description: 'Auth Key authentication. Enter your Auth key from your user settings',
  name: 'x-api-key',
  in: 'header',
}
