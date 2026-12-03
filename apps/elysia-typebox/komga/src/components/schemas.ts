import { t } from 'elysia'

export const AgeRestrictionDtoSchema = t.Object({
  age: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  restriction: t.UnionEnum(['ALLOW_ONLY', 'EXCLUDE'], { default: undefined }),
})

export const AgeRestrictionUpdateDtoSchema = t.Object({
  age: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  restriction: t.UnionEnum(['ALLOW_ONLY', 'EXCLUDE', 'NONE'], { default: undefined }),
})

export const AlternateTitleDtoSchema = t.Object({ label: t.String(), title: t.String() })

export const AlternateTitleUpdateDtoSchema = t.Object({
  label: t.String({ minLength: 1 }),
  title: t.String({ minLength: 1 }),
})

export const ApiKeyDtoSchema = t.Object({
  comment: t.String(),
  createdDate: t.Date(),
  id: t.String(),
  key: t.String(),
  lastModifiedDate: t.Date(),
  userId: t.String(),
})

export const ApiKeyRequestDtoSchema = t.Object({ comment: t.String({ minLength: 1 }) })

export const AuthenticationActivityDtoSchema = t.Object({
  apiKeyComment: t.Optional(t.String()),
  apiKeyId: t.Optional(t.String()),
  dateTime: t.Date(),
  email: t.Optional(t.String()),
  error: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  source: t.Optional(t.String()),
  success: t.Boolean(),
  userAgent: t.Optional(t.String()),
  userId: t.Optional(t.String()),
})

export const AuthorDtoSchema = t.Object({ name: t.String(), role: t.String() })

export const AuthorUpdateDtoSchema = t.Object({
  name: t.String({ minLength: 1 }),
  role: t.String({ minLength: 1 }),
})

export const MediaDtoSchema = t.Object({
  comment: t.String(),
  epubDivinaCompatible: t.Boolean(),
  epubIsKepub: t.Boolean(),
  mediaProfile: t.String(),
  mediaType: t.String(),
  pagesCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  status: t.String(),
})

export const WebLinkDtoSchema = t.Object({ label: t.String(), url: t.String() })

export const NotableEntityDtoSchema = t.Object({ kind: t.String(), name: t.String() })

export const BookMetadataDtoSchema = t.Object({
  authors: t.Array(AuthorDtoSchema),
  authorsLock: t.Boolean(),
  created: t.Date(),
  isbn: t.String(),
  isbnLock: t.Boolean(),
  lastModified: t.Date(),
  links: t.Array(WebLinkDtoSchema),
  linksLock: t.Boolean(),
  notableEntities: t.Array(NotableEntityDtoSchema),
  notableEntitiesLock: t.Boolean(),
  number: t.String(),
  numberLock: t.Boolean(),
  numberSort: t.Number({ format: 'float' }),
  numberSortLock: t.Boolean(),
  releaseDate: t.Optional(t.Date()),
  releaseDateLock: t.Boolean(),
  summary: t.String(),
  summaryLock: t.Boolean(),
  tags: t.Array(t.String(), { uniqueItems: true }),
  tagsLock: t.Boolean(),
  title: t.String(),
  titleLock: t.Boolean(),
})

export const ReadProgressDtoSchema = t.Object({
  completed: t.Boolean(),
  created: t.Date(),
  deviceId: t.String(),
  deviceName: t.String(),
  lastModified: t.Date(),
  page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  readDate: t.Date(),
})

export const BookDtoSchema = t.Object({
  created: t.Date(),
  deleted: t.Boolean(),
  fileHash: t.String(),
  fileLastModified: t.Date(),
  id: t.String(),
  lastModified: t.Date(),
  libraryId: t.String(),
  media: MediaDtoSchema,
  metadata: BookMetadataDtoSchema,
  name: t.String(),
  number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  oneshot: t.Boolean(),
  readProgress: t.Optional(ReadProgressDtoSchema),
  seriesId: t.String(),
  seriesTitle: t.String(),
  size: t.String(),
  sizeBytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  url: t.String(),
})

export const BookImportDtoSchema = t.Object({
  destinationName: t.Optional(t.String()),
  seriesId: t.String(),
  sourceFile: t.String(),
  upgradeBookId: t.Optional(t.String()),
})

export const BookImportBatchDtoSchema = t.Object({
  books: t.Array(BookImportDtoSchema),
  copyMode: t.UnionEnum(['MOVE', 'COPY', 'HARDLINK'], { default: undefined }),
})

export const BookMetadataAggregationDtoSchema = t.Object({
  authors: t.Array(AuthorDtoSchema),
  created: t.Date(),
  lastModified: t.Date(),
  notableEntities: t.Array(NotableEntityDtoSchema),
  releaseDate: t.Optional(t.Date()),
  summary: t.String(),
  summaryNumber: t.String(),
  tags: t.Array(t.String(), { uniqueItems: true }),
})

export const WebLinkUpdateDtoSchema = t.Object({
  label: t.String({ minLength: 1 }),
  url: t.Optional(t.String()),
})

export const NotableEntityUpdateDtoSchema = t.Object({
  kind: t.String({ minLength: 1 }),
  name: t.String({ minLength: 1 }),
})

export const BookMetadataUpdateDtoSchema = t.Object(
  {
    authors: t.Optional(t.Array(AuthorUpdateDtoSchema)),
    authorsLock: t.Optional(t.Boolean()),
    isbn: t.Optional(t.String()),
    isbnLock: t.Optional(t.Boolean()),
    links: t.Optional(t.Array(WebLinkUpdateDtoSchema)),
    linksLock: t.Optional(t.Boolean()),
    notableEntities: t.Optional(t.Array(NotableEntityUpdateDtoSchema)),
    notableEntitiesLock: t.Optional(t.Boolean()),
    number: t.Optional(t.String()),
    numberLock: t.Optional(t.Boolean()),
    numberSort: t.Optional(t.Number({ format: 'float' })),
    numberSortLock: t.Optional(t.Boolean()),
    releaseDate: t.Optional(t.Date()),
    releaseDateLock: t.Optional(t.Boolean()),
    summary: t.Optional(t.String()),
    summaryLock: t.Optional(t.Boolean()),
    tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    tagsLock: t.Optional(t.Boolean()),
    title: t.Optional(t.String()),
    titleLock: t.Optional(t.Boolean()),
  },
  {
    description:
      "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
  },
)

export const SearchOperatorIsSchema = t.Object({ value: t.Unknown() })

export const SearchOperatorIsNotSchema = t.Object({ value: t.Unknown() })

export const SearchOperatorEqualityStringSchema = t.Union([
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionLibraryIdSchema = t.Object({
  libraryId: SearchOperatorEqualityStringSchema,
})

export const SearchConditionReadListIdSchema = t.Object({
  readListId: SearchOperatorEqualityStringSchema,
})

export const SearchConditionSeriesIdSchema = t.Object({
  seriesId: SearchOperatorEqualityStringSchema,
})

export const SearchOperatorBooleanSchema = t.Recursive((Self) => t.Union([Self, Self]))

export const SearchOperatorIsFalseSchema = SearchOperatorBooleanSchema

export const SearchOperatorIsTrueSchema = SearchOperatorBooleanSchema

export const SearchConditionDeletedSchema = t.Object({ deleted: SearchOperatorBooleanSchema })

export const SearchConditionOneShotSchema = t.Object({ oneShot: SearchOperatorBooleanSchema })

export const SearchOperatorBeginsWithSchema = t.Object({ value: t.String() })

export const SearchOperatorDoesNotBeginWithSchema = t.Object({ value: t.String() })

export const SearchOperatorContainsSchema = t.Object({ value: t.String() })

export const SearchOperatorDoesNotContainSchema = t.Object({ value: t.String() })

export const SearchOperatorEndsWithSchema = t.Object({ value: t.String() })

export const SearchOperatorDoesNotEndWithSchema = t.Object({ value: t.String() })

export const SearchOperatorStringSchema = t.Union([
  SearchOperatorBeginsWithSchema,
  SearchOperatorDoesNotBeginWithSchema,
  SearchOperatorContainsSchema,
  SearchOperatorDoesNotContainSchema,
  SearchOperatorEndsWithSchema,
  SearchOperatorDoesNotEndWithSchema,
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionTitleSchema = t.Object({ title: SearchOperatorStringSchema })

export const SearchOperatorBeforeSchema = t.Object({ dateTime: t.Date() })

export const SearchOperatorAfterSchema = t.Object({ dateTime: t.Date() })

export const SearchOperatorIsInTheLastSchema = t.Object({ duration: t.String() })

export const SearchOperatorIsNotInTheLastSchema = t.Object({ duration: t.String() })

export const SearchOperatorDateSchema = t.Recursive((Self) =>
  t.Union([
    SearchOperatorBeforeSchema,
    SearchOperatorAfterSchema,
    SearchOperatorIsInTheLastSchema,
    SearchOperatorIsNotInTheLastSchema,
    Self,
    Self,
  ]),
)

export const SearchOperatorIsNotNullSchema = SearchOperatorDateSchema

export const SearchOperatorIsNullSchema = SearchOperatorDateSchema

export const SearchConditionReleaseDateSchema = t.Object({ releaseDate: SearchOperatorDateSchema })

export const SearchOperatorGreaterThanSchema = t.Object({ value: t.Unknown() })

export const SearchOperatorLessThanSchema = t.Object({ value: t.Unknown() })

const SearchOperatorIsNotNullTModule = t.Module({
  SearchOperatorIsNotNullT: t.Intersect([
    t.Ref('SearchOperatorNumericNullableInteger'),
    t.Ref('SearchOperatorEqualityNullableString'),
  ]),
  SearchOperatorNumericNullableInteger: t.Union([
    SearchOperatorGreaterThanSchema,
    SearchOperatorLessThanSchema,
    t.Ref('SearchOperatorIsNullT'),
    t.Ref('SearchOperatorIsNotNullT'),
    SearchOperatorIsSchema,
    SearchOperatorIsNotSchema,
  ]),
  SearchOperatorIsNullT: t.Intersect([
    t.Ref('SearchOperatorNumericNullableInteger'),
    t.Ref('SearchOperatorEqualityNullableString'),
  ]),
  SearchOperatorEqualityNullableString: t.Union([
    SearchOperatorIsSchema,
    SearchOperatorIsNotSchema,
    t.Ref('SearchOperatorIsNullT'),
    t.Ref('SearchOperatorIsNotNullT'),
  ]),
})

export const SearchOperatorIsNotNullTSchema = SearchOperatorIsNotNullTModule.Import(
  'SearchOperatorIsNotNullT',
)

export const SearchOperatorNumericNullableIntegerSchema = SearchOperatorIsNotNullTModule.Import(
  'SearchOperatorNumericNullableInteger',
)

export const SearchOperatorIsNullTSchema =
  SearchOperatorIsNotNullTModule.Import('SearchOperatorIsNullT')

export const SearchOperatorEqualityNullableStringSchema = SearchOperatorIsNotNullTModule.Import(
  'SearchOperatorEqualityNullableString',
)

export const SearchConditionTagSchema = t.Object({
  tag: SearchOperatorEqualityNullableStringSchema,
})

export const SearchOperatorNumericTFloatSchema = t.Union([
  SearchOperatorGreaterThanSchema,
  SearchOperatorLessThanSchema,
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionNumberSortSchema = t.Object({
  numberSort: SearchOperatorNumericTFloatSchema,
})

export const SearchOperatorEqualityReadStatusSchema = t.Union([
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionReadStatusSchema = t.Object({
  readStatus: SearchOperatorEqualityReadStatusSchema,
})

export const SearchOperatorEqualityStatusSchema = t.Union([
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionMediaStatusSchema = t.Object({
  mediaStatus: SearchOperatorEqualityStatusSchema,
})

export const SearchOperatorEqualityMediaProfileSchema = t.Union([
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionMediaProfileSchema = t.Object({
  mediaProfile: SearchOperatorEqualityMediaProfileSchema,
})

export const SearchOperatorEqualityAuthorMatchSchema = t.Union([
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionAuthorSchema = t.Object({
  author: SearchOperatorEqualityAuthorMatchSchema,
})

export const SearchOperatorEqualityNotableEntityMatchSchema = t.Union([
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionNotableEntitySchema = t.Object({
  notableEntity: SearchOperatorEqualityNotableEntityMatchSchema,
})

export const SearchOperatorEqualityPosterMatchSchema = t.Union([
  SearchOperatorIsSchema,
  SearchOperatorIsNotSchema,
])

export const SearchConditionPosterSchema = t.Object({
  poster: SearchOperatorEqualityPosterMatchSchema,
})

export const SearchConditionBookSchema = t.Recursive((Self) =>
  t.Union([
    t.Object({ anyOf: t.Array(Self) }),
    t.Object({ allOf: t.Array(Self) }),
    SearchConditionLibraryIdSchema,
    SearchConditionReadListIdSchema,
    SearchConditionSeriesIdSchema,
    SearchConditionDeletedSchema,
    SearchConditionOneShotSchema,
    SearchConditionTitleSchema,
    SearchConditionReleaseDateSchema,
    SearchConditionTagSchema,
    SearchConditionNumberSortSchema,
    SearchConditionReadStatusSchema,
    SearchConditionMediaStatusSchema,
    SearchConditionMediaProfileSchema,
    SearchConditionAuthorSchema,
    SearchConditionNotableEntitySchema,
    SearchConditionPosterSchema,
  ]),
)

export const SearchConditionAllOfBookSchema = t.Object({
  allOf: t.Array(SearchConditionBookSchema),
})

export const SearchConditionAnyOfBookSchema = t.Object({
  anyOf: t.Array(SearchConditionBookSchema),
})

export const BookSearchSchema = t.Object({
  condition: t.Optional(SearchConditionBookSchema),
  fullTextSearch: t.Optional(t.String()),
})

export const ClaimStatusSchema = t.Object({ isClaimed: t.Boolean() })

export const ClientSettingDtoSchema = t.Object({
  allowUnauthorized: t.Optional(t.Boolean()),
  value: t.String(),
})

export const ClientSettingGlobalUpdateDtoSchema = t.Object({
  allowUnauthorized: t.Boolean(),
  value: t.String({ minLength: 1 }),
})

export const ClientSettingUserUpdateDtoSchema = t.Object({ value: t.String({ minLength: 1 }) })

export const CollectionCreationDtoSchema = t.Object({
  name: t.String({ minLength: 1 }),
  ordered: t.Boolean(),
  seriesIds: t.Array(t.String(), { minItems: 1 }),
})

export const CollectionDtoSchema = t.Object({
  createdDate: t.Date(),
  filtered: t.Boolean(),
  id: t.String(),
  lastModifiedDate: t.Date(),
  name: t.String(),
  ordered: t.Boolean(),
  seriesIds: t.Array(t.String()),
})

export const CollectionUpdateDtoSchema = t.Object({
  name: t.Optional(t.String()),
  ordered: t.Optional(t.Boolean()),
  seriesIds: t.Optional(t.Array(t.String())),
})

export const PathDtoSchema = t.Object({ name: t.String(), path: t.String(), type: t.String() })

export const DirectoryListingDtoSchema = t.Object({
  directories: t.Array(PathDtoSchema),
  files: t.Array(PathDtoSchema),
  parent: t.Optional(t.String()),
})

export const DirectoryRequestDtoSchema = t.Object({ path: t.String(), showFiles: t.Boolean() })

export const GroupCountDtoSchema = t.Object({
  count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  group: t.String(),
})

export const HistoricalEventDtoSchema = t.Object({
  bookId: t.Optional(t.String()),
  id: t.String(),
  properties: t.Record(t.String(), t.String()),
  seriesId: t.Optional(t.String()),
  timestamp: t.Date(),
  type: t.String(),
})

export const ItemAuthorDtoSchema = t.Object({
  name: t.Optional(t.String({ example: 'gotson', description: "Author's name" })),
  url: t.Optional(
    t.String({
      example: 'https://github.com/gotson',
      description: 'URL of a site owned by the author',
    }),
  ),
})

export const KomgaExtensionDtoSchema = t.Object({
  read: t.Boolean({
    example: false,
    description: 'Whether the current item has been marked read by the current user',
  }),
})

export const ItemDtoSchema = t.Object({
  _komga: t.Optional(KomgaExtensionDtoSchema),
  author: t.Optional(ItemAuthorDtoSchema),
  content_html: t.Optional(
    t.String({ example: '<p>A longer text…</p>', description: 'HTML of the item' }),
  ),
  date_modified: t.Optional(
    t.Date({
      example: '2023-12-15T00:00:00Z',
      description: 'Modification date in RFC 3339 format',
    }),
  ),
  id: t.String({
    example: 'https://komga.org/blog/ebook-drop2',
    description: 'Unique for that item for that feed over time',
  }),
  summary: t.Optional(
    t.String({
      example: 'Version 1.9.0 contains the second feature drop for Ebooks support.',
      description: 'A plain text sentence or two describing the item',
    }),
  ),
  tags: t.Array(t.String(), {
    uniqueItems: true,
    examples: ['upgrade', 'komga'],
    description: 'Tags describing the item',
  }),
  title: t.Optional(t.String({ example: 'eBook drop 2', description: 'Plain text title' })),
  url: t.Optional(
    t.String({
      example: 'https://komga.org/blog/ebook-drop2',
      description: 'URL of the resource described by the item',
    }),
  ),
})

export const JsonFeedDtoSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Latest Komga announcements',
        description: 'Provides more detail on what the feed is about',
      }),
    ),
    home_page_url: t.Optional(
      t.String({
        example: 'https://komga.org/blog',
        description: 'URL of the resource that the feed describes',
      }),
    ),
    items: t.Array(ItemDtoSchema),
    title: t.String({ example: 'Announcements', description: 'Name of the feed' }),
    version: t.String({
      example: 'https://jsonfeed.org/version/1',
      description: 'URL of the version of the format the feed uses',
    }),
  },
  {
    example: {
      version: 'https://jsonfeed.org/version/1',
      title: 'Announcements',
      home_page_url: 'https://komga.org/blog',
      description: 'Latest Komga announcements',
      items: [
        {
          id: 'https://komga.org/blog/ebook-drop2',
          url: 'https://komga.org/blog/ebook-drop2',
          title: 'eBook drop 2',
          summary: 'Version 1.9.0 contains the second feature drop for Ebooks support.',
          content_html: '<p>A longer text…</p>',
          date_modified: '2023-12-15T00:00:00Z',
          author: { name: 'gotson', url: 'https://github.com/gotson' },
          tags: ['upgrade', 'komga'],
          _komga: { read: false },
        },
        {
          id: 'https://komga.org/blog/ebook-support',
          url: 'https://komga.org/blog/ebook-support',
          title: 'eBook support',
          summary: 'Version 1.8.0 is bringing a long awaited feature: proper eBook support!',
          content_html: '<p>A longer text…</p>',
          date_modified: '2023-11-29T00:00:00Z',
          author: { name: 'gotson', url: 'https://github.com/gotson' },
          tags: ['upgrade', 'komga'],
          _komga: { read: true },
        },
      ],
    },
  },
)

export const LibraryCreationDtoSchema = t.Object({
  analyzeDimensions: t.Boolean(),
  convertToCbz: t.Boolean(),
  emptyTrashAfterScan: t.Boolean(),
  hashFiles: t.Boolean(),
  hashKoreader: t.Boolean(),
  hashPages: t.Boolean(),
  importBarcodeIsbn: t.Boolean(),
  importComicInfoBook: t.Boolean(),
  importComicInfoCollection: t.Boolean(),
  importComicInfoReadList: t.Boolean(),
  importComicInfoSeries: t.Boolean(),
  importComicInfoSeriesAppendVolume: t.Boolean(),
  importEpubBook: t.Boolean(),
  importEpubSeries: t.Boolean(),
  importLocalArtwork: t.Boolean(),
  importMylarSeries: t.Boolean(),
  name: t.String({ minLength: 1 }),
  oneshotsDirectory: t.Optional(t.String()),
  repairExtensions: t.Boolean(),
  root: t.String({ minLength: 1 }),
  scanCbx: t.Boolean(),
  scanDirectoryExclusions: t.Array(t.String(), { uniqueItems: true }),
  scanEpub: t.Boolean(),
  scanForceModifiedTime: t.Boolean(),
  scanInterval: t.UnionEnum(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY'], {
    default: undefined,
  }),
  scanOnStartup: t.Boolean(),
  scanPdf: t.Boolean(),
  seriesCover: t.UnionEnum(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST'], {
    default: undefined,
  }),
})

export const LibraryDtoSchema = t.Object({
  analyzeDimensions: t.Boolean(),
  convertToCbz: t.Boolean(),
  emptyTrashAfterScan: t.Boolean(),
  hashFiles: t.Boolean(),
  hashKoreader: t.Boolean(),
  hashPages: t.Boolean(),
  id: t.String(),
  importBarcodeIsbn: t.Boolean(),
  importComicInfoBook: t.Boolean(),
  importComicInfoCollection: t.Boolean(),
  importComicInfoReadList: t.Boolean(),
  importComicInfoSeries: t.Boolean(),
  importComicInfoSeriesAppendVolume: t.Boolean(),
  importEpubBook: t.Boolean(),
  importEpubSeries: t.Boolean(),
  importLocalArtwork: t.Boolean(),
  importMylarSeries: t.Boolean(),
  name: t.String(),
  oneshotsDirectory: t.Optional(t.String()),
  repairExtensions: t.Boolean(),
  root: t.String(),
  scanCbx: t.Boolean(),
  scanDirectoryExclusions: t.Array(t.String(), { uniqueItems: true }),
  scanEpub: t.Boolean(),
  scanForceModifiedTime: t.Boolean(),
  scanInterval: t.UnionEnum(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY'], {
    default: undefined,
  }),
  scanOnStartup: t.Boolean(),
  scanPdf: t.Boolean(),
  seriesCover: t.UnionEnum(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST'], {
    default: undefined,
  }),
  unavailable: t.Boolean(),
})

export const LibraryUpdateDtoSchema = t.Object(
  {
    analyzeDimensions: t.Optional(t.Boolean()),
    convertToCbz: t.Optional(t.Boolean()),
    emptyTrashAfterScan: t.Optional(t.Boolean()),
    hashFiles: t.Optional(t.Boolean()),
    hashKoreader: t.Optional(t.Boolean()),
    hashPages: t.Optional(t.Boolean()),
    importBarcodeIsbn: t.Optional(t.Boolean()),
    importComicInfoBook: t.Optional(t.Boolean()),
    importComicInfoCollection: t.Optional(t.Boolean()),
    importComicInfoReadList: t.Optional(t.Boolean()),
    importComicInfoSeries: t.Optional(t.Boolean()),
    importComicInfoSeriesAppendVolume: t.Optional(t.Boolean()),
    importEpubBook: t.Optional(t.Boolean()),
    importEpubSeries: t.Optional(t.Boolean()),
    importLocalArtwork: t.Optional(t.Boolean()),
    importMylarSeries: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    oneshotsDirectory: t.Optional(t.String()),
    repairExtensions: t.Optional(t.Boolean()),
    root: t.Optional(t.String()),
    scanCbx: t.Optional(t.Boolean()),
    scanDirectoryExclusions: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    scanEpub: t.Optional(t.Boolean()),
    scanForceModifiedTime: t.Optional(t.Boolean()),
    scanInterval: t.Optional(
      t.UnionEnum(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY'], {
        default: undefined,
      }),
    ),
    scanOnStartup: t.Optional(t.Boolean()),
    scanPdf: t.Optional(t.Boolean()),
    seriesCover: t.Optional(
      t.UnionEnum(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST'], {
        default: undefined,
      }),
    ),
  },
  { description: "Fields to update. You can omit fields you don't want to update." },
)

export const LocationSchema = t.Object({
  fragments: t.Array(t.String()),
  position: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  progression: t.Optional(t.Number({ format: 'float' })),
  totalProgression: t.Optional(t.Number({ format: 'float' })),
})

export const MediaTypeSchema = t.Object({
  charset: t.Optional(t.String()),
  concrete: t.Optional(t.Boolean()),
  parameters: t.Optional(t.Record(t.String(), t.String())),
  qualityValue: t.Optional(t.Number({ format: 'double' })),
  subtype: t.Optional(t.String()),
  subtypeSuffix: t.Optional(t.String()),
  type: t.Optional(t.String()),
  wildcardSubtype: t.Optional(t.Boolean()),
  wildcardType: t.Optional(t.Boolean()),
})

export const OAuth2ClientDtoSchema = t.Object({ name: t.String(), registrationId: t.String() })

export const SortObjectSchema = t.Object({
  empty: t.Optional(t.Boolean()),
  sorted: t.Optional(t.Boolean()),
  unsorted: t.Optional(t.Boolean()),
})

export const PageableObjectSchema = t.Object({
  offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  pageNumber: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  paged: t.Optional(t.Boolean()),
  sort: t.Optional(SortObjectSchema),
  unpaged: t.Optional(t.Boolean()),
})

export const PageAuthenticationActivityDtoSchema = t.Object({
  content: t.Optional(t.Array(AuthenticationActivityDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageAuthorDtoSchema = t.Object({
  content: t.Optional(t.Array(AuthorDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageBookDtoSchema = t.Object({
  content: t.Optional(t.Array(BookDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageCollectionDtoSchema = t.Object({
  content: t.Optional(t.Array(CollectionDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageDtoSchema = t.Object({
  fileName: t.String(),
  height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  mediaType: t.String(),
  number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.String(),
  sizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageHashCreationDtoSchema = t.Object({
  action: t.UnionEnum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'], { default: undefined }),
  hash: t.String({ minLength: 1 }),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageHashKnownDtoSchema = t.Object({
  action: t.UnionEnum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'], { default: undefined }),
  created: t.Date(),
  deleteCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  hash: t.String(),
  lastModified: t.Date(),
  matchCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageHashMatchDtoSchema = t.Object({
  bookId: t.String(),
  fileName: t.String(),
  fileSize: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mediaType: t.String(),
  pageNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  url: t.String(),
})

export const PageHashUnknownDtoSchema = t.Object({
  hash: t.String(),
  matchCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PageHistoricalEventDtoSchema = t.Object({
  content: t.Optional(t.Array(HistoricalEventDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageIntegerSchema = t.Object({
  content: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PagePageHashKnownDtoSchema = t.Object({
  content: t.Optional(t.Array(PageHashKnownDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PagePageHashMatchDtoSchema = t.Object({
  content: t.Optional(t.Array(PageHashMatchDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PagePageHashUnknownDtoSchema = t.Object({
  content: t.Optional(t.Array(PageHashUnknownDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ReadListDtoSchema = t.Object({
  bookIds: t.Array(t.String()),
  createdDate: t.Date(),
  filtered: t.Boolean(),
  id: t.String(),
  lastModifiedDate: t.Date(),
  name: t.String(),
  ordered: t.Boolean(),
  summary: t.String(),
})

export const PageReadListDtoSchema = t.Object({
  content: t.Optional(t.Array(ReadListDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageResponseNotableEntityDtoSchema = t.Object(
  {
    content: t.Array(NotableEntityDtoSchema, {
      description: 'List of items contained in the current page',
    }),
    first: t.Boolean({
      example: true,
      description: 'Indicates if the current page is the first page',
    }),
    last: t.Boolean({
      example: false,
      description: 'Indicates if the current page is the last page',
    }),
    page: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Zero-based page index (0..N)',
    }),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20,
      description: 'Number of items requested per page',
    }),
    totalElements: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 105,
      description: 'Total number of elements across all pages',
    }),
    totalPages: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 6,
      description: 'Total number of calculated pages',
    }),
  },
  { description: 'Paginated API response container' },
)

export const PageResponseStringSchema = t.Object(
  {
    content: t.Array(t.String(), { description: 'List of items contained in the current page' }),
    first: t.Boolean({
      example: true,
      description: 'Indicates if the current page is the first page',
    }),
    last: t.Boolean({
      example: false,
      description: 'Indicates if the current page is the last page',
    }),
    page: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Zero-based page index (0..N)',
    }),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20,
      description: 'Number of items requested per page',
    }),
    totalElements: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 105,
      description: 'Total number of elements across all pages',
    }),
    totalPages: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 6,
      description: 'Total number of calculated pages',
    }),
  },
  { description: 'Paginated API response container' },
)

export const SeriesMetadataDtoSchema = t.Object({
  ageRating: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ageRatingLock: t.Boolean(),
  alternateTitles: t.Array(AlternateTitleDtoSchema),
  alternateTitlesLock: t.Boolean(),
  created: t.Date(),
  genres: t.Array(t.String(), { uniqueItems: true }),
  genresLock: t.Boolean(),
  language: t.String(),
  languageLock: t.Boolean(),
  lastModified: t.Date(),
  links: t.Array(WebLinkDtoSchema),
  linksLock: t.Boolean(),
  publisher: t.String(),
  publisherLock: t.Boolean(),
  readingDirection: t.String(),
  readingDirectionLock: t.Boolean(),
  sharingLabels: t.Array(t.String(), { uniqueItems: true }),
  sharingLabelsLock: t.Boolean(),
  status: t.String(),
  statusLock: t.Boolean(),
  summary: t.String(),
  summaryLock: t.Boolean(),
  tags: t.Array(t.String(), { uniqueItems: true }),
  tagsLock: t.Boolean(),
  title: t.String(),
  titleLock: t.Boolean(),
  titleSort: t.String(),
  titleSortLock: t.Boolean(),
  totalBookCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  totalBookCountLock: t.Boolean(),
})

export const SeriesDtoSchema = t.Object({
  booksCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksInProgressCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksMetadata: BookMetadataAggregationDtoSchema,
  booksReadCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksUnreadCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  created: t.Date(),
  deleted: t.Boolean(),
  fileLastModified: t.Date(),
  id: t.String(),
  lastModified: t.Date(),
  libraryId: t.String(),
  metadata: SeriesMetadataDtoSchema,
  name: t.String(),
  oneshot: t.Boolean(),
  url: t.String(),
})

export const PageSeriesDtoSchema = t.Object({
  content: t.Optional(t.Array(SeriesDtoSchema)),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PageStringSchema = t.Object({
  content: t.Optional(t.Array(t.String())),
  empty: t.Optional(t.Boolean()),
  first: t.Optional(t.Boolean()),
  last: t.Optional(t.Boolean()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  numberOfElements: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  pageable: t.Optional(PageableObjectSchema),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  sort: t.Optional(SortObjectSchema),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PasswordUpdateDtoSchema = t.Object({ password: t.String({ minLength: 1 }) })

export const R2DeviceSchema = t.Object({ id: t.String(), name: t.String() })

export const TextSchema = t.Object({
  after: t.Optional(t.String()),
  before: t.Optional(t.String()),
  highlight: t.Optional(t.String()),
})

export const R2LocatorSchema = t.Object({
  href: t.String(),
  koboSpan: t.Optional(t.String()),
  locations: t.Optional(LocationSchema),
  text: t.Optional(TextSchema),
  title: t.Optional(t.String()),
  type: t.String(),
})

export const R2PositionsSchema = t.Object({
  positions: t.Array(R2LocatorSchema),
  total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const R2ProgressionSchema = t.Object({
  device: R2DeviceSchema,
  locator: R2LocatorSchema,
  modified: t.Date(),
})

export const ReadListCreationDtoSchema = t.Object({
  bookIds: t.Array(t.String(), { minItems: 1 }),
  name: t.String({ minLength: 1 }),
  ordered: t.Boolean(),
  summary: t.String(),
})

export const ReadListMatchDtoSchema = t.Object({ errorCode: t.String(), name: t.String() })

export const ReadListRequestBookDtoSchema = t.Object({
  number: t.String(),
  series: t.Array(t.String(), { uniqueItems: true }),
})

export const ReadListRequestBookMatchBookDtoSchema = t.Object({
  bookId: t.String(),
  number: t.String(),
  title: t.String(),
})

export const ReadListRequestBookMatchSeriesDtoSchema = t.Object({
  releaseDate: t.Optional(t.Date()),
  seriesId: t.String(),
  title: t.String(),
})

export const ReadListRequestBookMatchDtoSchema = t.Object({
  books: t.Array(ReadListRequestBookMatchBookDtoSchema),
  series: ReadListRequestBookMatchSeriesDtoSchema,
})

export const ReadListRequestBookMatchesDtoSchema = t.Object({
  matches: t.Array(ReadListRequestBookMatchDtoSchema),
  request: ReadListRequestBookDtoSchema,
})

export const ReadListRequestMatchDtoSchema = t.Object({
  errorCode: t.String(),
  readListMatch: ReadListMatchDtoSchema,
  requests: t.Array(ReadListRequestBookMatchesDtoSchema),
})

export const ReadListUpdateDtoSchema = t.Object({
  bookIds: t.Optional(t.Array(t.String())),
  name: t.Optional(t.String()),
  ordered: t.Optional(t.Boolean()),
  summary: t.Optional(t.String()),
})

export const ReadProgressUpdateDtoSchema = t.Object(
  {
    completed: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  {
    description:
      'page can be omitted if completed is set to true. completed can be omitted, and will be set accordingly depending on the page passed and the total number of pages in the book.',
  },
)

export const ReleaseDtoSchema = t.Object({
  description: t.String(),
  latest: t.Boolean(),
  preRelease: t.Boolean(),
  releaseDate: t.Date(),
  url: t.String(),
  version: t.String(),
})

export const ScanRequestDtoSchema = t.Object({ path: t.String() })

export const SearchConditionAgeRatingSchema = t.Object({
  ageRating: SearchOperatorNumericNullableIntegerSchema,
})

export const SearchConditionCollectionIdSchema = t.Object({
  collectionId: SearchOperatorEqualityStringSchema,
})

export const SearchConditionCompleteSchema = t.Object({ complete: SearchOperatorBooleanSchema })

export const SearchConditionTitleSortSchema = t.Object({ titleSort: SearchOperatorStringSchema })

export const SearchConditionSharingLabelSchema = t.Object({
  sharingLabel: SearchOperatorEqualityNullableStringSchema,
})

export const SearchConditionPublisherSchema = t.Object({
  publisher: SearchOperatorEqualityStringSchema,
})

export const SearchConditionLanguageSchema = t.Object({
  language: SearchOperatorEqualityStringSchema,
})

export const SearchConditionGenreSchema = t.Object({
  genre: SearchOperatorEqualityNullableStringSchema,
})

export const SearchConditionSeriesStatusSchema = t.Object({
  seriesStatus: SearchOperatorEqualityStatusSchema,
})

export const SearchConditionSeriesSchema = t.Recursive((Self) =>
  t.Union([
    t.Object({ anyOf: t.Array(Self) }),
    t.Object({ allOf: t.Array(Self) }),
    SearchConditionLibraryIdSchema,
    SearchConditionCollectionIdSchema,
    SearchConditionDeletedSchema,
    SearchConditionCompleteSchema,
    SearchConditionOneShotSchema,
    SearchConditionTitleSchema,
    SearchConditionTitleSortSchema,
    SearchConditionReleaseDateSchema,
    SearchConditionTagSchema,
    SearchConditionSharingLabelSchema,
    SearchConditionPublisherSchema,
    SearchConditionLanguageSchema,
    SearchConditionGenreSchema,
    SearchConditionAgeRatingSchema,
    SearchConditionReadStatusSchema,
    SearchConditionSeriesStatusSchema,
    SearchConditionAuthorSchema,
    SearchConditionNotableEntitySchema,
  ]),
)

export const SearchConditionAnyOfSeriesSchema = t.Object({
  anyOf: t.Array(SearchConditionSeriesSchema),
})

export const SearchConditionAllOfSeriesSchema = t.Object({
  allOf: t.Array(SearchConditionSeriesSchema),
})

export const SeriesMetadataUpdateDtoSchema = t.Object(
  {
    ageRating: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ageRatingLock: t.Optional(t.Boolean()),
    alternateTitles: t.Optional(t.Array(AlternateTitleUpdateDtoSchema)),
    alternateTitlesLock: t.Optional(t.Boolean()),
    genres: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    genresLock: t.Optional(t.Boolean()),
    language: t.Optional(t.String()),
    languageLock: t.Optional(t.Boolean()),
    links: t.Optional(t.Array(WebLinkUpdateDtoSchema)),
    linksLock: t.Optional(t.Boolean()),
    publisher: t.Optional(t.String()),
    publisherLock: t.Optional(t.Boolean()),
    readingDirection: t.Optional(
      t.UnionEnum(['LEFT_TO_RIGHT', 'RIGHT_TO_LEFT', 'VERTICAL', 'WEBTOON'], {
        default: undefined,
      }),
    ),
    readingDirectionLock: t.Optional(t.Boolean()),
    sharingLabels: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    sharingLabelsLock: t.Optional(t.Boolean()),
    status: t.Optional(
      t.UnionEnum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'], { default: undefined }),
    ),
    statusLock: t.Optional(t.Boolean()),
    summary: t.Optional(t.String()),
    summaryLock: t.Optional(t.Boolean()),
    tags: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    tagsLock: t.Optional(t.Boolean()),
    title: t.Optional(t.String()),
    titleLock: t.Optional(t.Boolean()),
    titleSort: t.Optional(t.String()),
    titleSortLock: t.Optional(t.Boolean()),
    totalBookCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalBookCountLock: t.Optional(t.Boolean()),
  },
  {
    description:
      "Metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
  },
)

export const SeriesSearchSchema = t.Object({
  condition: t.Optional(SearchConditionSeriesSchema),
  fullTextSearch: t.Optional(t.String()),
})

export const SettingMultiSourceIntegerSchema = t.Object({
  configurationSource: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  databaseSource: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  effectiveValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const SettingMultiSourceStringSchema = t.Object({
  configurationSource: t.Optional(t.String()),
  databaseSource: t.Optional(t.String()),
  effectiveValue: t.Optional(t.String()),
})

export const SettingsDtoSchema = t.Object({
  deleteEmptyCollections: t.Optional(t.Boolean()),
  deleteEmptyReadLists: t.Optional(t.Boolean()),
  kepubifyPath: t.Optional(SettingMultiSourceStringSchema),
  koboPort: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  koboProxy: t.Optional(t.Boolean()),
  maxUploadFileSizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  nextUiAsDefault: t.Optional(t.Boolean()),
  rememberMeDurationDays: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  serverContextPath: t.Optional(SettingMultiSourceStringSchema),
  serverPort: t.Optional(SettingMultiSourceIntegerSchema),
  taskPoolSize: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  thumbnailSize: t.Optional(
    t.UnionEnum(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE'], { default: undefined }),
  ),
})

export const SettingsUpdateDtoSchema = t.Object(
  {
    deleteEmptyCollections: t.Optional(t.Boolean()),
    deleteEmptyReadLists: t.Optional(t.Boolean()),
    kepubifyPath: t.Optional(
      t.String({ description: 'Will be removed in a future version', deprecated: true }),
    ),
    koboPort: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 65535 })),
    koboProxy: t.Optional(t.Boolean()),
    nextUiAsDefault: t.Optional(t.Boolean()),
    rememberMeDurationDays: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    renewRememberMeKey: t.Optional(t.Boolean()),
    serverContextPath: t.Optional(t.String({ pattern: '^/[\\w-/]*[a-zA-Z0-9]$' })),
    serverPort: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 65535 })),
    taskPoolSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    thumbnailSize: t.Optional(
      t.UnionEnum(['DEFAULT', 'MEDIUM', 'LARGE', 'XLARGE'], { default: undefined }),
    ),
  },
  { description: "Fields to update. You can omit fields you don't want to update." },
)

export const SharedLibrariesUpdateDtoSchema = t.Object({
  all: t.Boolean(),
  libraryIds: t.Array(t.String(), { uniqueItems: true }),
})

export const StreamingResponseBodySchema = t.Unknown()

export const TachiyomiReadProgressDtoSchema = t.Object({
  booksCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksInProgressCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksReadCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksUnreadCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  lastReadContinuousIndex: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
})

export const TachiyomiReadProgressUpdateDtoSchema = t.Object({
  lastBookRead: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const TachiyomiReadProgressUpdateV2DtoSchema = t.Object({
  lastBookNumberSortRead: t.Number({ format: 'float' }),
})

export const TachiyomiReadProgressV2DtoSchema = t.Object({
  booksCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksInProgressCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksReadCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  booksUnreadCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  lastReadContinuousNumberSort: t.Number({ format: 'float' }),
  maxNumberSort: t.Number({ format: 'float' }),
})

export const ThumbnailBookDtoSchema = t.Object({
  bookId: t.String(),
  fileSize: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  id: t.String(),
  mediaType: t.String(),
  selected: t.Boolean(),
  type: t.String(),
  width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ThumbnailReadListDtoSchema = t.Object({
  fileSize: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  id: t.String(),
  mediaType: t.String(),
  readListId: t.String(),
  selected: t.Boolean(),
  type: t.String(),
  width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ThumbnailSeriesCollectionDtoSchema = t.Object({
  collectionId: t.String(),
  fileSize: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  id: t.String(),
  mediaType: t.String(),
  selected: t.Boolean(),
  type: t.String(),
  width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ThumbnailSeriesDtoSchema = t.Object({
  fileSize: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  id: t.String(),
  mediaType: t.String(),
  selected: t.Boolean(),
  seriesId: t.String(),
  type: t.String(),
  width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const TransientBookDtoSchema = t.Object({
  comment: t.String(),
  fileLastModified: t.Date(),
  files: t.Array(t.String()),
  id: t.String(),
  mediaType: t.String(),
  name: t.String(),
  number: t.Optional(t.Number({ format: 'float' })),
  pages: t.Array(PageDtoSchema),
  seriesId: t.Optional(t.String()),
  size: t.String(),
  sizeBytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  status: t.String(),
  url: t.String(),
})

export const UserCreationDtoSchema = t.Object({
  ageRestriction: t.Optional(AgeRestrictionUpdateDtoSchema),
  email: t.String(),
  labelsAllow: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  labelsExclude: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  password: t.String({ minLength: 1 }),
  roles: t.Array(t.String()),
  sharedLibraries: t.Optional(SharedLibrariesUpdateDtoSchema),
})

export const UserDtoSchema = t.Object({
  ageRestriction: t.Optional(AgeRestrictionDtoSchema),
  email: t.String(),
  id: t.String(),
  labelsAllow: t.Array(t.String(), { uniqueItems: true }),
  labelsExclude: t.Array(t.String(), { uniqueItems: true }),
  roles: t.Array(t.String(), { uniqueItems: true }),
  sharedAllLibraries: t.Boolean(),
  sharedLibrariesIds: t.Array(t.String(), { uniqueItems: true }),
})

export const UserUpdateDtoSchema = t.Object({
  ageRestriction: t.Optional(AgeRestrictionUpdateDtoSchema),
  labelsAllow: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  labelsExclude: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  roles: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  sharedLibraries: t.Optional(SharedLibrariesUpdateDtoSchema),
})

export const ViolationSchema = t.Object({
  fieldName: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const ValidationErrorResponseSchema = t.Object({ violations: t.Array(ViolationSchema) })

export const WPLinkDtoSchema = t.Object({
  height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  href: t.Optional(t.String()),
  properties: t.Record(t.String(), t.Record(t.String(), t.Unknown())),
  rel: t.Optional(t.String()),
  templated: t.Optional(t.Boolean()),
  title: t.Optional(t.String()),
  type: t.Optional(t.String()),
  width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const WPContributorDtoSchema = t.Object({
  links: t.Array(WPLinkDtoSchema),
  name: t.String(),
  position: t.Optional(t.Number({ format: 'float' })),
})

export const WPBelongsToDtoSchema = t.Object({
  collection: t.Array(WPContributorDtoSchema),
  series: t.Array(WPContributorDtoSchema),
})

export const WPMetadataDtoSchema = t.Object({
  artist: t.Array(t.String()),
  author: t.Array(t.String()),
  belongsTo: t.Optional(WPBelongsToDtoSchema),
  colorist: t.Array(t.String()),
  conformsTo: t.Optional(t.String()),
  contributor: t.Array(t.String()),
  description: t.Optional(t.String()),
  editor: t.Array(t.String()),
  identifier: t.Optional(t.String()),
  illustrator: t.Array(t.String()),
  inker: t.Array(t.String()),
  language: t.Optional(t.String()),
  letterer: t.Array(t.String()),
  modified: t.Optional(t.Date()),
  numberOfPages: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  penciler: t.Array(t.String()),
  published: t.Optional(t.Date()),
  publisher: t.Array(t.String()),
  readingProgression: t.Optional(
    t.UnionEnum(['rtl', 'ltr', 'ttb', 'btt', 'auto'], { default: undefined }),
  ),
  rendition: t.Record(t.String(), t.Unknown()),
  sortAs: t.Optional(t.String()),
  subject: t.Array(t.String()),
  subtitle: t.Optional(t.String()),
  title: t.String(),
  translator: t.Array(t.String()),
  type: t.Optional(t.String()),
})

export const WPPublicationDtoSchema = t.Object({
  context: t.Optional(t.String()),
  images: t.Array(WPLinkDtoSchema),
  landmarks: t.Array(WPLinkDtoSchema),
  links: t.Array(WPLinkDtoSchema),
  metadata: WPMetadataDtoSchema,
  pageList: t.Array(WPLinkDtoSchema),
  readingOrder: t.Array(WPLinkDtoSchema),
  resources: t.Array(WPLinkDtoSchema),
  toc: t.Array(WPLinkDtoSchema),
})
