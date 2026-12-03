import { t } from 'elysia'

export const ALMediaTitleSchema = t.Object(
  {
    englishTitle: t.Optional(t.Union([t.String(), t.Null()])),
    romajiTitle: t.Optional(t.Union([t.String(), t.Null()])),
    nativeTitle: t.Optional(t.Union([t.String(), t.Null()])),
    preferredTitle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MessageEventPrioritySchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
  default: undefined,
})

export const SignalRMessageDtoSchema = t.Object(
  {
    body: t.Optional(t.Unknown()),
    name: t.Union([t.String(), t.Null()]),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    subTitle: t.Optional(t.Union([t.String(), t.Null()])),
    eventType: t.Optional(t.Union([t.String(), t.Null()])),
    progress: t.Optional(t.Union([t.String(), t.Null()])),
    eventTimeUtc: t.Optional(t.Date()),
    priority: t.Optional(MessageEventPrioritySchema),
    code: t.Optional(t.Union([t.String(), t.Null()])),
    correlationId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScheduledScanDtoSchema = t.Object(
  {
    jobId: t.Union([t.String(), t.Null()]),
    libraryId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    runAtUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const ScheduledFolderScanDtoSchema = t.Object(
  {
    libraryId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    fromFolderWatcher: t.Optional(t.Boolean()),
    runAtUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    folders: t.Union([t.Array(t.String()), t.Null()]),
    folderCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const UpcomingTaskDtoSchema = t.Object(
  {
    taskId: t.Union([t.String(), t.Null()]),
    cron: t.Union([t.String(), t.Null()]),
    nextRunUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const MediaErrorReasonSchema = t.UnionEnum([0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13], {
  description:
    'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
  default: undefined,
})

export const ScanIssueSummaryItemDtoSchema = t.Object(
  {
    filePath: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(MediaErrorReasonSchema),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LibraryScanEndedEventBodyDtoSchema = t.Object(
  {
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    libraryName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesAdded: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesRemoved: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesFailed: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chaptersAdded: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chaptersUpdated: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chaptersRemoved: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    problemFiles: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    newProblemFiles: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    recentProblemFiles: t.Optional(t.Union([t.Array(ScanIssueSummaryItemDtoSchema), t.Null()])),
    endsJob: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const RecentJobDtoSchema = t.Object(
  {
    correlationId: t.Union([t.String(), t.Null()]),
    startedUtc: t.Optional(t.Date()),
    endedUtc: t.Optional(t.Date()),
    steps: t.Optional(t.Union([t.Array(SignalRMessageDtoSchema), t.Null()])),
    completed: t.Optional(t.Boolean()),
    scanSummaries: t.Optional(t.Union([t.Array(LibraryScanEndedEventBodyDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ActivitySnapshotDtoSchema = t.Object(
  {
    bootId: t.Optional(t.String({ format: 'uuid' })),
    startedUtc: t.Optional(t.Date()),
    running: t.Optional(t.Union([t.Array(SignalRMessageDtoSchema), t.Null()])),
    scheduled: t.Optional(t.Union([t.Array(ScheduledScanDtoSchema), t.Null()])),
    scheduledTotal: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    scheduledFolderScans: t.Optional(t.Union([t.Array(ScheduledFolderScanDtoSchema), t.Null()])),
    upcoming: t.Optional(t.Union([t.Array(UpcomingTaskDtoSchema), t.Null()])),
    recentJobs: t.Optional(t.Union([t.Array(RecentJobDtoSchema), t.Null()])),
    recentEntries: t.Optional(t.Union([t.Array(SignalRMessageDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AgeRatingSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, -1], {
  description:
    'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
  default: undefined,
})

export const AgeRatingDtoSchema = t.Object(
  { value: t.Optional(AgeRatingSchema), title: t.Union([t.String(), t.Null()]) },
  { additionalProperties: false },
)

export const AgeRestrictionDtoSchema = t.Object(
  { ageRating: AgeRatingSchema, includeUnknowns: t.Boolean() },
  { additionalProperties: false },
)

export const AnnotationDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    xPath: t.Union([t.String(), t.Null()]),
    endingXPath: t.Optional(t.Union([t.String(), t.Null()])),
    selectedText: t.Optional(t.Union([t.String(), t.Null()])),
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    commentHtml: t.Optional(t.Union([t.String(), t.Null()])),
    commentPlainText: t.Optional(t.Union([t.String(), t.Null()])),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
    context: t.Optional(t.Union([t.String(), t.Null()])),
    highlightCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    containsSpoiler: t.Optional(t.Boolean()),
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    selectedSlotIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    likes: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    libraryName: t.Optional(t.Union([t.String(), t.Null()])),
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    volumeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    libraryId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ownerUserId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ownerUsername: t.Optional(t.Union([t.String(), t.Null()])),
    ageRating: t.Optional(AgeRatingSchema),
    createdUtc: t.Optional(t.Date()),
    lastModifiedUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const FilterComparisonSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  {
    description:
      'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
    default: undefined,
  },
)

export const AnnotationFilterFieldSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9], {
  description:
    'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
  default: undefined,
})

export const AnnotationFilterStatementDtoSchema = t.Object(
  {
    comparison: t.Optional(FilterComparisonSchema),
    field: t.Optional(AnnotationFilterFieldSchema),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FilterCombinationSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Or\n- `1` — And',
  default: undefined,
})

export const AnnotationSortFieldSchema = t.UnionEnum([1, 2, 3, 4], {
  description: 'Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color',
  default: undefined,
})

export const AnnotationSortOptionDtoSchema = t.Object(
  { sortField: t.Optional(AnnotationSortFieldSchema), isAscending: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const FilterEntityTypeSchema = t.UnionEnum([0, 1, 2, 3], {
  description:
    'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
  default: undefined,
})

export const AnnotationFilterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    statements: t.Optional(t.Union([t.Array(AnnotationFilterStatementDtoSchema), t.Null()])),
    combination: t.Optional(FilterCombinationSchema),
    sortOptions: t.Optional(AnnotationSortOptionDtoSchema),
    entityType: t.Optional(FilterEntityTypeSchema),
    limitTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const KavitaPlusApiNameSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8], {
  description:
    'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
  default: undefined,
})

export const DailyBucketDtoSchema = t.Object(
  {
    date: t.Optional(t.Date()),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const ApiUsageDtoSchema = t.Object(
  {
    apiName: t.Optional(KavitaPlusApiNameSchema),
    lifetimeCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    last30DaysCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    dailyBuckets: t.Optional(t.Union([t.Array(DailyBucketDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScrobbleProviderSchema = t.UnionEnum([0, 1, 2, 4, 5, 6], {
  description:
    'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
  default: undefined,
})

export const AppUserCollectionDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    promoted: t.Optional(t.Boolean()),
    ageRating: t.Optional(AgeRatingSchema),
    itemCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    owner: t.Optional(t.Union([t.String(), t.Null()])),
    lastSyncUtc: t.Optional(t.Date()),
    source: t.Optional(ScrobbleProviderSchema),
    sourceUrl: t.Optional(t.Union([t.String(), t.Null()])),
    totalSourceCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    missingSeriesFromSource: t.Optional(t.Union([t.String(), t.Null()])),
    hasCoverImage: t.Optional(t.Boolean()),
    coverImageLocked: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const AppUserKoboSyncPreferencesSchema = t.Object(
  {
    syncItemLimit: t.Optional(t.Integer({ format: 'int32', minimum: 25, maximum: 100 })),
    forwardToKoboStore: t.Optional(t.Boolean()),
    librarySyncEnabled: t.Optional(t.Boolean()),
    syncLibraries: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    readingListSyncEnabled: t.Optional(t.Boolean()),
    syncReadingLists: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    collectionSyncEnabled: t.Optional(t.Boolean()),
    syncCollections: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    managedCollection: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hasManagedCollection: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const AppUserOpdsPreferencesSchema = t.Object(
  { embedProgressIndicator: t.Optional(t.Boolean()), includeContinueFrom: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const AppUserSocialPreferencesSchema = t.Object(
  {
    shareReviews: t.Optional(t.Boolean()),
    shareAnnotations: t.Optional(t.Boolean()),
    viewOtherAnnotations: t.Optional(t.Boolean()),
    socialLibraries: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    socialMaxAgeRating: t.Optional(AgeRatingSchema),
    socialIncludeUnknowns: t.Optional(t.Boolean()),
    shareProfile: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const AuditLogMatchExternalIdsParamsDtoSchema = t.Object(
  {
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    mangaBakaId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    mangaBakaEditionId: t.Optional(t.Union([t.String(), t.Null()])),
    cbrId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hardcoverId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AuditStatusSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info',
  default: undefined,
})

export const AuditSubjectTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  description:
    'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
  default: undefined,
})

export const AuthKeyProviderSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — User\n- `1` — System',
  default: undefined,
})

export const AuthKeyDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    key: t.Union([t.String(), t.Null()]),
    name: t.Union([t.String(), t.Null()]),
    createdAtUtc: t.Optional(t.Date()),
    expiresAtUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    lastAccessedAtUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    provider: t.Optional(AuthKeyProviderSchema),
  },
  { additionalProperties: false },
)

export const AuthKeyExpiresAtDtoSchema = t.Object(
  { expiresAt: t.Union([t.Date(), t.Null()]) },
  { additionalProperties: false },
)

export const AuthenticationTypeSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
  default: undefined,
})

export const AuthorChapterDtoSchema = t.Object(
  {
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AuthorityValidationDtoSchema = t.Object(
  { authority: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const AuthorityValidationResultSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
  default: undefined,
})

export const BookChapterItemSchema = t.Recursive((Self) =>
  t.Object(
    {
      title: t.Optional(t.Union([t.String(), t.Null()])),
      part: t.Optional(t.Union([t.String(), t.Null()])),
      page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      children: t.Optional(t.Union([t.Array(Self), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const MangaFormatSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
  default: undefined,
})

export const PublicationStatusSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
  default: undefined,
})

export const BookInfoDtoSchema = t.Object(
  {
    bookTitle: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesFormat: t.Optional(MangaFormatSchema),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    chapterNumber: t.Optional(t.Union([t.String(), t.Null()])),
    volumeNumber: t.Optional(t.Union([t.String(), t.Null()])),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isSpecial: t.Optional(t.Boolean()),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
    seriesPublicationStatus: t.Optional(PublicationStatusSchema),
  },
  { additionalProperties: false },
)

export const BookPageLayoutModeSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)',
  default: undefined,
})

export const MetadataProviderSchema = t.UnionEnum([2, 3, 4], {
  description: 'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
  default: undefined,
})

export const SeriesDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    originalName: t.Optional(t.Union([t.String(), t.Null()])),
    localizedName: t.Optional(t.Union([t.String(), t.Null()])),
    sortName: t.Optional(t.Union([t.String(), t.Null()])),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    coverImageLocked: t.Optional(t.Boolean()),
    lastChapterAdded: t.Optional(t.Date()),
    lastChapterAddedUtc: t.Optional(t.Date()),
    userRating: t.Optional(t.Number({ format: 'float' })),
    hasUserRated: t.Optional(t.Boolean()),
    totalReads: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    latestReadDate: t.Optional(t.Date()),
    format: t.Optional(MangaFormatSchema),
    created: t.Optional(t.Date()),
    sortNameLocked: t.Optional(t.Boolean()),
    localizedNameLocked: t.Optional(t.Boolean()),
    nameLocked: t.Optional(t.Boolean()),
    wordCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    libraryName: t.Optional(t.Union([t.String(), t.Null()])),
    minHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    avgHoursToRead: t.Optional(t.Number({ format: 'float' })),
    folderPath: t.Optional(t.Union([t.String(), t.Null()])),
    lowestFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    lastFolderScanned: t.Optional(t.Date()),
    hasCoverImage: t.Optional(t.Boolean()),
    dontMatch: t.Optional(t.Boolean()),
    isBlacklisted: t.Optional(t.Boolean()),
    isStandAlone: t.Optional(t.Boolean()),
    metadataProviderOverride: t.Optional(MetadataProviderSchema),
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    hardcoverId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    metronId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mangaBakaEditionId: t.Optional(t.Union([t.String(), t.Null()])),
    cbrId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const BookmarkDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    volumeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    imageOffset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    xPath: t.Optional(t.Union([t.String(), t.Null()])),
    series: t.Optional(SeriesDtoSchema),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LibraryTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  description:
    'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
  default: undefined,
})

export const FileDimensionDtoSchema = t.Object(
  {
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    isWide: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const BookmarkInfoDtoSchema = t.Object(
  {
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesFormat: t.Optional(MangaFormatSchema),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    libraryType: t.Optional(LibraryTypeSchema),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageDimensions: t.Optional(t.Union([t.Array(FileDimensionDtoSchema), t.Null()])),
    doublePairs: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BookmarkSearchResultDtoSchema = t.Object(
  {
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    localizedSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BreakPointSchema = t.UnionEnum([0, 768, 1280, 1440], {
  description: 'Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop',
  default: undefined,
})

export const BrowseGenreDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Union([t.String(), t.Null()]),
    seriesCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PersonRoleSchema = t.UnionEnum([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], {
  description:
    'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
  default: undefined,
})

export const BrowsePersonDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Union([t.String(), t.Null()]),
    hasCoverImage: t.Optional(t.Boolean()),
    coverImageLocked: t.Optional(t.Boolean()),
    aliases: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    asin: t.Optional(t.Union([t.String(), t.Null()])),
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    hardcoverId: t.Optional(t.Union([t.String(), t.Null()])),
    webLinks: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    roles: t.Optional(t.Union([t.Array(PersonRoleSchema), t.Null()])),
    seriesCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BrowseTagDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Union([t.String(), t.Null()]),
    seriesCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const BulkActionDtoSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    force: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BulkChapterSizeRequestSchema = t.Object(
  {
    chapterIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BulkReadingListSizeRequestSchema = t.Object(
  {
    readingListIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BulkRemoveBookmarkForSeriesDtoSchema = t.Object(
  {
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BulkSeriesSizeRequestSchema = t.Object(
  {
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BulkSetSeriesProfilesSchema = t.Object(
  {
    profileIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const BulkUpdateSideNavStreamVisibilityDtoSchema = t.Object(
  {
    ids: t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      t.Null(),
    ]),
    visibility: t.Boolean(),
  },
  { additionalProperties: false },
)

export const BulkVolumeSizeRequestSchema = t.Object(
  {
    volumeIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const CancelKavitaPlusLicenseDtoSchema = t.Object(
  { email: t.Union([t.String(), t.Null()]), comment: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const CblImportReasonSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], {
  description:
    'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
  default: undefined,
})

export const CblMatchTierSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, -1], {
  description:
    'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
  default: undefined,
})

export const CblSeriesCandidateSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CblBookResultSchema = t.Object(
  {
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    series: t.Optional(t.Union([t.String(), t.Null()])),
    volume: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(t.Union([t.String(), t.Null()])),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    readingListName: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(CblImportReasonSchema),
    matchTier: t.Optional(CblMatchTierSchema),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
    matchedSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
    libraryType: t.Optional(LibraryTypeSchema),
    chapterNumber: t.Optional(t.Union([t.String(), t.Null()])),
    candidates: t.Optional(t.Union([t.Array(CblSeriesCandidateSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const CblItemDecisionSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const CblImportDecisionsSchema = t.Object(
  {
    itemResolutions: t.Optional(t.Union([t.Record(t.String(), CblItemDecisionSchema), t.Null()])),
    saveAsRemapRules: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ReadingListProviderSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url',
  default: undefined,
})

export const CblFinalizeRequestDtoSchema = t.Object(
  {
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    decisions: t.Optional(CblImportDecisionsSchema),
    provider: t.Optional(ReadingListProviderSchema),
    repoPath: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    sha: t.Optional(t.Union([t.String(), t.Null()])),
    promote: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CblImportResultSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success',
  default: undefined,
})

export const CblImportSummaryDtoSchema = t.Object(
  {
    cblName: t.Optional(t.Union([t.String(), t.Null()])),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    results: t.Optional(t.Union([t.Array(CblBookResultSchema), t.Null()])),
    success: t.Optional(CblImportResultSchema),
    successfulInserts: t.Optional(t.Union([t.Array(CblBookResultSchema), t.Null()])),
    isUpdate: t.Optional(t.Boolean()),
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const CblReValidateRequestDtoSchema = t.Object(
  { fileName: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const CblRemapRuleKindSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter',
  default: undefined,
})

export const CblRepoItemDtoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    isDirectory: t.Optional(t.Boolean()),
    sha: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    existingReadingListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    alreadySynced: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const GithubRateLimitDtoSchema = t.Object(
  {
    remaining: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    resetsAtUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    isLow: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isExhausted: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const CblRepoBrowseResultDtoSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(CblRepoItemDtoSchema), t.Null()])),
    rateLimit: t.Optional(GithubRateLimitDtoSchema),
    fromCache: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CblRepoImportRequestDtoSchema = t.Object(
  { items: t.Optional(t.Union([t.Array(CblRepoItemDtoSchema), t.Null()])) },
  { additionalProperties: false },
)

export const CblSavedFileDtoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    provider: t.Optional(ReadingListProviderSchema),
    repoPath: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    sha: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChangeEmailOnLicenseDtoSchema = t.Object(
  { oldEmail: t.Union([t.String(), t.Null()]), newEmail: t.Union([t.String(), t.Null()]) },
  { additionalProperties: false },
)

export const RatingAuthoritySchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — User\n- `1` — Critic',
  default: undefined,
})

export const UserReviewDtoSchema = t.Object(
  {
    tagline: t.Optional(t.Union([t.String(), t.Null()])),
    body: t.Optional(t.Union([t.String(), t.Null()])),
    bodyJustText: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalVotes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rating: t.Optional(t.Number({ format: 'float' })),
    rawBody: t.Optional(t.Union([t.String(), t.Null()])),
    score: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    siteUrl: t.Optional(t.Union([t.String(), t.Null()])),
    isExternal: t.Optional(t.Boolean()),
    provider: t.Optional(ScrobbleProviderSchema),
    authority: t.Optional(RatingAuthoritySchema),
  },
  { additionalProperties: false },
)

export const RatingDtoSchema = t.Object(
  {
    averageScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    provider: t.Optional(ScrobbleProviderSchema),
    authority: t.Optional(RatingAuthoritySchema),
    providerUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChapterDetailPlusDtoSchema = t.Object(
  {
    rating: t.Optional(t.Number({ format: 'float' })),
    hasBeenRated: t.Optional(t.Boolean()),
    reviews: t.Optional(t.Union([t.Array(UserReviewDtoSchema), t.Null()])),
    ratings: t.Optional(t.Union([t.Array(RatingDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MangaFileDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filePath: t.Optional(t.Union([t.String(), t.Null()])),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    format: t.Optional(MangaFormatSchema),
    created: t.Optional(t.Date()),
    extension: t.Optional(t.Union([t.String(), t.Null()])),
    koreaderHash: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PersonDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Union([t.String(), t.Null()]),
    hasCoverImage: t.Optional(t.Boolean()),
    coverImageLocked: t.Optional(t.Boolean()),
    aliases: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    asin: t.Optional(t.Union([t.String(), t.Null()])),
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    hardcoverId: t.Optional(t.Union([t.String(), t.Null()])),
    webLinks: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    roles: t.Optional(t.Union([t.Array(PersonRoleSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const GenreTagDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false },
)

export const TagDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false },
)

export const ChapterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    range: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    minNumber: t.Optional(t.Number({ format: 'float' })),
    maxNumber: t.Optional(t.Number({ format: 'float' })),
    sortOrder: t.Optional(t.Number({ format: 'float' })),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isSpecial: t.Optional(t.Boolean()),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    files: t.Optional(t.Union([t.Array(MangaFileDtoSchema), t.Null()])),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalReads: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lastReadingProgressUtc: t.Optional(t.Date()),
    lastReadingProgress: t.Optional(t.Date()),
    coverImageLocked: t.Optional(t.Boolean()),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    createdUtc: t.Optional(t.Date()),
    lastModifiedUtc: t.Optional(t.Date()),
    created: t.Optional(t.Date()),
    releaseDate: t.Optional(t.Date()),
    titleName: t.Optional(t.Union([t.String(), t.Null()])),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    ageRating: t.Optional(AgeRatingSchema),
    wordCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    volumeTitle: t.Optional(t.Union([t.String(), t.Null()])),
    minHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    avgHoursToRead: t.Optional(t.Number({ format: 'float' })),
    webLinks: t.Optional(t.Union([t.String(), t.Null()])),
    isbn: t.Optional(t.Union([t.String(), t.Null()])),
    writers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    coverArtists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    publishers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    characters: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    pencillers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    inkers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    imprints: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    colorists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    letterers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    editors: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    translators: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    teams: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    locations: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    genres: t.Optional(t.Union([t.Array(GenreTagDtoSchema), t.Null()])),
    tags: t.Optional(t.Union([t.Array(TagDtoSchema), t.Null()])),
    publicationStatus: t.Optional(PublicationStatusSchema),
    language: t.Optional(t.Union([t.String(), t.Null()])),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    languageLocked: t.Optional(t.Boolean()),
    summaryLocked: t.Optional(t.Boolean()),
    ageRatingLocked: t.Optional(t.Boolean()),
    publicationStatusLocked: t.Optional(t.Boolean()),
    genresLocked: t.Optional(t.Boolean()),
    tagsLocked: t.Optional(t.Boolean()),
    writerLocked: t.Optional(t.Boolean()),
    characterLocked: t.Optional(t.Boolean()),
    coloristLocked: t.Optional(t.Boolean()),
    editorLocked: t.Optional(t.Boolean()),
    inkerLocked: t.Optional(t.Boolean()),
    imprintLocked: t.Optional(t.Boolean()),
    lettererLocked: t.Optional(t.Boolean()),
    pencillerLocked: t.Optional(t.Boolean()),
    publisherLocked: t.Optional(t.Boolean()),
    translatorLocked: t.Optional(t.Boolean()),
    teamLocked: t.Optional(t.Boolean()),
    locationLocked: t.Optional(t.Boolean()),
    coverArtistLocked: t.Optional(t.Boolean()),
    releaseDateLocked: t.Optional(t.Boolean()),
    titleNameLocked: t.Optional(t.Boolean()),
    sortOrderLocked: t.Optional(t.Boolean()),
    hasCoverImage: t.Optional(t.Boolean()),
    format: t.Optional(MangaFormatSchema),
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    hardcoverId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    metronId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cbrId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ChapterInfoDtoSchema = t.Object(
  {
    chapterNumber: t.Optional(t.Union([t.String(), t.Null()])),
    volumeNumber: t.Optional(t.Union([t.String(), t.Null()])),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesFormat: t.Optional(MangaFormatSchema),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    libraryType: t.Optional(LibraryTypeSchema),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    isSpecial: t.Optional(t.Boolean()),
    subtitle: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    seriesTotalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesTotalPagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesPublicationStatus: t.Optional(PublicationStatusSchema),
    pageDimensions: t.Optional(t.Union([t.Array(FileDimensionDtoSchema), t.Null()])),
    doublePairs: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ChapterRestoreInfoDtoSchema = t.Object(
  {
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesTitle: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    removedAtUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const CharacterRoleSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background',
  default: undefined,
})

export const CheckForFilesInFolderRootsDtoSchema = t.Object(
  { roots: t.Optional(t.Union([t.Array(t.String()), t.Null()])) },
  { additionalProperties: false },
)

export const ClientDeviceTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
  description:
    'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
  default: undefined,
})

export const ClientDevicePlatformSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  description:
    'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
  default: undefined,
})

export const ClientInfoDtoSchema = t.Object(
  {
    userAgent: t.Optional(t.Union([t.String(), t.Null()])),
    ipAddress: t.Optional(t.Union([t.String(), t.Null()])),
    authType: t.Optional(AuthenticationTypeSchema),
    clientType: t.Optional(ClientDeviceTypeSchema),
    appVersion: t.Optional(t.Union([t.String(), t.Null()])),
    browser: t.Optional(t.Union([t.String(), t.Null()])),
    browserVersion: t.Optional(t.Union([t.String(), t.Null()])),
    platform: t.Optional(ClientDevicePlatformSchema),
    deviceType: t.Optional(t.Union([t.String(), t.Null()])),
    screenWidth: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    screenHeight: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    orientation: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ClientDeviceDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    friendlyName: t.Optional(t.Union([t.String(), t.Null()])),
    uiFingerprint: t.Optional(t.Union([t.String(), t.Null()])),
    currentClientInfo: t.Optional(ClientInfoDtoSchema),
    firstSeenUtc: t.Optional(t.Date()),
    lastSeenUtc: t.Optional(t.Date()),
    ownerUsername: t.Optional(t.Union([t.String(), t.Null()])),
    ownerUserId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ClientDeviceTypeStatCountSchema = t.Object(
  {
    value: t.Optional(ClientDeviceTypeSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const CollectionTagBulkAddDtoSchema = t.Object(
  {
    collectionTagId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    collectionTagTitle: t.Optional(t.Union([t.String(), t.Null()])),
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ColorScapeDtoSchema = t.Object(
  {
    primary: t.Optional(t.Union([t.String(), t.Null()])),
    secondary: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ConfirmEmailDtoSchema = t.Object(
  {
    email: t.String({ minLength: 1 }),
    token: t.String({ minLength: 1 }),
    password: t.String({ minLength: 6, maxLength: 256 }),
    username: t.String({ minLength: 1 }),
  },
  { additionalProperties: false },
)

export const ConfirmEmailUpdateDtoSchema = t.Object(
  { email: t.String({ minLength: 1 }), token: t.String({ minLength: 1 }) },
  { additionalProperties: false },
)

export const ConfirmMigrationEmailDtoSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    token: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ConfirmPasswordResetDtoSchema = t.Object(
  {
    email: t.String({ minLength: 1 }),
    token: t.String({ minLength: 1 }),
    password: t.String({ minLength: 6, maxLength: 256 }),
  },
  { additionalProperties: false },
)

export const ConflictResolutionSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace',
  default: undefined,
})

export const CopySettingsFromLibraryDtoSchema = t.Object(
  {
    sourceLibraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    targetLibraryIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    includeType: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CoverImageSizeSchema = t.UnionEnum([1, 2, 3, 4], {
  description: 'Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge',
  default: undefined,
})

export const EmailDevicePlatformSchema = t.UnionEnum([0, 1, 2, 3], {
  description: 'Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo',
  default: undefined,
})

export const CreateEmailDeviceDtoSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    platform: EmailDevicePlatformSchema,
    emailAddress: t.String({ minLength: 1 }),
  },
  { additionalProperties: false },
)

export const CreatePersonalToCDtoSchema = t.Object(
  {
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    volumeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    libraryId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pageNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    title: t.Union([t.String(), t.Null()]),
    bookScrollId: t.Optional(t.Union([t.String(), t.Null()])),
    selectedText: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CreateReadingListDtoSchema = t.Object(
  { title: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const CreateRemapRuleDtoSchema = t.Object(
  {
    cblSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cblVolume: t.Optional(t.Union([t.String(), t.Null()])),
    cblNumber: t.Optional(t.Union([t.String(), t.Null()])),
    volumeId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    chapterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DashboardStreamTypeSchema = t.UnionEnum([1, 2, 3, 4], {
  description:
    'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
  default: undefined,
})

export const DashboardStreamDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Union([t.String(), t.Null()]),
    isProvided: t.Optional(t.Boolean()),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    smartFilterEncoded: t.Optional(t.Union([t.String(), t.Null()])),
    smartFilterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    streamType: t.Optional(DashboardStreamTypeSchema),
    visible: t.Optional(t.Boolean()),
    entityType: t.Optional(FilterEntityTypeSchema),
  },
  { additionalProperties: false },
)

export const DateTimeStatCountWithFormatSchema = t.Object(
  {
    value: t.Optional(t.Date()),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    format: t.Optional(MangaFormatSchema),
  },
  { additionalProperties: false },
)

export const DayOfWeekSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
  description:
    'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
  default: undefined,
})

export const DayOfWeekStatCountSchema = t.Object(
  {
    value: t.Optional(DayOfWeekSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const DecodeFilterDtoSchema = t.Object(
  { encodedFilter: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const DeleteChaptersDtoSchema = t.Object(
  {
    chapterIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DeleteCollectionsDtoSchema = t.Object(
  {
    collectionIds: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DeleteReadingListsDtoSchema = t.Object(
  {
    readingListIds: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DeleteSeriesDtoSchema = t.Object(
  {
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DeviceClientBreakdownDtoSchema = t.Object(
  {
    records: t.Optional(t.Union([t.Array(ClientDeviceTypeStatCountSchema), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DirectoryDtoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    fullPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadBookmarkDtoSchema = t.Object(
  { bookmarks: t.Array(BookmarkDtoSchema) },
  { additionalProperties: false },
)

export const DownloadableSiteThemeDtoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    cssUrl: t.Optional(t.Union([t.String(), t.Null()])),
    cssFile: t.Optional(t.Union([t.String(), t.Null()])),
    previewUrls: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    alreadyDownloaded: t.Optional(t.Boolean()),
    sha: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    author: t.Optional(t.Union([t.String(), t.Null()])),
    lastCompatibleVersion: t.Optional(t.Union([t.String(), t.Null()])),
    isCompatible: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EditionEntryTypeSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other',
  default: undefined,
})

export const EmailDeviceDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    emailAddress: t.Optional(t.Union([t.String(), t.Null()])),
    platform: t.Optional(EmailDevicePlatformSchema),
  },
  { additionalProperties: false },
)

export const EmailHistoryDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sent: t.Optional(t.Boolean()),
    sendDate: t.Optional(t.Date()),
    emailTemplate: t.Optional(t.Union([t.String(), t.Null()])),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    toUserName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EmailTestResultDtoSchema = t.Object(
  {
    successful: t.Optional(t.Boolean()),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    emailAddress: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EncodeFormatSchema = t.UnionEnum([0, 1, 2, 3], {
  description: 'Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG',
  default: undefined,
})

export const FontProviderSchema = t.UnionEnum([1, 2], {
  description: 'Members:\n- `1` — System\n- `2` — User',
  default: undefined,
})

export const EpubFontDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    family: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    provider: t.Optional(FontProviderSchema),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    style: t.Optional(t.Union([t.String(), t.Null()])),
    weight: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ExternalChapterDtoSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    issueNumber: t.Optional(t.Union([t.String(), t.Null()])),
    criticRating: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    userRating: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    writers: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    artists: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
    publisher: t.Optional(t.Union([t.String(), t.Null()])),
    coverImageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    issueUrl: t.Optional(t.Union([t.String(), t.Null()])),
    hardcoverId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mangaBakaWorkId: t.Optional(t.Union([t.String(), t.Null()])),
    criticReviews: t.Optional(t.Union([t.Array(UserReviewDtoSchema), t.Null()])),
    userReviews: t.Optional(t.Union([t.Array(UserReviewDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ExternalCoverImageTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8], {
  description:
    'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
  default: undefined,
})

export const ExternalCoverResponseDtoSchema = t.Object(
  {
    url: t.Union([t.String(), t.Null()]),
    type: t.Optional(ExternalCoverImageTypeSchema),
    number: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    language: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ExternalEditionDtoSchema = t.Object(
  {
    id: t.Union([t.String(), t.Null()]),
    title: t.Union([t.String(), t.Null()]),
    format: t.Union([t.String(), t.Null()]),
    language: t.Optional(t.Union([t.String(), t.Null()])),
    publisher: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(EditionEntryTypeSchema),
    mainCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PlusMediaFormatSchema = t.UnionEnum([1, 2, 3, 4, 5], {
  description:
    'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
  default: undefined,
})

export const ExternalMetadataIdsDtoSchema = t.Object(
  {
    malId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    aniListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mangabakaId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mangaBakaEditionId: t.Optional(t.Union([t.String(), t.Null()])),
    hardcoverId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    isStandAlone: t.Optional(t.Boolean()),
    cbrId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    localizedSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
    plusMediaFormat: t.Optional(PlusMediaFormatSchema),
  },
  { additionalProperties: false },
)

export const LocalizedTitleDtoSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    isPrimary: t.Optional(t.Boolean()),
    isOfficial: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const SeriesStaffDtoSchema = t.Object(
  {
    name: t.Union([t.String(), t.Null()]),
    firstName: t.Optional(t.Union([t.String(), t.Null()])),
    lastName: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Union([t.String(), t.Null()]),
    role: t.Union([t.String(), t.Null()]),
    imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    gender: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagWeightSchema = t.UnionEnum([1, 2, 3, 4, 5], {
  description:
    'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
  default: undefined,
})

export const MetadataTagDtoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    rank: t.ReadonlyOptional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
        t.Null(),
      ]),
    ),
    isGeneralSpoiler: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isMediaSpoiler: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isAdult: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    tagWeight: t.Optional(TagWeightSchema),
  },
  { additionalProperties: false },
)

export const RelationKindSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16], {
  description:
    'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
  default: undefined,
})

export const SeriesCharacterSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Union([t.String(), t.Null()]),
    url: t.Union([t.String(), t.Null()]),
    imageUrl: t.Optional(t.Union([t.String(), t.Null()])),
    role: t.Optional(CharacterRoleSchema),
  },
  { additionalProperties: false },
)

export const ExternalSeriesDetailDtoSchema = t.Recursive((Self) =>
  t.Object(
    {
      name: t.Optional(t.Union([t.String(), t.Null()])),
      titles: t.Optional(ALMediaTitleSchema),
      localizedTitles: t.Optional(
        t.Union([t.Record(t.String(), t.Array(LocalizedTitleDtoSchema)), t.Null()]),
      ),
      aniListId: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      malId: t.Optional(
        t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
      ),
      cbrId: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      hardcoverId: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      isStandAlone: t.Optional(t.Boolean()),
      mangabakaId: t.Optional(
        t.Union([
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          t.Null(),
        ]),
      ),
      synonyms: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      plusMediaFormat: t.Optional(PlusMediaFormatSchema),
      siteUrl: t.Optional(t.Union([t.String(), t.Null()])),
      coverUrl: t.Optional(t.Union([t.String(), t.Null()])),
      genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      staff: t.Optional(t.Union([t.Array(SeriesStaffDtoSchema), t.Null()])),
      tags: t.Optional(t.Union([t.Array(MetadataTagDtoSchema), t.Null()])),
      summary: t.Optional(t.Union([t.String(), t.Null()])),
      ageRating: t.Optional(AgeRatingSchema),
      ageRatingRaw: t.Optional(t.Union([t.String(), t.Null()])),
      provider: t.Optional(ScrobbleProviderSchema),
      startDate: t.Optional(t.Union([t.Date(), t.Null()])),
      endDate: t.Optional(t.Union([t.Date(), t.Null()])),
      averageScore: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      chapters: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      volumes: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      relations: t.Optional(
        t.Union([
          t.Array(
            t.Object(
              {
                aniListId: t.Optional(
                  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                ),
                malId: t.Optional(
                  t.Union([
                    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                    t.Null(),
                  ]),
                ),
                mangabakaId: t.Optional(
                  t.Union([
                    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                    t.Null(),
                  ]),
                ),
                seriesName: t.Optional(ALMediaTitleSchema),
                relation: t.Optional(RelationKindSchema),
                provider: t.Optional(ScrobbleProviderSchema),
                format: t.Optional(PlusMediaFormatSchema),
                series: t.Optional(Self),
                metadataProvider: t.Optional(MetadataProviderSchema),
              },
              { additionalProperties: false },
            ),
          ),
          t.Null(),
        ]),
      ),
      characters: t.Optional(t.Union([t.Array(SeriesCharacterSchema), t.Null()])),
      ratings: t.Optional(t.Union([t.Array(RatingDtoSchema), t.Null()])),
      publisher: t.Optional(t.Union([t.String(), t.Null()])),
      chapterDtos: t.Optional(t.Union([t.Array(ExternalChapterDtoSchema), t.Null()])),
      editions: t.Optional(t.Union([t.Array(ExternalEditionDtoSchema), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const SeriesRelationshipSchema = t.Object(
  {
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mangabakaId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seriesName: t.Optional(ALMediaTitleSchema),
    relation: t.Optional(RelationKindSchema),
    provider: t.Optional(ScrobbleProviderSchema),
    format: t.Optional(PlusMediaFormatSchema),
    series: t.Optional(ExternalSeriesDetailDtoSchema),
    metadataProvider: t.Optional(MetadataProviderSchema),
  },
  { additionalProperties: false },
)

export const RecommendationSourceSchema = t.UnionEnum([1, 2, 3], {
  description: 'Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized',
  default: undefined,
})

export const ExternalSeriesDtoSchema = t.Object(
  {
    name: t.Union([t.String(), t.Null()]),
    coverUrl: t.Union([t.String(), t.Null()]),
    url: t.Union([t.String(), t.Null()]),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    aniListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mangaBakaId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    malId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    hardcoverId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    provider: t.Optional(ScrobbleProviderSchema),
    metadataProvider: t.Optional(MetadataProviderSchema),
    recommendationSource: t.Optional(RecommendationSourceSchema),
    ageRating: t.Optional(AgeRatingSchema),
  },
  { additionalProperties: false },
)

export const ExternalSeriesMatchDtoSchema = t.Object(
  {
    series: t.Optional(ExternalSeriesDetailDtoSchema),
    matchRating: t.Optional(t.Number({ format: 'float' })),
  },
  { additionalProperties: false },
)

export const ExternalSourceDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    name: t.Union([t.String(), t.Null()]),
    host: t.Union([t.String(), t.Null()]),
    apiKey: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false },
)

export const MetadataFieldTypeSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Genre\n- `1` — Tag',
  default: undefined,
})

export const MetadataFieldMappingDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sourceType: t.Optional(MetadataFieldTypeSchema),
    destinationType: t.Optional(MetadataFieldTypeSchema),
    sourceValue: t.Optional(t.Union([t.String(), t.Null()])),
    destinationValue: t.Optional(t.Union([t.String(), t.Null()])),
    excludeFromSource: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const FieldMappingsDtoSchema = t.Object(
  {
    blacklist: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    whitelist: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ageRatingMappings: t.Optional(t.Union([t.Record(t.String(), AgeRatingSchema), t.Null()])),
    fieldMappings: t.Optional(t.Union([t.Array(MetadataFieldMappingDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SeriesNameLanguageDtoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    localizedName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MetadataSettingFieldSchema = t.UnionEnum(
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 20, 21, 22, 23, 24, 25, 40],
  {
    description:
      'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
    default: undefined,
  },
)

export const MetadataSettingsDtoSchema = t.Object(
  {
    blacklist: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    whitelist: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ageRatingMappings: t.Optional(t.Union([t.Record(t.String(), AgeRatingSchema), t.Null()])),
    fieldMappings: t.Optional(t.Union([t.Array(MetadataFieldMappingDtoSchema), t.Null()])),
    enabled: t.Optional(t.Boolean()),
    enableExtendedMetadataProcessing: t.Optional(t.Boolean()),
    enableSummary: t.Optional(t.Boolean()),
    enablePublicationStatus: t.Optional(t.Boolean()),
    enableAgeRating: t.Optional(t.Boolean()),
    enableRelationships: t.Optional(t.Boolean()),
    enablePeople: t.Optional(t.Boolean()),
    enableStartDate: t.Optional(t.Boolean()),
    enableLocalizedName: t.Optional(t.Boolean()),
    enableName: t.Optional(t.Boolean()),
    enableCoverImage: t.Optional(t.Boolean()),
    enableChapterSummary: t.Optional(t.Boolean()),
    enableChapterReleaseDate: t.Optional(t.Boolean()),
    enableChapterTitle: t.Optional(t.Boolean()),
    enableChapterPublisher: t.Optional(t.Boolean()),
    enableChapterCoverImage: t.Optional(t.Boolean()),
    enableVolumeCoverImage: t.Optional(t.Boolean()),
    enableGenres: t.Optional(t.Boolean()),
    enableTags: t.Optional(t.Boolean()),
    firstLastPeopleNaming: t.Optional(t.Boolean()),
    externalAgeRatingMappings: t.Optional(
      t.Union([t.Record(t.String(), AgeRatingSchema), t.Null()]),
    ),
    globalLanguageTitleSettings: t.Optional(SeriesNameLanguageDtoSchema),
    libraryLanguageTitleOverrides: t.Optional(
      t.Union([t.Record(t.String(), SeriesNameLanguageDtoSchema), t.Null()]),
    ),
    overrides: t.Optional(t.Union([t.Array(MetadataSettingFieldSchema), t.Null()])),
    personRoles: t.Optional(t.Union([t.Array(PersonRoleSchema), t.Null()])),
    filterAboveWeight: t.Optional(TagWeightSchema),
  },
  { additionalProperties: false },
)

export const FieldMappingsImportResultDtoSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    resultingMetadataSettings: t.Optional(MetadataSettingsDtoSchema),
    ageRatingConflicts: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const FileExtensionDtoSchema = t.Object(
  {
    extension: t.Optional(t.Union([t.String(), t.Null()])),
    format: t.Optional(MangaFormatSchema),
    totalSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalFiles: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const FileExtensionBreakdownDtoSchema = t.Object(
  {
    totalFileSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fileBreakdown: t.Optional(t.Union([t.Array(FileExtensionDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const FileTypeGroupSchema = t.UnionEnum([1, 2, 3, 4], {
  description: 'Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images',
  default: undefined,
})

export const FolderWatchFallbackReasonSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Errors\n- `1` — MissedChange',
  default: undefined,
})

export const FolderWatchMethodSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
  default: undefined,
})

export const FolderWatchModeSchema = t.UnionEnum([0, 1, 2, 3], {
  description:
    'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
  default: undefined,
})

export const FolderWatchStatusDtoSchema = t.Object(
  {
    mode: t.Optional(FolderWatchModeSchema),
    method: t.Optional(FolderWatchMethodSchema),
    reason: t.Optional(FolderWatchFallbackReasonSchema),
    folder: t.Optional(t.Union([t.String(), t.Null()])),
    successes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    successesNeeded: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    needsLibraryScan: t.Optional(t.Boolean()),
    enableFolderWatching: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const FontDeleteResultDtoSchema = t.Object(
  { deleted: t.Optional(t.Boolean()), inUse: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const GenreTagDtoStatCountSchema = t.Object(
  {
    value: t.Optional(GenreTagDtoSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const GroupedSeriesDtoSchema = t.Object(
  {
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    localizedSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    libraryType: t.Optional(LibraryTypeSchema),
    created: t.Optional(t.Date()),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    format: t.Optional(MangaFormatSchema),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const RgbaColorSchema = t.Object(
  {
    r: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    g: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    b: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    a: t.Optional(t.Number({ format: 'float' })),
  },
  { additionalProperties: false },
)

export const HighlightSlotSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    slotNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    color: t.Optional(RgbaColorSchema),
  },
  { additionalProperties: false },
)

export const HourEstimateRangeDtoSchema = t.Object(
  {
    minHours: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxHours: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    avgHours: t.Optional(t.Number({ format: 'float' })),
    wordCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pageCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const IFilterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    combination: t.Optional(FilterCombinationSchema),
    limitTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    entityType: t.Optional(FilterEntityTypeSchema),
  },
  { additionalProperties: false },
)

export const IdentityProviderSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)',
  default: undefined,
})

export const ImportModeSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Replace\n- `1` — Merge',
  default: undefined,
})

export const ImportSettingsDtoSchema = t.Object(
  {
    importMode: t.Optional(ImportModeSchema),
    resolution: t.Optional(ConflictResolutionSchema),
    whitelist: t.Optional(t.Boolean()),
    blacklist: t.Optional(t.Boolean()),
    ageRatings: t.Optional(t.Boolean()),
    fieldMappings: t.Optional(t.Boolean()),
    ageRatingConflictResolutions: t.Optional(
      t.Union([t.Record(t.String(), ConflictResolutionSchema), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const ImportFieldMappingsDtoSchema = t.Object(
  { settings: t.Optional(ImportSettingsDtoSchema), data: t.Optional(FieldMappingsDtoSchema) },
  { additionalProperties: false },
)

export const Int32StatCountSchema = t.Object(
  {
    value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const InviteUserDtoSchema = t.Object(
  {
    email: t.String({ minLength: 1 }),
    roles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    libraries: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    ageRestriction: t.Optional(AgeRestrictionDtoSchema),
  },
  { additionalProperties: false },
)

export const InviteUserResponseSchema = t.Object(
  {
    emailLink: t.Optional(t.Union([t.String(), t.Null()])),
    emailSent: t.Optional(t.Boolean()),
    invalidEmail: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const JobDtoSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    createdAtUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    lastExecutionUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    cron: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const JumpKeyDtoSchema = t.Object(
  {
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    key: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const KavitaLocaleSchema = t.Object(
  {
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    renderName: t.Optional(t.Union([t.String(), t.Null()])),
    translationCompletion: t.Optional(t.Number({ format: 'float' })),
    isRtL: t.Optional(t.Boolean()),
    hash: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const KavitaPlusAuditCategorySchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
  default: undefined,
})

export const KavitaPlusEventTypeSchema = t.UnionEnum(
  [
    0, 1, 2, 3, 4, 5, 10, 11, 13, 20, 21, 22, 30, 31, 40, 41, 50, 51, 52, 53, 54, 55, 56, 57, 60,
    61, 62, 80, 81,
  ],
  {
    description:
      'Members:\n- `0` — SeriesMatched\n- `1` — SeriesMatchFailed\n- `2` — SeriesBlacklisted\n- `3` — SeriesMatchFixed\n- `4` — SeriesDontMatchSet\n- `5` — SeriesMetadataProviderOverrideSet\n- `10` — MetadataFetched\n- `11` — MetadataUpdated\n- `13` — CoverUpdated\n- `20` — ChapterMetadataUpdated\n- `21` — ChapterCoverUpdated\n- `22` — VolumeCoverUpdated\n- `30` — PersonCoverUpdated\n- `31` — PersonAliasAdded\n- `40` — CollectionSynced\n- `41` — CollectionItemAdded\n- `50` — ScrobbleEventCreated\n- `51` — ScrobbleEventUpdated\n- `52` — ScrobbleEventSent\n- `53` — ScrobbleEventFailed\n- `54` — ScrobbleRateLimitHit\n- `55` — ScrobbleEventSkipped\n- `56` — ScrobbleHoldRemoved\n- `57` — ScrobbleHoldAdded\n- `60` — SyncStarted\n- `61` — SyncCompleted\n- `62` — SyncFailed\n- `80` — SystemTokenRefresh\n- `81` — SystemProviderInfoSync',
    default: undefined,
  },
)

export const MetadataFieldChangeKindSchema = t.UnionEnum(
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  {
    description:
      'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
    default: undefined,
  },
)

export const MetadataFieldChangeDtoSchema = t.Object(
  {
    field: t.Optional(MetadataFieldChangeKindSchema),
    from: t.Optional(t.Unknown()),
    to: t.Optional(t.Unknown()),
    note: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScrobbleEventTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  description:
    'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
  default: undefined,
})

export const ScrobbleReadStatusSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  description:
    'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
  default: undefined,
})

export const KavitaPlusScrobbleDetailsDtoSchema = t.Object(
  {
    scrobbleEventType: t.Optional(ScrobbleEventTypeSchema),
    chapterNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    volumeNumber: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    percentRead: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    rating: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    reviewBody: t.Optional(t.Union([t.String(), t.Null()])),
    readStatus: t.Optional(ScrobbleReadStatusSchema),
    provider: t.Optional(ScrobbleProviderSchema),
    libraryType: t.Optional(LibraryTypeSchema),
  },
  { additionalProperties: false },
)

export const KavitaPlusAuditMatchDetailsDtoSchema = t.Object(
  {
    matchedName: t.Optional(t.Union([t.String(), t.Null()])),
    before: t.Optional(AuditLogMatchExternalIdsParamsDtoSchema),
    after: t.Optional(AuditLogMatchExternalIdsParamsDtoSchema),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    dontMatch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    previousProvider: t.Optional(MetadataProviderSchema),
    newProvider: t.Optional(MetadataProviderSchema),
    isProviderOverride: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const KavitaPlusAuditSyncDetailsDtoSchema = t.Object(
  {
    collectionName: t.Optional(t.Union([t.String(), t.Null()])),
    stackId: t.Optional(t.Union([t.String(), t.Null()])),
    itemCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    missingCount: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    collectionUrl: t.Optional(t.Union([t.String(), t.Null()])),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    userName: t.Optional(t.Union([t.String(), t.Null()])),
    hasMal: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hasAniList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    seriesMatched: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const MetadataFetchTriggerSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
  default: undefined,
})

export const KavitaPlusAuditMetadataExtrasDtoSchema = t.Object(
  {
    coverUrl: t.Optional(t.Union([t.String(), t.Null()])),
    issueNumber: t.Optional(t.Union([t.String(), t.Null()])),
    volumeNumber: t.Optional(t.Union([t.String(), t.Null()])),
    personName: t.Optional(t.Union([t.String(), t.Null()])),
    aliasAdded: t.Optional(t.Union([t.String(), t.Null()])),
    fetchTrigger: t.Optional(MetadataFetchTriggerSchema),
  },
  { additionalProperties: false },
)

export const KavitaPlusUserInfoSchema = t.Object(
  { username: t.Union([t.String(), t.Null()]) },
  { additionalProperties: false },
)

export const KavitaPlusAuditSystemDetailsDtoSchema = t.Object(
  {
    provider: t.Optional(ScrobbleProviderSchema),
    validUntilUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    userInfo: t.Optional(KavitaPlusUserInfoSchema),
  },
  { additionalProperties: false },
)

export const KavitaPlusAuditEntryDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    createdUtc: t.Optional(t.Date()),
    category: t.Optional(KavitaPlusAuditCategorySchema),
    eventType: t.Optional(KavitaPlusEventTypeSchema),
    status: t.Optional(AuditStatusSchema),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    libraryId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    subjectType: t.Optional(AuditSubjectTypeSchema),
    subjectId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    userId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    diff: t.Optional(t.Union([t.Array(MetadataFieldChangeDtoSchema), t.Null()])),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    scrobbleErrorId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    scrobbleDetails: t.Optional(KavitaPlusScrobbleDetailsDtoSchema),
    matchDetails: t.Optional(KavitaPlusAuditMatchDetailsDtoSchema),
    syncDetails: t.Optional(KavitaPlusAuditSyncDetailsDtoSchema),
    metadataExtras: t.Optional(KavitaPlusAuditMetadataExtrasDtoSchema),
    systemDetails: t.Optional(KavitaPlusAuditSystemDetailsDtoSchema),
    canRetry: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const KavitaPlusAuditFilterDtoSchema = t.Object(
  {
    category: t.Optional(KavitaPlusAuditCategorySchema),
    status: t.Optional(AuditStatusSchema),
    subjectType: t.Optional(AuditSubjectTypeSchema),
    provider: t.Optional(ScrobbleProviderSchema),
    userId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    fromUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    toUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    search: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const KavitaPlusAuditSeriesInfoDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    isMatched: t.Optional(t.Boolean()),
    aniListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    malId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    hardcoverId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    metronId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    cbrId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    isStandAlone: t.Optional(t.Boolean()),
    metadataProvider: t.Optional(MetadataProviderSchema),
    nextRefreshUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    lastRefreshedUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    recentEvents: t.Optional(t.Union([t.Array(KavitaPlusAuditEntryDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const KavitaPlusAuditStatsDtoSchema = t.Object(
  {
    events24H: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    failures24H: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    unresolvedMatchFailures: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    matchedSeriesCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalEligibleSeriesCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    staleMatchesCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    blacklistedSeriesCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    scrobbleQueueCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const KavitaPlusBillingIntervalSchema = t.UnionEnum([0, 1, 2, 3], {
  description: 'Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year',
  default: undefined,
})

export const KavitaPlusLicenseUsageDtoSchema = t.Object(
  {
    generatedAtUtc: t.Optional(t.Date()),
    stats: t.Optional(t.Union([t.Array(ApiUsageDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const KavitaPlusMyAuditStatsDtoSchema = t.Object(
  {
    events24H: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    failures24H: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    scrobbleQueueCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const KavitaPlusProductInfoDtoSchema = t.Object(
  {
    productName: t.Optional(t.Union([t.String(), t.Null()])),
    priceAmount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    priceCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    billingInterval: t.Optional(KavitaPlusBillingIntervalSchema),
  },
  { additionalProperties: false },
)

export const KavitaPlusProviderHealthIncidentTypeSchema = t.UnionEnum([1, 2], {
  description: 'Members:\n- `1` — Degraded\n- `2` — Down',
  default: undefined,
})

export const KavitaPlusProviderHealthStatusSchema = t.UnionEnum([0, 1, 2, 3], {
  description: 'Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down',
  default: undefined,
})

export const KavitaPlusProviderIncidentDtoSchema = t.Object(
  {
    startedAtUtc: t.Optional(t.Date()),
    endedAtUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    type: t.Optional(KavitaPlusProviderHealthIncidentTypeSchema),
  },
  { additionalProperties: false },
)

export const KavitaPlusProviderHealthSnapshotDtoSchema = t.Object(
  {
    provider: t.Optional(ScrobbleProviderSchema),
    avgLatencyMs: t.Optional(t.Number({ format: 'double' })),
    status: t.Optional(KavitaPlusProviderHealthStatusSchema),
    lastIncident: t.Optional(KavitaPlusProviderIncidentDtoSchema),
  },
  { additionalProperties: false },
)

export const KavitaPlusRegistrationErrorCodeSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
  default: undefined,
})

export const KavitaPlusRegisterResultDtoSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    isSubscriptionActive: t.Optional(t.Boolean()),
    errorCode: t.Optional(KavitaPlusRegistrationErrorCodeSchema),
  },
  { additionalProperties: false },
)

export const KavitaPlusSubscriptionStateSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
  default: undefined,
})

export const KepubifyCheckStatusSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported',
  default: undefined,
})

export const KepubifyOffReasonSchema = t.UnionEnum([0, 1, 2, 3], {
  description:
    'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
  default: undefined,
})

export const KepubifySourceSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Shipped\n- `1` — Custom',
  default: undefined,
})

export const KepubifyStatusDtoSchema = t.Object(
  {
    status: t.Optional(KepubifyCheckStatusSchema),
    source: t.Optional(KepubifySourceSchema),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    reason: t.Optional(KepubifyOffReasonSchema),
  },
  { additionalProperties: false },
)

export const KeyBindSchema = t.Object(
  {
    key: t.Union([t.String(), t.Null()]),
    control: t.Optional(t.Boolean()),
    shift: t.Optional(t.Boolean()),
    meta: t.Optional(t.Boolean()),
    alt: t.Optional(t.Boolean()),
    controllerSequence: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const KoboSyncPointDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    deviceId: t.Optional(t.Union([t.String(), t.Null()])),
    removedChapterCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lastSync: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const KoreaderBookDtoSchema = t.Object(
  {
    document: t.Optional(t.Union([t.String(), t.Null()])),
    device_id: t.Optional(t.Union([t.String(), t.Null()])),
    device: t.Optional(t.Union([t.String(), t.Null()])),
    percentage: t.Optional(t.Number({ format: 'float' })),
    progress: t.Optional(t.Union([t.String(), t.Null()])),
    timestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const KoreaderProgressUpdateDtoSchema = t.Object(
  { document: t.Optional(t.Union([t.String(), t.Null()])), timestamp: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const LanguageDtoSchema = t.Object(
  { isoCode: t.Union([t.String(), t.Null()]), title: t.Union([t.String(), t.Null()]) },
  { additionalProperties: false },
)

export const LayoutModeSchema = t.UnionEnum([1, 2, 3], {
  description: 'Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)',
  default: undefined,
})

export const LibraryDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(LibraryTypeSchema),
    lastScanned: t.Optional(t.Date()),
    folderWatchMode: t.Optional(FolderWatchModeSchema),
    includeInDashboard: t.Optional(t.Boolean()),
    includeInRecommended: t.Optional(t.Boolean()),
    manageCollections: t.Optional(t.Boolean()),
    manageReadingLists: t.Optional(t.Boolean()),
    includeInSearch: t.Optional(t.Boolean()),
    allowScrobbling: t.Optional(t.Boolean()),
    folders: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    collapseSeriesRelationships: t.Optional(t.Boolean()),
    libraryFileTypes: t.Optional(t.Union([t.Array(FileTypeGroupSchema), t.Null()])),
    excludePatterns: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    allowMetadataMatching: t.Optional(t.Boolean()),
    enableMetadata: t.Optional(t.Boolean()),
    removePrefixForSortName: t.Optional(t.Boolean()),
    inheritWebLinksFromFirstChapter: t.Optional(t.Boolean()),
    defaultLanguage: t.Optional(t.Union([t.String(), t.Null()])),
    metadataProvider: t.Optional(MetadataProviderSchema),
    hasCoverImage: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const LibraryDtoStatCountSchema = t.Object(
  {
    value: t.Optional(LibraryDtoSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const LicenseInfoDtoSchema = t.Object(
  {
    state: t.Optional(KavitaPlusSubscriptionStateSchema),
    isActive: t.Optional(t.Boolean()),
    isCancelled: t.Optional(t.Boolean()),
    expirationDate: t.Optional(t.Date()),
    nextChargeDate: t.Optional(t.Union([t.Date(), t.Null()])),
    subscribedSince: t.Optional(t.Union([t.Date(), t.Null()])),
    productName: t.Optional(t.Union([t.String(), t.Null()])),
    priceAmount: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    priceCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    billingInterval: t.Optional(KavitaPlusBillingIntervalSchema),
    hasActiveDiscount: t.Optional(t.Boolean()),
    isValidVersion: t.Optional(t.Boolean()),
    registeredEmail: t.Optional(t.Union([t.String(), t.Null()])),
    totalMonthsSubbed: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hasLicense: t.Optional(t.Boolean()),
    installId: t.Optional(t.Union([t.String(), t.Null()])),
    pastDue: t.Optional(t.Boolean()),
    discordId: t.Optional(t.Union([t.String(), t.Null()])),
    discordUsername: t.Optional(t.Union([t.String(), t.Null()])),
    hasDiscordSet: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const LoginDtoSchema = t.Object(
  {
    username: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
    apiKey: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MalStackDtoSchema = t.Object(
  {
    title: t.Union([t.String(), t.Null()]),
    stackId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    url: t.Union([t.String(), t.Null()]),
    author: t.Union([t.String(), t.Null()]),
    seriesCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    restackCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    existingId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const MatchStateOptionSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
  default: undefined,
})

export const ManageMatchFilterDtoSchema = t.Object(
  {
    matchStateOption: t.Optional(MatchStateOptionSchema),
    libraryType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    searchTerm: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ManageMatchSeriesDtoSchema = t.Object(
  {
    series: t.Optional(SeriesDtoSchema),
    isMatched: t.Optional(t.Boolean()),
    validUntilUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const MangaFormatStatCountSchema = t.Object(
  {
    value: t.Optional(MangaFormatSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const MarkChapterReadDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    generateReadingSession: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MarkMultipleSeriesAsReadDtoSchema = t.Object(
  {
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    generateReadingSession: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MarkReadDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    generateReadingSession: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MarkVolumeReadDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    generateReadingSession: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MarkVolumesReadDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    chapterIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    generateReadingSession: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MatchSeriesDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    query: t.Optional(t.Union([t.String(), t.Null()])),
    isStandAlone: t.Optional(t.Boolean()),
    provider: t.Optional(MetadataProviderSchema),
  },
  { additionalProperties: false },
)

export const MatchSeriesInfoDtoSchema = t.Object(
  {
    hasMatch: t.Optional(t.Boolean()),
    isLegacy: t.Optional(t.Boolean()),
    plusMediaFormat: t.Optional(PlusMediaFormatSchema),
    libraryType: t.Optional(LibraryTypeSchema),
    metadataProvider: t.Optional(MetadataProviderSchema),
    seriesFormat: t.Optional(MangaFormatSchema),
    mangaBakaId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    aniListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    hardcoverId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    cbrId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mangaBakaEditionId: t.Optional(t.Union([t.String(), t.Null()])),
    isStandalone: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MatchSeriesResultDtoSchema = t.Object(
  {
    provider: t.Optional(MetadataProviderSchema),
    matches: t.Optional(t.Union([t.Array(ExternalSeriesMatchDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MatchedExternalSeriesCountDtoSchema = t.Object(
  {
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    dontMatchCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    notMatchedCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    erroredCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const MediaErrorProducerSchema = t.UnionEnum([0, 1, 2, 3], {
  description:
    'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
  default: undefined,
})

export const MediaErrorDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    extension: t.Union([t.String(), t.Null()]),
    filePath: t.Union([t.String(), t.Null()]),
    details: t.Optional(t.Union([t.String(), t.Null()])),
    producer: t.Optional(MediaErrorProducerSchema),
    reason: t.Optional(MediaErrorReasonSchema),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    libraryId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    libraryName: t.Optional(t.Union([t.String(), t.Null()])),
    isDismissed: t.Optional(t.Boolean()),
    lastSeenUtc: t.Optional(t.Date()),
    createdUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const MemberDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    isPending: t.Optional(t.Boolean()),
    ageRestriction: t.Optional(AgeRestrictionDtoSchema),
    created: t.Optional(t.Date()),
    createdUtc: t.Optional(t.Date()),
    lastActive: t.Optional(t.Date()),
    lastActiveUtc: t.Optional(t.Date()),
    libraries: t.Optional(t.Union([t.Array(LibraryDtoSchema), t.Null()])),
    roles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    identityProvider: t.Optional(IdentityProviderSchema),
  },
  { additionalProperties: false },
)

export const MemberInfoDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    created: t.Optional(t.Date()),
    createdUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const MostReadAuthorsDtoSchema = t.Object(
  {
    authorId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorName: t.Optional(t.Union([t.String(), t.Null()])),
    totalChaptersRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapters: t.Optional(t.Union([t.Array(AuthorChapterDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const NextExpectedChapterDtoSchema = t.Object(
  {
    chapterNumber: t.Optional(t.Number({ format: 'float' })),
    volumeNumber: t.Optional(t.Number({ format: 'float' })),
    expectedDate: t.Optional(t.Union([t.Date(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OAuthUpstreamSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
  default: undefined,
})

export const OidcConfigDtoSchema = t.Object(
  {
    autoLogin: t.Optional(t.Boolean()),
    disablePasswordAuthentication: t.Optional(t.Boolean()),
    providerName: t.Optional(t.Union([t.String(), t.Null()])),
    authority: t.Optional(t.Union([t.String(), t.Null()])),
    clientId: t.Optional(t.Union([t.String(), t.Null()])),
    secret: t.Optional(t.Union([t.String(), t.Null()])),
    provisionAccounts: t.Optional(t.Boolean()),
    requireVerifiedEmail: t.Optional(t.Boolean()),
    syncUserSettings: t.Optional(t.Boolean()),
    rolesPrefix: t.Optional(t.Union([t.String(), t.Null()])),
    rolesClaim: t.Optional(t.Union([t.String(), t.Null()])),
    customScopes: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    defaultRoles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    defaultLibraries: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    defaultAgeRestriction: t.Optional(AgeRatingSchema),
    defaultIncludeUnknowns: t.Optional(t.Boolean()),
    enabled: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const OidcPublicConfigDtoSchema = t.Object(
  {
    autoLogin: t.Optional(t.Boolean()),
    disablePasswordAuthentication: t.Optional(t.Boolean()),
    providerName: t.Optional(t.Union([t.String(), t.Null()])),
    enabled: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const PageLayoutModeSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Cards\n- `1` — List',
  default: undefined,
})

export const PageSplitOptionSchema = t.UnionEnum([0, 1, 2, 3], {
  description:
    'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
  default: undefined,
})

export const ParseBulkRequestDtoSchema = t.Object(
  {
    names: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    libraryType: t.Optional(LibraryTypeSchema),
  },
  { additionalProperties: false },
)

export const ParseResultDtoSchema = t.Object(
  {
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesYear: t.Optional(t.Union([t.String(), t.Null()])),
    minChapterNumber: t.Optional(t.Number({ format: 'float' })),
    maxChapterNumber: t.Optional(t.Number({ format: 'float' })),
    minVolumeNumber: t.Optional(t.Number({ format: 'float' })),
    maxVolumeNumber: t.Optional(t.Number({ format: 'float' })),
  },
  { additionalProperties: false },
)

export const ParseBulkResponseDtoSchema = t.Object(
  {
    results: t.Optional(t.Union([t.Record(t.String(), ParseResultDtoSchema), t.Null()])),
    errors: t.Optional(t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()])),
    errorCounts: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
  },
  { additionalProperties: false },
)

export const PdfRenderResolutionSchema = t.UnionEnum([1, 2, 3], {
  description: 'Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra',
  default: undefined,
})

export const PdfScrollModeSchema = t.UnionEnum([0, 1, 3], {
  description: 'Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page',
  default: undefined,
})

export const PdfSpreadModeSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even',
  default: undefined,
})

export const PdfThemeSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Dark\n- `1` — Light',
  default: undefined,
})

export const PersonAliasCheckDtoSchema = t.Object(
  {
    personId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    name: t.String({ minLength: 1 }),
    alias: t.String({ minLength: 1 }),
  },
  { additionalProperties: false },
)

export const PersonDtoStatCountSchema = t.Object(
  {
    value: t.Optional(PersonDtoSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const PersonFilterFieldSchema = t.UnionEnum([1, 2, 3, 4, 5], {
  description:
    'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
  default: undefined,
})

export const PersonFilterStatementDtoSchema = t.Object(
  {
    comparison: t.Optional(FilterComparisonSchema),
    field: t.Optional(PersonFilterFieldSchema),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PersonSortFieldSchema = t.UnionEnum([1, 2, 3], {
  description: 'Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount',
  default: undefined,
})

export const PersonSortOptionDtoSchema = t.Object(
  { sortField: t.Optional(PersonSortFieldSchema), isAscending: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const PersonFilterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    statements: t.Optional(t.Union([t.Array(PersonFilterStatementDtoSchema), t.Null()])),
    combination: t.Optional(FilterCombinationSchema),
    sortOptions: t.Optional(PersonSortOptionDtoSchema),
    entityType: t.Optional(FilterEntityTypeSchema),
    limitTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const PersonMergeDtoSchema = t.Object(
  {
    destId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    srcId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { additionalProperties: false },
)

export const PersonalToCDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pageNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    title: t.Union([t.String(), t.Null()]),
    bookScrollId: t.Optional(t.Union([t.String(), t.Null()])),
    selectedText: t.Optional(t.Union([t.String(), t.Null()])),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProfileStatBarDtoSchema = t.Object(
  {
    booksRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    comicsRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    wordsRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    authorsRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    reviews: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ratings: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ProgressDtoSchema = t.Object(
  {
    volumeId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    chapterId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pageNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    seriesId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    libraryId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    bookScrollId: t.Optional(t.Union([t.String(), t.Null()])),
    koboSpan: t.Optional(t.Union([t.String(), t.Null()])),
    lastModifiedUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const PromoteCollectionsDtoSchema = t.Object(
  {
    collectionIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    promoted: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const PromoteReadingListsDtoSchema = t.Object(
  {
    readingListIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    promoted: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const PublicationStatusStatCountSchema = t.Object(
  {
    value: t.Optional(PublicationStatusSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const QueryContextSchema = t.UnionEnum([1, 2, 4], {
  description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard',
  default: undefined,
})

export const ReadStatusTransitionRuleSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean()),
    days: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    transitionStatus: t.Optional(ScrobbleReadStatusSchema),
    excludedPublicationStatus: t.Optional(t.Union([t.Array(PublicationStatusSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReadTimeByHourDtoSchema = t.Object(
  {
    dataSince: t.Optional(t.Date()),
    stats: t.Optional(t.Union([t.Array(Int32StatCountSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReaderModeSchema = t.UnionEnum([0, 1, 2], {
  description:
    'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
  default: undefined,
})

export const ReadingActivityDataDtoSchema = t.Object(
  {
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    endPage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTimeUtc: t.Optional(t.Date()),
    endTimeUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    wordsRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalWords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    libraryName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    chapterTitle: t.Optional(t.Union([t.String(), t.Null()])),
    clientInfo: t.Optional(ClientInfoDtoSchema),
  },
  { additionalProperties: false },
)

export const ReadingActivityGraphEntryDtoSchema = t.Object(
  {
    date: t.Optional(t.Date()),
    totalTimeReadingSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalWords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalChaptersFullyRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ReadingDirectionSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — LeftToRight\n- `1` — RightToLeft',
  default: undefined,
})

export const ReadingHistoryChapterItemDtoSchema = t.Object(
  {
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    startTimeUtc: t.Optional(t.Date()),
    endTimeUtc: t.Optional(t.Date()),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    wordsRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    durationSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    endPage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    completed: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ReadingHistoryItemDtoSchema = t.Object(
  {
    sessionDataIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    sessionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isGeneratedSession: t.Optional(t.Boolean()),
    startTimeUtc: t.Optional(t.Date()),
    endTimeUtc: t.Optional(t.Date()),
    localDate: t.Optional(t.Date()),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesFormat: t.Optional(MangaFormatSchema),
    chapters: t.Optional(t.Union([t.Array(ReadingHistoryChapterItemDtoSchema), t.Null()])),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    libraryName: t.Optional(t.Union([t.String(), t.Null()])),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    wordsRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    durationSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ReadingListTagDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Union([t.String(), t.Null()]),
    normalizedTitle: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false },
)

export const ReadingListDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    promoted: t.Optional(t.Boolean()),
    coverImageLocked: t.Optional(t.Boolean()),
    itemCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startingYear: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startingMonth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    endingYear: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    endingMonth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ageRating: AgeRatingSchema,
    ownerUserName: t.Optional(t.Union([t.String(), t.Null()])),
    sourcePath: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    shaHash: t.Optional(t.Union([t.String(), t.Null()])),
    provider: t.Optional(ReadingListProviderSchema),
    lastSyncCheckUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    lastSyncedUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    totalItemsAtImport: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    tags: t.Optional(t.Union([t.Array(ReadingListTagDtoSchema), t.Null()])),
    canSync: t.Optional(t.Boolean()),
    hasCoverImage: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ReadingListFilterFieldSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8], {
  description:
    'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
  default: undefined,
})

export const ReadingListFilterStatementDtoSchema = t.Object(
  {
    comparison: t.Optional(FilterComparisonSchema),
    field: t.Optional(ReadingListFilterFieldSchema),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReadingListSortFieldSchema = t.UnionEnum([1, 2, 3, 4], {
  description:
    'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
  default: undefined,
})

export const ReadingListSortOptionDtoSchema = t.Object(
  { sortField: t.Optional(ReadingListSortFieldSchema), isAscending: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const ReadingListFilterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    statements: t.Optional(t.Union([t.Array(ReadingListFilterStatementDtoSchema), t.Null()])),
    combination: t.Optional(FilterCombinationSchema),
    sortOptions: t.Optional(ReadingListSortOptionDtoSchema),
    entityType: t.Optional(FilterEntityTypeSchema),
    limitTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ReadingListInfoDtoSchema = t.Object(
  {
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    wordCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    isAllEpub: t.Optional(t.Boolean()),
    minHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    avgHoursToRead: t.Optional(t.Number({ format: 'float' })),
  },
  { additionalProperties: false },
)

export const ReadingListItemChapterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    range: t.Optional(t.Union([t.String(), t.Null()])),
    titleName: t.Optional(t.Union([t.String(), t.Null()])),
    minNumber: t.Optional(t.Number({ format: 'float' })),
    maxNumber: t.Optional(t.Number({ format: 'float' })),
    sortOrder: t.Optional(t.Number({ format: 'float' })),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isSpecial: t.Optional(t.Boolean()),
    releaseDate: t.Optional(t.Date()),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    writerName: t.Optional(t.Union([t.String(), t.Null()])),
    writerId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    pencillerName: t.Optional(t.Union([t.String(), t.Null()])),
    pencillerId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ReadingListItemVolumeDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    minNumber: t.Optional(t.Number({ format: 'float' })),
    maxNumber: t.Optional(t.Number({ format: 'float' })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ReadingListItemDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesSortName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesFormat: t.Optional(MangaFormatSchema),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pagesTotal: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
    ),
    chapterNumber: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    volumeNumber: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    chapterTitleName: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    libraryType: t.Optional(LibraryTypeSchema),
    libraryName: t.Optional(t.Union([t.String(), t.Null()])),
    releaseDate: t.Optional(t.Union([t.Date({ deprecated: true }), t.Null()])),
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lastReadingProgressUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    fileSize: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, deprecated: true }),
    ),
    summary: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    isSpecial: t.Optional(t.Boolean({ deprecated: true })),
    chapter: t.Optional(ReadingListItemChapterDtoSchema),
    volume: t.Optional(ReadingListItemVolumeDtoSchema),
  },
  { additionalProperties: false },
)

export const ReadingPaceDtoSchema = t.Object(
  {
    hoursRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    wordsRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    booksRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    comicsRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    daysInRange: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ReadingProfileKindSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit',
  default: undefined,
})

export const ReadingSessionDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTimeUtc: t.Optional(t.Date()),
    endTimeUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    isActive: t.Optional(t.Boolean()),
    activityData: t.Optional(t.Union([t.Array(ReadingActivityDataDtoSchema), t.Null()])),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RecommendedSeriesDtoSchema = t.Object(
  { series: SeriesDtoSchema, source: t.Optional(RecommendationSourceSchema) },
  { additionalProperties: false },
)

export const RecommendationDtoSchema = t.Object(
  {
    ownedSeries: t.Optional(t.Union([t.Array(RecommendedSeriesDtoSchema), t.Null()])),
    externalSeries: t.Optional(t.Union([t.Array(ExternalSeriesDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const RefreshSeriesDtoSchema = t.Object(
  {
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    forceUpdate: t.Optional(t.Boolean()),
    forceColorscape: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const RegisterDtoSchema = t.Object(
  {
    username: t.String({ minLength: 1 }),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.String({ minLength: 6, maxLength: 256 }),
  },
  { additionalProperties: false },
)

export const RelatedSeriesDtoSchema = t.Object(
  {
    sourceSeriesId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sequels: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    prequels: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    spinOffs: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    adaptations: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    sideStories: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    characters: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    contains: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    others: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    alternativeSettings: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    alternativeVersions: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    doujinshis: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    parent: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    editions: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    annuals: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
    cameos: t.Optional(t.Union([t.Array(SeriesDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const RemapRuleDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    normalizedCblSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
    cblSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
    cblVolume: t.Optional(t.Union([t.String(), t.Null()])),
    cblNumber: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    volumeNumber: t.Optional(t.Union([t.String(), t.Null()])),
    chapterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    kind: t.Optional(CblRemapRuleKindSchema),
    chapterRange: t.Optional(t.Union([t.String(), t.Null()])),
    chapterTitleName: t.Optional(t.Union([t.String(), t.Null()])),
    chapterIsSpecial: t.Optional(t.Boolean()),
    libraryType: t.Optional(LibraryTypeSchema),
    seriesNameAtMapping: t.Optional(t.Union([t.String(), t.Null()])),
    appUserId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isGlobal: t.Optional(t.Boolean()),
    createdByUserName: t.Optional(t.Union([t.String(), t.Null()])),
    createdUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const RemoveBookmarkForSeriesDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const RenewKavitaPlusLicenseDtoSchema = t.Object(
  {
    email: t.String({ format: 'email', minLength: 1 }),
    billingInterval: KavitaPlusBillingIntervalSchema,
  },
  { additionalProperties: false },
)

export const RereadChapterDtoSchema = t.Object(
  {
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    format: t.Optional(MangaFormatSchema),
  },
  { additionalProperties: false },
)

export const RereadDtoSchema = t.Object(
  {
    shouldPrompt: t.Boolean(),
    timePrompt: t.Optional(t.Boolean()),
    fullReread: t.Optional(t.Boolean()),
    daysSinceLastRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterOnContinue: t.Optional(RereadChapterDtoSchema),
    chapterOnReread: t.Optional(RereadChapterDtoSchema),
  },
  { additionalProperties: false },
)

export const ResetPasswordDtoSchema = t.Object(
  {
    userName: t.String({ minLength: 1 }),
    password: t.String({ minLength: 6, maxLength: 256 }),
    oldPassword: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReviewScrobbleTargetSchema = t.UnionEnum([0, 1, 2], {
  description: 'Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public',
  default: undefined,
})

export const RotateAuthKeyRequestDtoSchema = t.Object(
  {
    keyLength: t.Integer({ format: 'int32', minimum: 8, maximum: 32 }),
    name: t.String({ minLength: 1 }),
    expiresUtc: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RunMetadataMappingsRequestDtoSchema = t.Object(
  {
    allLibraries: t.Optional(t.Boolean()),
    includedLibraries: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    excludedLibraries: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ScalingOptionSchema = t.UnionEnum([0, 1, 2, 3], {
  description:
    'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
  default: undefined,
})

export const ScanFolderDtoSchema = t.Object(
  {
    apiKey: t.Optional(t.Union([t.String(), t.Null()])),
    folderPath: t.Optional(t.Union([t.String(), t.Null()])),
    abortOnNoSeriesMatch: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ScrobbleErrorDtoSchema = t.Object(
  {
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    details: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    created: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const ScrobbleEventDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isProcessed: t.Optional(t.Boolean()),
    volumeNumber: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    chapterNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    lastModifiedUtc: t.Optional(t.Date()),
    createdUtc: t.Optional(t.Date()),
    rating: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
    readStatus: t.Optional(ScrobbleReadStatusSchema),
    scrobbleEventType: t.Optional(ScrobbleEventTypeSchema),
    scrobbleProvider: t.Optional(ScrobbleProviderSchema),
    isErrored: t.Optional(t.Boolean()),
    errorDetails: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ScrobbleEventSortFieldSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
  description:
    'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
  default: undefined,
})

export const ScrobbleEventFilterSchema = t.Object(
  {
    field: t.Optional(ScrobbleEventSortFieldSchema),
    isDescending: t.Optional(t.Boolean()),
    query: t.Optional(t.Union([t.String(), t.Null()])),
    includeReviews: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ScrobbleHoldDtoSchema = t.Object(
  {
    seriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    created: t.Optional(t.Date()),
    createdUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const ScrobbleProviderSettingsDtoSchema = t.Object(
  {
    progressScrobbling: t.Optional(t.Boolean()),
    wantToReadSync: t.Optional(t.Boolean()),
    ratingScrobbling: t.Optional(t.Boolean()),
    reviewsScrobbling: t.Optional(t.Boolean()),
    reviewScrobbleTarget: t.Optional(ReviewScrobbleTargetSchema),
    allLibraries: t.Optional(t.Boolean()),
    libraries: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    highestAgeRating: t.Optional(AgeRatingSchema),
    inactiveSeriesRule: t.Optional(ReadStatusTransitionRuleSchema),
    droppedSeriesRule: t.Optional(ReadStatusTransitionRuleSchema),
  },
  { additionalProperties: false },
)

export const ScrobbleProviderDtoSchema = t.Object(
  {
    provider: t.Optional(ScrobbleProviderSchema),
    userName: t.Optional(t.Union([t.String(), t.Null()])),
    authenticationToken: t.Optional(t.Union([t.String(), t.Null()])),
    refreshToken: t.Optional(t.Union([t.String(), t.Null()])),
    validUntilUtc: t.Optional(t.Date()),
    lastSyncedUtc: t.Optional(t.Date()),
    hasRunScrobbleEventGeneration: t.Optional(t.Boolean()),
    scrobbleEventGenerationRan: t.Optional(t.Date()),
    settings: t.Optional(ScrobbleProviderSettingsDtoSchema),
  },
  { additionalProperties: false },
)

export const SearchResultDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    originalName: t.Optional(t.Union([t.String(), t.Null()])),
    sortName: t.Optional(t.Union([t.String(), t.Null()])),
    localizedName: t.Optional(t.Union([t.String(), t.Null()])),
    format: t.Optional(MangaFormatSchema),
    libraryName: t.Optional(t.Union([t.String(), t.Null()])),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseYear: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    volumeCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    chapterCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SearchResultGroupDtoSchema = t.Object(
  {
    libraries: t.Optional(t.Union([t.Array(LibraryDtoSchema), t.Null()])),
    series: t.Optional(t.Union([t.Array(SearchResultDtoSchema), t.Null()])),
    collections: t.Optional(t.Union([t.Array(AppUserCollectionDtoSchema), t.Null()])),
    readingLists: t.Optional(t.Union([t.Array(ReadingListDtoSchema), t.Null()])),
    persons: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    genres: t.Optional(t.Union([t.Array(GenreTagDtoSchema), t.Null()])),
    tags: t.Optional(t.Union([t.Array(TagDtoSchema), t.Null()])),
    files: t.Optional(t.Union([t.Array(MangaFileDtoSchema), t.Null()])),
    chapters: t.Optional(t.Union([t.Array(ChapterDtoSchema), t.Null()])),
    bookmarks: t.Optional(t.Union([t.Array(BookmarkSearchResultDtoSchema), t.Null()])),
    annotations: t.Optional(t.Union([t.Array(AnnotationDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SendSeriesToEmailDeviceDtoSchema = t.Object(
  {
    deviceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const SendToEmailDeviceDtoSchema = t.Object(
  {
    deviceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SeriesByIdsDtoSchema = t.Object(
  {
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const VolumeDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minNumber: t.Optional(t.Number({ format: 'float' })),
    maxNumber: t.Optional(t.Number({ format: 'float' })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
    ),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lastModifiedUtc: t.Optional(t.Date()),
    createdUtc: t.Optional(t.Date()),
    created: t.Optional(t.Date()),
    lastModified: t.Optional(t.Date()),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapters: t.Optional(t.Union([t.Array(ChapterDtoSchema), t.Null()])),
    minHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    avgHoursToRead: t.Optional(t.Number({ format: 'float' })),
    wordCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    coverImageLocked: t.Optional(t.Boolean()),
    hasCoverImage: t.Optional(t.Boolean()),
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    hardcoverId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    metronId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cbrId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const SeriesDetailDtoSchema = t.Object(
  {
    specials: t.Optional(t.Union([t.Array(ChapterDtoSchema), t.Null()])),
    chapters: t.Optional(t.Union([t.Array(ChapterDtoSchema), t.Null()])),
    volumes: t.Optional(t.Union([t.Array(VolumeDtoSchema), t.Null()])),
    storylineChapters: t.Optional(t.Union([t.Array(ChapterDtoSchema), t.Null()])),
    libraryType: t.Optional(LibraryTypeSchema),
    unreadCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SeriesDetailPlusDtoSchema = t.Object(
  {
    recommendations: t.Optional(RecommendationDtoSchema),
    reviews: t.Optional(t.Union([t.Array(UserReviewDtoSchema), t.Null()])),
    ratings: t.Optional(t.Union([t.Array(RatingDtoSchema), t.Null()])),
    series: t.Optional(ExternalSeriesDetailDtoSchema),
  },
  { additionalProperties: false },
)

export const SeriesDtoStatCountSchema = t.Object(
  {
    value: t.Optional(SeriesDtoSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const SeriesFilterFieldSchema = t.UnionEnum(
  [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
    26, 27, 28, 29, 30, 31, 32, 33, 34,
  ],
  {
    description:
      'Members:\n- `0` — Summary\n- `1` — SeriesName\n- `2` — PublicationStatus\n- `3` — Languages\n- `4` — AgeRating\n- `5` — UserRating\n- `6` — Tags\n- `7` — CollectionTags\n- `8` — Translators\n- `9` — Characters\n- `10` — Publisher\n- `11` — Editor\n- `12` — CoverArtist\n- `13` — Letterer\n- `14` — Colorist\n- `15` — Inker\n- `16` — Penciller\n- `17` — Writers\n- `18` — Genres\n- `19` — Libraries\n- `20` — ReadProgress\n- `21` — Formats\n- `22` — ReleaseYear\n- `23` — ReadTime\n- `24` — Path\n- `25` — FilePath\n- `26` — WantToRead\n- `27` — ReadingDate\n- `28` — AverageRating\n- `29` — Imprint\n- `30` — Team\n- `31` — Location\n- `32` — ReadLast\n- `33` — FileSize\n- `34` — CollapseSeriesRelationships',
    default: undefined,
  },
)

export const SeriesFilterStatementDtoSchema = t.Object(
  {
    comparison: t.Optional(FilterComparisonSchema),
    field: t.Optional(SeriesFilterFieldSchema),
    value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SeriesSortFieldSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], {
  description:
    'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
  default: undefined,
})

export const SeriesSortOptionDtoSchema = t.Object(
  { sortField: t.Optional(SeriesSortFieldSchema), isAscending: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const SeriesFilterV2DtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    statements: t.Optional(t.Union([t.Array(SeriesFilterStatementDtoSchema), t.Null()])),
    combination: t.Optional(FilterCombinationSchema),
    sortOptions: t.Optional(SeriesSortOptionDtoSchema),
    entityType: t.Optional(FilterEntityTypeSchema),
    limitTo: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const SeriesMetadataDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    genres: t.Optional(t.Union([t.Array(GenreTagDtoSchema), t.Null()])),
    tags: t.Optional(t.Union([t.Array(TagDtoSchema), t.Null()])),
    writers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    coverArtists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    publishers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    characters: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    pencillers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    inkers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    imprints: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    colorists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    letterers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    editors: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    translators: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    teams: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    locations: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    ageRating: t.Optional(AgeRatingSchema),
    releaseYear: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    language: t.Optional(t.Union([t.String(), t.Null()])),
    maxCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    publicationStatus: t.Optional(PublicationStatusSchema),
    webLinks: t.Optional(t.Union([t.String(), t.Null()])),
    languageLocked: t.Optional(t.Boolean()),
    summaryLocked: t.Optional(t.Boolean()),
    ageRatingLocked: t.Optional(t.Boolean()),
    publicationStatusLocked: t.Optional(t.Boolean()),
    genresLocked: t.Optional(t.Boolean()),
    tagsLocked: t.Optional(t.Boolean()),
    writerLocked: t.Optional(t.Boolean()),
    characterLocked: t.Optional(t.Boolean()),
    coloristLocked: t.Optional(t.Boolean()),
    editorLocked: t.Optional(t.Boolean()),
    inkerLocked: t.Optional(t.Boolean()),
    imprintLocked: t.Optional(t.Boolean()),
    lettererLocked: t.Optional(t.Boolean()),
    pencillerLocked: t.Optional(t.Boolean()),
    publisherLocked: t.Optional(t.Boolean()),
    translatorLocked: t.Optional(t.Boolean()),
    teamLocked: t.Optional(t.Boolean()),
    locationLocked: t.Optional(t.Boolean()),
    coverArtistLocked: t.Optional(t.Boolean()),
    releaseYearLocked: t.Optional(t.Boolean()),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ServerInfoSlimDtoSchema = t.Object(
  {
    installId: t.Union([t.String(), t.Null()]),
    isDocker: t.Optional(t.Boolean()),
    kavitaVersion: t.Union([t.String(), t.Null()]),
    firstInstallDate: t.Optional(t.Union([t.Date(), t.Null()])),
    firstInstallVersion: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SmtpConfigDtoSchema = t.Object(
  {
    senderAddress: t.Optional(t.Union([t.String(), t.Null()])),
    senderDisplayName: t.Optional(t.Union([t.String(), t.Null()])),
    userName: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
    host: t.Optional(t.Union([t.String(), t.Null()])),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enableSsl: t.Optional(t.Boolean()),
    sizeLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customizedTemplates: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ServerSettingDtoSchema = t.Object(
  {
    cacheDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    taskScan: t.Optional(t.Union([t.String(), t.Null()])),
    taskBackup: t.Optional(t.Union([t.String(), t.Null()])),
    taskCleanup: t.Optional(t.Union([t.String(), t.Null()])),
    taskCblSync: t.Optional(t.Union([t.String(), t.Null()])),
    taskCompositeCovers: t.Optional(t.Union([t.String(), t.Null()])),
    loggingLevel: t.Optional(t.Union([t.String(), t.Null()])),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ipAddresses: t.Optional(t.Union([t.String(), t.Null()])),
    allowStatCollection: t.Optional(t.Boolean()),
    enableOpds: t.Optional(t.Boolean()),
    baseUrl: t.Optional(t.Union([t.String(), t.Null()])),
    bookmarksDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    installVersion: t.Optional(t.Union([t.String(), t.Null()])),
    installId: t.Optional(t.Union([t.String(), t.Null()])),
    encodeMediaAs: t.Optional(EncodeFormatSchema),
    totalBackups: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    enableFolderWatching: t.Optional(t.Boolean()),
    totalLogs: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hostName: t.Optional(t.Union([t.String(), t.Null()])),
    cacheSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    onDeckProgressDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    onDeckUpdateDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    coverImageSize: t.Optional(CoverImageSizeSchema),
    pdfRenderResolution: t.Optional(PdfRenderResolutionSchema),
    smtpConfig: t.Optional(SmtpConfigDtoSchema),
    oidcConfig: t.Optional(OidcConfigDtoSchema),
    enableKobo: t.Optional(t.Boolean()),
    enableKepubify: t.Optional(t.Boolean()),
    firstInstallDate: t.Optional(t.Union([t.Date(), t.Null()])),
    firstInstallVersion: t.Optional(t.Union([t.String(), t.Null()])),
    statsApiHits: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ServerStatisticsDtoSchema = t.Object(
  {
    chapterCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    volumeCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    seriesCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalFiles: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalGenres: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalTags: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalPeople: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalReadingTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const SideNavStreamTypeSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9], {
  description:
    'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
  default: undefined,
})

export const SideNavStreamDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Union([t.String(), t.Null()]),
    isProvided: t.Optional(t.Boolean()),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    smartFilterEncoded: t.Optional(t.Union([t.String(), t.Null()])),
    smartFilterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    externalSourceId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    externalSource: t.Optional(ExternalSourceDtoSchema),
    streamType: t.Optional(SideNavStreamTypeSchema),
    visible: t.Optional(t.Boolean()),
    libraryId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    library: t.Optional(LibraryDtoSchema),
    entityType: t.Optional(FilterEntityTypeSchema),
  },
  { additionalProperties: false },
)

export const ThemeProviderSchema = t.UnionEnum([1, 2], {
  description: 'Members:\n- `1` — System\n- `2` — Custom',
  default: undefined,
})

export const SiteThemeDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Union([t.String(), t.Null()]),
    normalizedName: t.Union([t.String(), t.Null()]),
    fileName: t.Union([t.String(), t.Null()]),
    isDefault: t.Optional(t.Boolean()),
    provider: t.Optional(ThemeProviderSchema),
    previewUrls: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    author: t.Optional(t.Union([t.String(), t.Null()])),
    compatibleVersion: t.Optional(t.Union([t.String(), t.Null()])),
    selector: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const SmartFilterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Union([t.String(), t.Null()]),
    filter: t.Union([t.String(), t.Null()]),
    entityType: FilterEntityTypeSchema,
  },
  { additionalProperties: false },
)

export const StatBucketDtoSchema = t.Object(
  {
    rangeStart: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rangeEnd: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    percentage: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const SpreadStatsDtoSchema = t.Object(
  {
    buckets: t.Optional(t.Union([t.Array(StatBucketDtoSchema), t.Null()])),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const StandaloneChapterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    range: t.Optional(t.Union([t.String(), t.Null()])),
    number: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
    minNumber: t.Optional(t.Number({ format: 'float' })),
    maxNumber: t.Optional(t.Number({ format: 'float' })),
    sortOrder: t.Optional(t.Number({ format: 'float' })),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isSpecial: t.Optional(t.Boolean()),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    files: t.Optional(t.Union([t.Array(MangaFileDtoSchema), t.Null()])),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalReads: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lastReadingProgressUtc: t.Optional(t.Date()),
    lastReadingProgress: t.Optional(t.Date()),
    coverImageLocked: t.Optional(t.Boolean()),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    createdUtc: t.Optional(t.Date()),
    lastModifiedUtc: t.Optional(t.Date()),
    created: t.Optional(t.Date()),
    releaseDate: t.Optional(t.Date()),
    titleName: t.Optional(t.Union([t.String(), t.Null()])),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    ageRating: t.Optional(AgeRatingSchema),
    wordCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    minHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    avgHoursToRead: t.Optional(t.Number({ format: 'float' })),
    webLinks: t.Optional(t.Union([t.String(), t.Null()])),
    isbn: t.Optional(t.Union([t.String(), t.Null()])),
    writers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    coverArtists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    publishers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    characters: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    pencillers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    inkers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    imprints: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    colorists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    letterers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    editors: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    translators: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    teams: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    locations: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    genres: t.Optional(t.Union([t.Array(GenreTagDtoSchema), t.Null()])),
    tags: t.Optional(t.Union([t.Array(TagDtoSchema), t.Null()])),
    publicationStatus: t.Optional(PublicationStatusSchema),
    language: t.Optional(t.Union([t.String(), t.Null()])),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    languageLocked: t.Optional(t.Boolean()),
    summaryLocked: t.Optional(t.Boolean()),
    ageRatingLocked: t.Optional(t.Boolean()),
    publicationStatusLocked: t.Optional(t.Boolean()),
    genresLocked: t.Optional(t.Boolean()),
    tagsLocked: t.Optional(t.Boolean()),
    writerLocked: t.Optional(t.Boolean()),
    characterLocked: t.Optional(t.Boolean()),
    coloristLocked: t.Optional(t.Boolean()),
    editorLocked: t.Optional(t.Boolean()),
    inkerLocked: t.Optional(t.Boolean()),
    imprintLocked: t.Optional(t.Boolean()),
    lettererLocked: t.Optional(t.Boolean()),
    pencillerLocked: t.Optional(t.Boolean()),
    publisherLocked: t.Optional(t.Boolean()),
    translatorLocked: t.Optional(t.Boolean()),
    teamLocked: t.Optional(t.Boolean()),
    locationLocked: t.Optional(t.Boolean()),
    coverArtistLocked: t.Optional(t.Boolean()),
    releaseDateLocked: t.Optional(t.Boolean()),
    titleNameLocked: t.Optional(t.Boolean()),
    sortOrderLocked: t.Optional(t.Boolean()),
    hasCoverImage: t.Optional(t.Boolean()),
    format: t.Optional(MangaFormatSchema),
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    hardcoverId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    metronId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cbrId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    libraryType: t.Optional(LibraryTypeSchema),
    volumeTitle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const StringStatCountSchema = t.Object(
  {
    value: t.Optional(t.Union([t.String(), t.Null()])),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const StringBreakDownDtoSchema = t.Object(
  {
    data: t.Optional(t.Union([t.Array(StringStatCountSchema), t.Null()])),
    total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalOptions: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    missing: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const TachiyomiChapterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    range: t.Optional(t.Union([t.String(), t.Null()])),
    minNumber: t.Optional(t.Number({ format: 'float' })),
    maxNumber: t.Optional(t.Number({ format: 'float' })),
    sortOrder: t.Optional(t.Number({ format: 'float' })),
    pages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isSpecial: t.Optional(t.Boolean()),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    files: t.Optional(t.Union([t.Array(MangaFileDtoSchema), t.Null()])),
    pagesRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalReads: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lastReadingProgressUtc: t.Optional(t.Date()),
    lastReadingProgress: t.Optional(t.Date()),
    coverImageLocked: t.Optional(t.Boolean()),
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    createdUtc: t.Optional(t.Date()),
    lastModifiedUtc: t.Optional(t.Date()),
    created: t.Optional(t.Date()),
    releaseDate: t.Optional(t.Date()),
    titleName: t.Optional(t.Union([t.String(), t.Null()])),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    ageRating: t.Optional(AgeRatingSchema),
    wordCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    volumeTitle: t.Optional(t.Union([t.String(), t.Null()])),
    minHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxHoursToRead: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    avgHoursToRead: t.Optional(t.Number({ format: 'float' })),
    webLinks: t.Optional(t.Union([t.String(), t.Null()])),
    isbn: t.Optional(t.Union([t.String(), t.Null()])),
    writers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    coverArtists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    publishers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    characters: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    pencillers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    inkers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    imprints: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    colorists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    letterers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    editors: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    translators: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    teams: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    locations: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    genres: t.Optional(t.Union([t.Array(GenreTagDtoSchema), t.Null()])),
    tags: t.Optional(t.Union([t.Array(TagDtoSchema), t.Null()])),
    publicationStatus: t.Optional(PublicationStatusSchema),
    language: t.Optional(t.Union([t.String(), t.Null()])),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    languageLocked: t.Optional(t.Boolean()),
    summaryLocked: t.Optional(t.Boolean()),
    ageRatingLocked: t.Optional(t.Boolean()),
    publicationStatusLocked: t.Optional(t.Boolean()),
    genresLocked: t.Optional(t.Boolean()),
    tagsLocked: t.Optional(t.Boolean()),
    writerLocked: t.Optional(t.Boolean()),
    characterLocked: t.Optional(t.Boolean()),
    coloristLocked: t.Optional(t.Boolean()),
    editorLocked: t.Optional(t.Boolean()),
    inkerLocked: t.Optional(t.Boolean()),
    imprintLocked: t.Optional(t.Boolean()),
    lettererLocked: t.Optional(t.Boolean()),
    pencillerLocked: t.Optional(t.Boolean()),
    publisherLocked: t.Optional(t.Boolean()),
    translatorLocked: t.Optional(t.Boolean()),
    teamLocked: t.Optional(t.Boolean()),
    locationLocked: t.Optional(t.Boolean()),
    coverArtistLocked: t.Optional(t.Boolean()),
    releaseDateLocked: t.Optional(t.Boolean()),
    titleNameLocked: t.Optional(t.Boolean()),
    sortOrderLocked: t.Optional(t.Boolean()),
    hasCoverImage: t.Optional(t.Boolean()),
    format: t.Optional(MangaFormatSchema),
    aniListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    malId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    hardcoverId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    metronId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cbrId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    number: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagDtoStatCountSchema = t.Object(
  {
    value: t.Optional(TagDtoSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const TokenRequestDtoSchema = t.Object(
  {
    token: t.Optional(t.Union([t.String(), t.Null()])),
    refreshToken: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TokenValidityInfoDtoSchema = t.Object(
  { provider: t.Optional(ScrobbleProviderSchema), validUntilUtc: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const TopReadDtoSchema = t.Object(
  {
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    comicsTime: t.Optional(t.Number({ format: 'float' })),
    booksTime: t.Optional(t.Number({ format: 'float' })),
    mangaTime: t.Optional(t.Number({ format: 'float' })),
  },
  { additionalProperties: false },
)

export const UndoKoboRemoveBookDtoSchema = t.Object(
  {
    syncPointId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    undoBookIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UpdateAgeRestrictionDtoSchema = t.Object(
  { ageRating: AgeRatingSchema, includeUnknowns: t.Boolean() },
  { additionalProperties: false },
)

export const UpdateChapterDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    genres: t.Optional(t.Union([t.Array(GenreTagDtoSchema), t.Null()])),
    tags: t.Optional(t.Union([t.Array(TagDtoSchema), t.Null()])),
    writers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    coverArtists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    publishers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    characters: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    pencillers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    inkers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    imprints: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    colorists: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    letterers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    editors: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    translators: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    teams: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    locations: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
    ageRating: t.Optional(AgeRatingSchema),
    language: t.Optional(t.Union([t.String(), t.Null()])),
    ageRatingLocked: t.Optional(t.Boolean()),
    titleNameLocked: t.Optional(t.Boolean()),
    genresLocked: t.Optional(t.Boolean()),
    tagsLocked: t.Optional(t.Boolean()),
    writerLocked: t.Optional(t.Boolean()),
    characterLocked: t.Optional(t.Boolean()),
    coloristLocked: t.Optional(t.Boolean()),
    editorLocked: t.Optional(t.Boolean()),
    inkerLocked: t.Optional(t.Boolean()),
    imprintLocked: t.Optional(t.Boolean()),
    lettererLocked: t.Optional(t.Boolean()),
    pencillerLocked: t.Optional(t.Boolean()),
    publisherLocked: t.Optional(t.Boolean()),
    translatorLocked: t.Optional(t.Boolean()),
    teamLocked: t.Optional(t.Boolean()),
    locationLocked: t.Optional(t.Boolean()),
    coverArtistLocked: t.Optional(t.Boolean()),
    languageLocked: t.Optional(t.Boolean()),
    summaryLocked: t.Optional(t.Boolean()),
    isbnLocked: t.Optional(t.Boolean()),
    releaseDateLocked: t.Optional(t.Boolean()),
    sortOrder: t.Optional(t.Number({ format: 'float' })),
    sortOrderLocked: t.Optional(t.Boolean()),
    webLinks: t.Optional(t.Union([t.String(), t.Null()])),
    isbn: t.Optional(t.Union([t.String(), t.Null()])),
    releaseDate: t.Optional(t.Date()),
    titleName: t.Optional(t.Union([t.String(), t.Null()])),
    aniListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    malId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    hardcoverId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    metronId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    cbrId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UpdateClientDeviceNameDtoSchema = t.Object(
  {
    deviceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateDefaultThemeDtoSchema = t.Object(
  {
    themeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const UpdateEmailDeviceDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    name: t.String({ minLength: 1 }),
    platform: EmailDevicePlatformSchema,
    emailAddress: t.String({ minLength: 1 }),
  },
  { additionalProperties: false },
)

export const UpdateEmailDtoSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateKepubifyDtoSchema = t.Object(
  { enabled: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const UpdateLibraryDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    name: t.String({ minLength: 1 }),
    type: LibraryTypeSchema,
    folders: t.Array(t.String()),
    folderWatchMode: t.Optional(FolderWatchModeSchema),
    includeInDashboard: t.Boolean(),
    includeInSearch: t.Boolean(),
    manageCollections: t.Boolean(),
    manageReadingLists: t.Boolean(),
    allowScrobbling: t.Boolean(),
    allowMetadataMatching: t.Boolean(),
    enableMetadata: t.Boolean(),
    removePrefixForSortName: t.Boolean(),
    inheritWebLinksFromFirstChapter: t.Boolean(),
    defaultLanguage: t.Optional(t.Union([t.String(), t.Null()])),
    metadataProvider: t.Optional(MetadataProviderSchema),
    fileGroupTypes: t.Array(FileTypeGroupSchema),
    excludePatterns: t.Array(t.String()),
  },
  { additionalProperties: false },
)

export const UpdateLibraryForUserDtoSchema = t.Object(
  {
    username: t.Union([t.String(), t.Null()]),
    selectedLibraries: t.Union([t.Array(LibraryDtoSchema), t.Null()]),
  },
  { additionalProperties: false },
)

export const UpdateLicenseDtoSchema = t.Object(
  {
    license: t.Union([t.String(), t.Null()]),
    email: t.Union([t.String(), t.Null()]),
    discordId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateNotificationDtoSchema = t.Object(
  {
    currentVersion: t.Union([t.String(), t.Null()]),
    updateVersion: t.Union([t.String(), t.Null()]),
    updateBody: t.Union([t.String(), t.Null()]),
    updateTitle: t.Union([t.String(), t.Null()]),
    updateUrl: t.Union([t.String(), t.Null()]),
    isDocker: t.Optional(t.Boolean()),
    isPrerelease: t.Optional(t.Boolean()),
    publishDate: t.Union([t.String(), t.Null()]),
    isOnNightlyInRelease: t.Optional(t.Boolean()),
    isReleaseNewer: t.Optional(t.Boolean()),
    isReleaseEqual: t.Optional(t.Boolean()),
    added: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    removed: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    changed: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    fixed: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    theme: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    developer: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    api: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    featureRequests: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    knownIssues: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    blogPart: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdatePersonDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    coverImageLocked: t.Boolean(),
    name: t.String({ minLength: 1 }),
    aliases: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    aniListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    malId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    hardcoverId: t.Optional(t.Union([t.String(), t.Null()])),
    asin: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateRatingDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    userRating: t.Optional(t.Number({ format: 'float' })),
  },
  { additionalProperties: false },
)

export const UpdateReadingListByChapterDtoSchema = t.Object(
  {
    chapterId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateReadingListByMultipleDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    volumeIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    chapterIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UpdateReadingListByMultipleSeriesDtoSchema = t.Object(
  {
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UpdateReadingListBySeriesDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateReadingListByVolumeDtoSchema = t.Object(
  {
    volumeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    readingListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateReadingListDtoSchema = t.Object(
  {
    readingListId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    summary: t.Optional(t.Union([t.String(), t.Null()])),
    promoted: t.Optional(t.Boolean()),
    coverImageLocked: t.Optional(t.Boolean()),
    startingMonth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startingYear: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    endingMonth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    endingYear: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    tags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateReadingListPositionSchema = t.Object(
  {
    readingListId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    readingListItemId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    fromPosition: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    toPosition: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { additionalProperties: false },
)

export const UpdateRelatedSeriesDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    adaptations: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    characters: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    contains: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    others: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    prequels: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    sequels: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    sideStories: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    spinOffs: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    alternativeSettings: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    alternativeVersions: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    doujinshis: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    editions: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    annuals: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    cameos: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UpdateRemapRuleDtoSchema = t.Object(
  {
    cblSeriesName: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    volumeId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    chapterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    cblVolume: t.Optional(t.Union([t.String(), t.Null()])),
    cblNumber: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateScrobbleProviderDtoSchema = t.Object(
  {
    provider: ScrobbleProviderSchema,
    userName: t.Optional(t.Union([t.String(), t.Null()])),
    authenticationToken: t.Optional(t.Union([t.String(), t.Null()])),
    refreshToken: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateSeriesDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    localizedName: t.Optional(t.Union([t.String(), t.Null()])),
    sortName: t.Optional(t.Union([t.String(), t.Null()])),
    coverImageLocked: t.Optional(t.Boolean()),
    nameLocked: t.Optional(t.Boolean()),
    sortNameLocked: t.Optional(t.Boolean()),
    localizedNameLocked: t.Optional(t.Boolean()),
    metadataProviderOverride: t.Optional(MetadataProviderSchema),
    aniListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    malId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    hardcoverId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    metronId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    cbrId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UpdateSeriesForTagDtoSchema = t.Object(
  {
    tag: t.Optional(AppUserCollectionDtoSchema),
    seriesIdsToRemove: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UpdateSeriesMetadataDtoSchema = t.Object(
  { seriesMetadata: t.Optional(SeriesMetadataDtoSchema) },
  { additionalProperties: false },
)

export const UpdateStreamPositionDtoSchema = t.Object(
  {
    streamName: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    fromPosition: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    toPosition: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    positionIncludesInvisible: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const UpdateUserDtoSchema = t.Object(
  {
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    roles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    libraries: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    ageRestriction: t.Optional(AgeRestrictionDtoSchema),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    identityProvider: t.Optional(IdentityProviderSchema),
  },
  { additionalProperties: false },
)

export const UpdateUserReviewDtoSchema = t.Object(
  {
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    body: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateUsernameRequestDtoSchema = t.Object(
  { username: t.Union([t.String(), t.Null()]) },
  { additionalProperties: false },
)

export const UpdateVolumeDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    aniListId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    malId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    hardcoverId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    metronId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    comicVineId: t.Optional(t.Union([t.String(), t.Null()])),
    mangaBakaId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    cbrId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UpdateWantToReadDtoSchema = t.Object(
  {
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const UploadCoverFileDtoSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    url: t.Optional(t.Union([t.String(), t.Null()])),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    lockCover: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const UploadUrlDtoSchema = t.Object(
  { url: t.String({ minLength: 1 }) },
  { additionalProperties: false },
)

export const UserPreferencesDtoSchema = t.Object(
  {
    theme: SiteThemeDtoSchema,
    globalPageLayoutMode: t.Optional(PageLayoutModeSchema),
    blurUnreadSummaries: t.Boolean(),
    promptForDownloadSize: t.Boolean(),
    noTransitions: t.Boolean(),
    collapseSeriesRelationships: t.Boolean(),
    locale: t.String({ minLength: 1 }),
    colorScapeEnabled: t.Boolean(),
    dataSaver: t.Boolean(),
    promptForRereadsAfter: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    onDeckProgressDays: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    onDeckUpdateDays: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    customKeyBinds: t.Object(
      {
        NavigateToSettings: t.Optional(t.Array(KeyBindSchema)),
        OpenSearch: t.Optional(t.Array(KeyBindSchema)),
        NavigateToScrobbling: t.Optional(t.Array(KeyBindSchema)),
        ToggleFullScreen: t.Optional(t.Array(KeyBindSchema)),
        BookmarkPage: t.Optional(t.Array(KeyBindSchema)),
        OpenHelp: t.Optional(t.Array(KeyBindSchema)),
        GoTo: t.Optional(t.Array(KeyBindSchema)),
        ToggleMenu: t.Optional(t.Array(KeyBindSchema)),
        PageLeft: t.Optional(t.Array(KeyBindSchema)),
        PageRight: t.Optional(t.Array(KeyBindSchema)),
        Escape: t.Optional(t.Array(KeyBindSchema)),
        PageUp: t.Optional(t.Array(KeyBindSchema)),
        PageDown: t.Optional(t.Array(KeyBindSchema)),
        OffsetDoublePage: t.Optional(t.Array(KeyBindSchema)),
        NextChapter: t.Optional(t.Array(KeyBindSchema)),
        PreviousChapter: t.Optional(t.Array(KeyBindSchema)),
        FirstPage: t.Optional(t.Array(KeyBindSchema)),
        LastPage: t.Optional(t.Array(KeyBindSchema)),
        NavigateHome: t.Optional(t.Array(KeyBindSchema)),
        OpenEventWidget: t.Optional(t.Array(KeyBindSchema)),
      },
      { additionalProperties: false },
    ),
    aniListScrobblingEnabled: t.Optional(t.Boolean()),
    wantToReadSync: t.Optional(t.Boolean()),
    bookReaderHighlightSlots: t.Array(HighlightSlotSchema),
    socialPreferences: AppUserSocialPreferencesSchema,
    opdsPreferences: AppUserOpdsPreferencesSchema,
    koboSyncPreferences: AppUserKoboSyncPreferencesSchema,
  },
  { additionalProperties: false },
)

export const UserDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    oidcId: t.Optional(t.Union([t.String(), t.Null()])),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    roles: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    token: t.Optional(t.Union([t.String(), t.Null()])),
    refreshToken: t.Optional(t.Union([t.String(), t.Null()])),
    apiKey: t.Optional(t.Union([t.String(), t.Null()])),
    preferences: t.Optional(UserPreferencesDtoSchema),
    ageRestriction: t.Optional(AgeRestrictionDtoSchema),
    kavitaVersion: t.Optional(t.Union([t.String(), t.Null()])),
    identityProvider: t.Optional(IdentityProviderSchema),
    created: t.Optional(t.Date()),
    createdUtc: t.Optional(t.Date()),
    authKeys: t.Optional(t.Union([t.Array(AuthKeyDtoSchema), t.Null()])),
    hasCoverImage: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const UserParamsSchema = t.Object(
  {
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const UserRatingAndReviewDtoSchema = t.Object(
  {
    rating: t.Optional(t.Number({ format: 'float' })),
    review: t.Optional(t.Union([t.String(), t.Null()])),
    hasBeenRated: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const UserReadStatisticsSchema = t.Object(
  {
    totalPagesRead: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalWordsRead: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timeSpentReading: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    lastActiveUtc: t.Optional(t.Union([t.Date(), t.Null()])),
    avgHoursPerWeekSpentReading: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const WritingStyleSchema = t.UnionEnum([0, 1], {
  description: 'Members:\n- `0` — Horizontal\n- `1` — Vertical',
  default: undefined,
})

export const UserReadingProfileDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    kind: t.Optional(ReadingProfileKindSchema),
    deviceIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    seriesIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    libraryIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    readingDirection: ReadingDirectionSchema,
    scalingOption: ScalingOptionSchema,
    pageSplitOption: PageSplitOptionSchema,
    readerMode: ReaderModeSchema,
    autoCloseMenu: t.Boolean(),
    showScreenHints: t.Boolean(),
    emulateBook: t.Boolean(),
    layoutMode: LayoutModeSchema,
    backgroundColor: t.String({ minLength: 1 }),
    swipeToPaginate: t.Boolean(),
    allowAutomaticWebtoonReaderDetection: t.Boolean(),
    widthOverride: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    disableWidthOverride: t.Optional(BreakPointSchema),
    bookReaderMargin: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    bookReaderLineSpacing: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    bookReaderFontSize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    bookReaderFontFamily: t.String({ minLength: 1 }),
    bookReaderTapToPaginate: t.Boolean(),
    bookReaderReadingDirection: ReadingDirectionSchema,
    bookReaderWritingStyle: WritingStyleSchema,
    bookReaderThemeName: t.String({ minLength: 1 }),
    bookReaderLayoutMode: BookPageLayoutModeSchema,
    bookReaderImmersiveMode: t.Boolean(),
    bookReaderDisableBookmarkIcon: t.Boolean(),
    pdfTheme: PdfThemeSchema,
    pdfScrollMode: PdfScrollModeSchema,
    pdfSpreadMode: PdfSpreadModeSchema,
  },
  { additionalProperties: false },
)

export const UserReviewExtendedDtoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    body: t.Optional(t.Union([t.String(), t.Null()])),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    chapterId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    libraryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    rating: t.Optional(t.Number({ format: 'float' })),
    series: t.Optional(SeriesDtoSchema),
    chapter: t.Optional(ChapterDtoSchema),
    createdUtc: t.Optional(t.Date()),
    writers: t.Optional(t.Union([t.Array(PersonDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const UserTokenInfoDtoSchema = t.Object(
  {
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    tokens: t.Optional(t.Union([t.Array(TokenValidityInfoDtoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const YearMonthGroupingDtoSchema = t.Object(
  {
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    month: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const YearMonthGroupingDtoStatCountSchema = t.Object(
  {
    value: t.Optional(YearMonthGroupingDtoSchema),
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)
