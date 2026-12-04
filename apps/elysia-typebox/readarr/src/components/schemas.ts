import { t } from 'elysia'
import { SeriesBookLink } from './links'

export const MonitorTypesSchema = t.UnionEnum(
  ['all', 'future', 'missing', 'existing', 'latest', 'first', 'none', 'unknown'],
  { default: undefined },
)

export const AddAuthorOptionsSchema = t.Object(
  {
    monitor: t.Optional(MonitorTypesSchema),
    booksToMonitor: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    monitored: t.Optional(t.Boolean()),
    searchForMissingBooks: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const BookAddTypeSchema = t.UnionEnum(['automatic', 'manual'], { default: undefined })

export const AddBookOptionsSchema = t.Object(
  { addType: t.Optional(BookAddTypeSchema), searchForNewBook: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const AllowFingerprintingSchema = t.UnionEnum(['never', 'newFiles', 'allFiles'], {
  default: undefined,
})

export const ApiInfoResourceSchema = t.Object(
  {
    current: t.Optional(t.Union([t.String(), t.Null()])),
    deprecated: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const ApplyTagsSchema = t.UnionEnum(['add', 'remove', 'replace'], { default: undefined })

export const AuthenticationRequiredTypeSchema = t.UnionEnum(
  ['enabled', 'disabledForLocalAddresses'],
  { default: undefined },
)

export const AuthenticationTypeSchema = t.UnionEnum(['none', 'basic', 'forms', 'external'], {
  default: undefined,
})

export const NewItemMonitorTypesSchema = t.UnionEnum(['all', 'none', 'new'], { default: undefined })

export const AuthorStatusTypeSchema = t.UnionEnum(['continuing', 'ended'], { default: undefined })

export const MediaCoverTypesSchema = t.UnionEnum(
  [
    'unknown',
    'poster',
    'banner',
    'fanart',
    'screenshot',
    'headshot',
    'cover',
    'disc',
    'logo',
    'clearlogo',
  ],
  { default: undefined },
)

export const MediaCoverSchema = t.Object(
  {
    url: t.Optional(t.Union([t.String(), t.Null()])),
    coverType: t.Optional(MediaCoverTypesSchema),
    extension: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    remoteUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LinksSchema = t.Object(
  {
    url: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RatingsSchema = t.Object(
  {
    votes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    value: t.Optional(t.Number({ format: 'double' })),
    popularity: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  },
  { additionalProperties: false },
)

export const AuthorMetadataSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    foreignAuthorId: t.Optional(t.Union([t.String(), t.Null()])),
    titleSlug: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    sortName: t.Optional(t.Union([t.String(), t.Null()])),
    nameLastFirst: t.Optional(t.Union([t.String(), t.Null()])),
    sortNameLastFirst: t.Optional(t.Union([t.String(), t.Null()])),
    aliases: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
    gender: t.Optional(t.Union([t.String(), t.Null()])),
    hometown: t.Optional(t.Union([t.String(), t.Null()])),
    born: t.Optional(t.Union([t.Date(), t.Null()])),
    died: t.Optional(t.Union([t.Date(), t.Null()])),
    status: t.Optional(AuthorStatusTypeSchema),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ratings: t.Optional(RatingsSchema),
  },
  { additionalProperties: false },
)

export const AuthorMetadataLazyLoadedSchema = t.Object(
  {
    value: t.Optional(AuthorMetadataSchema),
    isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const ICustomFormatSpecificationSchema = t.Object(
  {
    order: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    infoLink: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    implementationName: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    negate: t.Optional(t.Boolean()),
    required: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CustomFormatSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    includeCustomFormatWhenRenaming: t.Optional(t.Boolean()),
    specifications: t.Optional(t.Union([t.Array(ICustomFormatSpecificationSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProfileFormatItemSchema = t.Object(
  {
    format: t.Optional(CustomFormatSchema),
    score: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const QualitySchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const QualityProfileQualityItemSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      quality: t.Optional(QualitySchema),
      items: t.Optional(t.Union([t.Array(Self), t.Null()])),
      allowed: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const QualityProfileSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    upgradeAllowed: t.Optional(t.Boolean()),
    cutoff: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cutoffFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    formatItems: t.Optional(t.Union([t.Array(ProfileFormatItemSchema), t.Null()])),
    items: t.Optional(t.Union([t.Array(QualityProfileQualityItemSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const QualityProfileLazyLoadedSchema = t.Object(
  {
    value: t.Optional(QualityProfileSchema),
    isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const MetadataProfileSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    minPopularity: t.Optional(t.Number({ format: 'double' })),
    skipMissingDate: t.Optional(t.Boolean()),
    skipMissingIsbn: t.Optional(t.Boolean()),
    skipPartsAndSets: t.Optional(t.Boolean()),
    skipSeriesSecondary: t.Optional(t.Boolean()),
    allowedLanguages: t.Optional(t.Union([t.String(), t.Null()])),
    minPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ignored: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const MetadataProfileLazyLoadedSchema = t.Object(
  {
    value: t.Optional(MetadataProfileSchema),
    isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const RevisionSchema = t.Object(
  {
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    real: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isRepack: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const QualityModelSchema = t.Object(
  { quality: t.Optional(QualitySchema), revision: t.Optional(RevisionSchema) },
  { additionalProperties: false },
)

export const IndexerFlagsSchema = t.UnionEnum(
  ['freeleech', 'halfleech', 'doubleUpload', 'internal', 'scene', 'freeleech75', 'freeleech25'],
  { default: undefined },
)

export const MediaInfoModelSchema = t.Object(
  {
    audioFormat: t.Optional(t.Union([t.String(), t.Null()])),
    audioBitrate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioBits: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioSampleRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

const SeriesListLazyLoadedModule = t.Module({
  SeriesListLazyLoaded: t.Object(
    {
      value: t.ReadonlyOptional(t.Union([t.Array(t.Ref('Series'), { readOnly: true }), t.Null()])),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  Series: t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      foreignSeriesId: t.Optional(t.Union([t.String(), t.Null()])),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      numbered: t.Optional(t.Boolean()),
      workCount: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      primaryWorkCount: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      linkItems: t.Optional(t.Ref('SeriesBookLinkListLazyLoaded')),
      books: t.Optional(t.Ref('BookListLazyLoaded')),
      foreignAuthorId: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
  SeriesLazyLoaded: t.Object(
    {
      value: t.Optional(t.Ref('Series')),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  SeriesBookLink: t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      position: t.Optional(t.Union([t.String(), t.Null()])),
      seriesPosition: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      seriesId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      bookId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      isPrimary: t.Optional(t.Boolean()),
      series: t.Optional(t.Ref('SeriesLazyLoaded')),
      book: t.Optional(t.Ref('BookLazyLoaded')),
    },
    { additionalProperties: false },
  ),
  SeriesBookLinkListLazyLoaded: t.Object(
    {
      value: t.ReadonlyOptional(
        t.Union([t.Array(t.Ref('SeriesBookLink'), { readOnly: true }), t.Null()]),
      ),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  EditionLazyLoaded: t.Object(
    {
      value: t.Optional(t.Ref('Edition')),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  BookFile: t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      path: t.Optional(t.Union([t.String(), t.Null()])),
      size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      modified: t.Optional(t.Date()),
      dateAdded: t.Optional(t.Date()),
      originalFilePath: t.Optional(t.Union([t.String(), t.Null()])),
      sceneName: t.Optional(t.Union([t.String(), t.Null()])),
      releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
      quality: t.Optional(QualityModelSchema),
      indexerFlags: t.Optional(IndexerFlagsSchema),
      mediaInfo: t.Optional(MediaInfoModelSchema),
      editionId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      calibreId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      part: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      author: t.Optional(t.Ref('AuthorLazyLoaded')),
      edition: t.Optional(t.Ref('EditionLazyLoaded')),
      partCount: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    },
    { additionalProperties: false },
  ),
  BookFileListLazyLoaded: t.Object(
    {
      value: t.ReadonlyOptional(
        t.Union([t.Array(t.Ref('BookFile'), { readOnly: true }), t.Null()]),
      ),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  BookLazyLoaded: t.Object(
    {
      value: t.Optional(t.Ref('Book')),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  Edition: t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      bookId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      foreignEditionId: t.Optional(t.Union([t.String(), t.Null()])),
      titleSlug: t.Optional(t.Union([t.String(), t.Null()])),
      isbn13: t.Optional(t.Union([t.String(), t.Null()])),
      asin: t.Optional(t.Union([t.String(), t.Null()])),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      language: t.Optional(t.Union([t.String(), t.Null()])),
      overview: t.Optional(t.Union([t.String(), t.Null()])),
      format: t.Optional(t.Union([t.String(), t.Null()])),
      isEbook: t.Optional(t.Boolean()),
      disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
      publisher: t.Optional(t.Union([t.String(), t.Null()])),
      pageCount: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
      images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
      links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
      ratings: t.Optional(RatingsSchema),
      monitored: t.Optional(t.Boolean()),
      manualAdd: t.Optional(t.Boolean()),
      book: t.Optional(t.Ref('BookLazyLoaded')),
      bookFiles: t.Optional(t.Ref('BookFileListLazyLoaded')),
    },
    { additionalProperties: false },
  ),
  EditionListLazyLoaded: t.Object(
    {
      value: t.ReadonlyOptional(t.Union([t.Array(t.Ref('Edition'), { readOnly: true }), t.Null()])),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  AuthorLazyLoaded: t.Object(
    {
      value: t.Optional(t.Ref('Author')),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  Book: t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      authorMetadataId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      foreignBookId: t.Optional(t.Union([t.String(), t.Null()])),
      foreignEditionId: t.Optional(t.Union([t.String(), t.Null()])),
      titleSlug: t.Optional(t.Union([t.String(), t.Null()])),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
      links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
      genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      relatedBooks: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
          t.Null(),
        ]),
      ),
      ratings: t.Optional(RatingsSchema),
      lastSearchTime: t.Optional(t.Union([t.Date(), t.Null()])),
      cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
      monitored: t.Optional(t.Boolean()),
      anyEditionOk: t.Optional(t.Boolean()),
      lastInfoSync: t.Optional(t.Union([t.Date(), t.Null()])),
      added: t.Optional(t.Date()),
      addOptions: t.Optional(AddBookOptionsSchema),
      authorMetadata: t.Optional(AuthorMetadataLazyLoadedSchema),
      author: t.Optional(t.Ref('AuthorLazyLoaded')),
      editions: t.Optional(t.Ref('EditionListLazyLoaded')),
      bookFiles: t.Optional(t.Ref('BookFileListLazyLoaded')),
      seriesLinks: t.Optional(t.Ref('SeriesBookLinkListLazyLoaded')),
    },
    { additionalProperties: false },
  ),
  BookListLazyLoaded: t.Object(
    {
      value: t.ReadonlyOptional(t.Union([t.Array(t.Ref('Book'), { readOnly: true }), t.Null()])),
      isLoaded: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    },
    { additionalProperties: false },
  ),
  Author: t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      authorMetadataId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      cleanName: t.Optional(t.Union([t.String(), t.Null()])),
      monitored: t.Optional(t.Boolean()),
      monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
      lastInfoSync: t.Optional(t.Union([t.Date(), t.Null()])),
      path: t.Optional(t.Union([t.String(), t.Null()])),
      rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
      added: t.Optional(t.Date()),
      qualityProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      metadataProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      addOptions: t.Optional(AddAuthorOptionsSchema),
      metadata: t.Optional(AuthorMetadataLazyLoadedSchema),
      qualityProfile: t.Optional(QualityProfileLazyLoadedSchema),
      metadataProfile: t.Optional(MetadataProfileLazyLoadedSchema),
      books: t.Optional(t.Ref('BookListLazyLoaded')),
      series: t.Optional(t.Ref('SeriesListLazyLoaded')),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      foreignAuthorId: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
})

export const SeriesListLazyLoadedSchema = SeriesListLazyLoadedModule.Import('SeriesListLazyLoaded')

export const SeriesSchema = SeriesListLazyLoadedModule.Import('Series')

export const SeriesLazyLoadedSchema = SeriesListLazyLoadedModule.Import('SeriesLazyLoaded')

export const SeriesBookLinkSchema = SeriesListLazyLoadedModule.Import('SeriesBookLink')

export const SeriesBookLinkListLazyLoadedSchema = SeriesListLazyLoadedModule.Import(
  'SeriesBookLinkListLazyLoaded',
)

export const EditionLazyLoadedSchema = SeriesListLazyLoadedModule.Import('EditionLazyLoaded')

export const BookFileSchema = SeriesListLazyLoadedModule.Import('BookFile')

export const BookFileListLazyLoadedSchema =
  SeriesListLazyLoadedModule.Import('BookFileListLazyLoaded')

export const BookLazyLoadedSchema = SeriesListLazyLoadedModule.Import('BookLazyLoaded')

export const EditionSchema = SeriesListLazyLoadedModule.Import('Edition')

export const EditionListLazyLoadedSchema =
  SeriesListLazyLoadedModule.Import('EditionListLazyLoaded')

export const AuthorLazyLoadedSchema = SeriesListLazyLoadedModule.Import('AuthorLazyLoaded')

export const BookSchema = SeriesListLazyLoadedModule.Import('Book')

export const BookListLazyLoadedSchema = SeriesListLazyLoadedModule.Import('BookListLazyLoaded')

export const AuthorSchema = SeriesListLazyLoadedModule.Import('Author')

export const AuthorEditorResourceSchema = t.Object(
  {
    authorIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    metadataProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    moveFiles: t.Optional(t.Boolean()),
    deleteFiles: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const AuthorStatisticsResourceSchema = t.Object(
  {
    bookFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    availableBookCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalBookCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sizeOnDisk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    percentOfBooks: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  },
  { additionalProperties: false },
)

export const AuthorResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorMetadataId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(AuthorStatusTypeSchema),
    ended: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    authorName: t.Optional(t.Union([t.String(), t.Null()])),
    authorNameLastFirst: t.Optional(t.Union([t.String(), t.Null()])),
    foreignAuthorId: t.Optional(t.Union([t.String(), t.Null()])),
    titleSlug: t.Optional(t.Union([t.String(), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
    nextBook: t.Optional(BookSchema),
    lastBook: t.Optional(BookSchema),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    remotePoster: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    metadataProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    monitored: t.Optional(t.Boolean()),
    monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    folder: t.Optional(t.Union([t.String(), t.Null()])),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    cleanName: t.Optional(t.Union([t.String(), t.Null()])),
    sortName: t.Optional(t.Union([t.String(), t.Null()])),
    sortNameLastFirst: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    added: t.Optional(t.Date()),
    addOptions: t.Optional(AddAuthorOptionsSchema),
    ratings: t.Optional(RatingsSchema),
    statistics: t.Optional(AuthorStatisticsResourceSchema),
  },
  { additionalProperties: false },
)

export const AuthorTitleInfoSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    titleWithoutYear: t.Optional(t.Union([t.String(), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const BackupTypeSchema = t.UnionEnum(['scheduled', 'manual', 'update'], {
  default: undefined,
})

export const BackupResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(BackupTypeSchema),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    time: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const BlocklistBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SelectOptionSchema = t.Object(
  {
    value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hint: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FieldSchema = t.Object(
  {
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    unit: t.Optional(t.Union([t.String(), t.Null()])),
    helpText: t.Optional(t.Union([t.String(), t.Null()])),
    helpTextWarning: t.Optional(t.Union([t.String(), t.Null()])),
    helpLink: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Unknown()),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    advanced: t.Optional(t.Boolean()),
    selectOptions: t.Optional(t.Union([t.Array(SelectOptionSchema), t.Null()])),
    selectOptionsProviderAction: t.Optional(t.Union([t.String(), t.Null()])),
    section: t.Optional(t.Union([t.String(), t.Null()])),
    hidden: t.Optional(t.Union([t.String(), t.Null()])),
    placeholder: t.Optional(t.Union([t.String(), t.Null()])),
    isFloat: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CustomFormatSpecificationSchemaSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      negate: t.Optional(t.Boolean()),
      required: t.Optional(t.Boolean()),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const CustomFormatResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    includeCustomFormatWhenRenaming: t.Optional(t.Union([t.Boolean(), t.Null()])),
    specifications: t.Optional(t.Union([t.Array(CustomFormatSpecificationSchemaSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadProtocolSchema = t.UnionEnum(['unknown', 'usenet', 'torrent'], {
  default: undefined,
})

export const BlocklistResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bookIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    sourceTitle: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    date: t.Optional(t.Date()),
    protocol: t.Optional(DownloadProtocolSchema),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    author: t.Optional(AuthorResourceSchema),
  },
  { additionalProperties: false },
)

export const SortDirectionSchema = t.UnionEnum(['default', 'ascending', 'descending'], {
  default: undefined,
})

export const BlocklistResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(BlocklistResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BookEditorResourceSchema = t.Object(
  {
    bookIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    deleteFiles: t.Optional(t.Union([t.Boolean(), t.Null()])),
    addImportListExclusion: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BookFileListResourceSchema = t.Object(
  {
    bookFileIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    quality: t.Optional(QualityModelSchema),
  },
  { additionalProperties: false },
)

export const MediaInfoResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    audioChannels: t.Optional(t.Number({ format: 'double' })),
    audioBitRate: t.Optional(t.Union([t.String(), t.Null()])),
    audioCodec: t.Optional(t.Union([t.String(), t.Null()])),
    audioBits: t.Optional(t.Union([t.String(), t.Null()])),
    audioSampleRate: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const IsoCountrySchema = t.Object(
  {
    twoLetterCode: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ParsedTrackInfoSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
    authors: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    authorTitle: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    bookTitle: t.Optional(t.Union([t.String(), t.Null()])),
    seriesTitle: t.Optional(t.Union([t.String(), t.Null()])),
    seriesIndex: t.Optional(t.Union([t.String(), t.Null()])),
    isbn: t.Optional(t.Union([t.String(), t.Null()])),
    asin: t.Optional(t.Union([t.String(), t.Null()])),
    goodreadsId: t.Optional(t.Union([t.String(), t.Null()])),
    authorMBId: t.Optional(t.Union([t.String(), t.Null()])),
    bookMBId: t.Optional(t.Union([t.String(), t.Null()])),
    releaseMBId: t.Optional(t.Union([t.String(), t.Null()])),
    recordingMBId: t.Optional(t.Union([t.String(), t.Null()])),
    trackMBId: t.Optional(t.Union([t.String(), t.Null()])),
    discNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    discCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    country: t.Optional(IsoCountrySchema),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    publisher: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    source: t.Optional(t.Union([t.String(), t.Null()])),
    catalogNumber: t.Optional(t.Union([t.String(), t.Null()])),
    disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.String()),
    quality: t.Optional(QualityModelSchema),
    mediaInfo: t.Optional(MediaInfoModelSchema),
    trackNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    language: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BookFileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bookId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    dateAdded: t.Optional(t.Date()),
    quality: t.Optional(QualityModelSchema),
    qualityWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexerFlags: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mediaInfo: t.Optional(MediaInfoResourceSchema),
    qualityCutoffNotMet: t.Optional(t.Boolean()),
    audioTags: t.Optional(ParsedTrackInfoSchema),
  },
  { additionalProperties: false },
)

export const BookStatisticsResourceSchema = t.Object(
  {
    bookFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bookCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalBookCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sizeOnDisk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    percentOfBooks: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  },
  { additionalProperties: false },
)

export const EditionResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bookId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    foreignEditionId: t.Optional(t.Union([t.String(), t.Null()])),
    titleSlug: t.Optional(t.Union([t.String(), t.Null()])),
    isbn13: t.Optional(t.Union([t.String(), t.Null()])),
    asin: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    language: t.Optional(t.Union([t.String(), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    format: t.Optional(t.Union([t.String(), t.Null()])),
    isEbook: t.Optional(t.Boolean()),
    disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
    publisher: t.Optional(t.Union([t.String(), t.Null()])),
    pageCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
    ratings: t.Optional(RatingsSchema),
    monitored: t.Optional(t.Boolean()),
    manualAdd: t.Optional(t.Boolean()),
    remoteCover: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BookResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    authorTitle: t.Optional(t.Union([t.String(), t.Null()])),
    seriesTitle: t.Optional(t.Union([t.String(), t.Null()])),
    disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    authorId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    foreignBookId: t.Optional(t.Union([t.String(), t.Null()])),
    foreignEditionId: t.Optional(t.Union([t.String(), t.Null()])),
    titleSlug: t.Optional(t.Union([t.String(), t.Null()])),
    monitored: t.Optional(t.Boolean()),
    anyEditionOk: t.Optional(t.Boolean()),
    ratings: t.Optional(RatingsSchema),
    releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
    pageCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    author: t.Optional(AuthorResourceSchema),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
    statistics: t.Optional(BookStatisticsResourceSchema),
    added: t.Optional(t.Union([t.Date(), t.Null()])),
    addOptions: t.Optional(AddBookOptionsSchema),
    remoteCover: t.Optional(t.Union([t.String(), t.Null()])),
    lastSearchTime: t.Optional(t.Union([t.Date(), t.Null()])),
    editions: t.Optional(t.Union([t.Array(EditionResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BookResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(BookResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BooksMonitoredResourceSchema = t.Object(
  {
    bookIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const BookshelfAuthorResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    books: t.Optional(t.Union([t.Array(BookResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MonitoringOptionsSchema = t.Object(
  {
    monitor: t.Optional(MonitorTypesSchema),
    booksToMonitor: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    monitored: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const BookshelfResourceSchema = t.Object(
  {
    authors: t.Optional(t.Union([t.Array(BookshelfAuthorResourceSchema), t.Null()])),
    monitoringOptions: t.Optional(MonitoringOptionsSchema),
    monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
  },
  { additionalProperties: false },
)

export const CertificateValidationTypeSchema = t.UnionEnum(
  ['enabled', 'disabledForLocalAddresses', 'disabled'],
  { default: undefined },
)

export const CommandTriggerSchema = t.UnionEnum(['unspecified', 'manual', 'scheduled'], {
  default: undefined,
})

export const CommandSchema = t.Object(
  {
    sendUpdatesToClient: t.Optional(t.Boolean()),
    updateScheduledTask: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    completionMessage: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    requiresDiskAccess: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isExclusive: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isTypeExclusive: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isLongRunning: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    lastExecutionTime: t.Optional(t.Union([t.Date(), t.Null()])),
    lastStartTime: t.Optional(t.Union([t.Date(), t.Null()])),
    trigger: t.Optional(CommandTriggerSchema),
    suppressMessages: t.Optional(t.Boolean()),
    clientUserAgent: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CommandPrioritySchema = t.UnionEnum(['normal', 'high', 'low'], { default: undefined })

export const CommandStatusSchema = t.UnionEnum(
  ['queued', 'started', 'completed', 'failed', 'aborted', 'cancelled', 'orphaned'],
  { default: undefined },
)

export const CommandResultSchema = t.UnionEnum(['unknown', 'successful', 'unsuccessful'], {
  default: undefined,
})

export const CommandResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    commandName: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    body: t.Optional(CommandSchema),
    priority: t.Optional(CommandPrioritySchema),
    status: t.Optional(CommandStatusSchema),
    result: t.Optional(CommandResultSchema),
    queued: t.Optional(t.Date()),
    started: t.Optional(t.Union([t.Date(), t.Null()])),
    ended: t.Optional(t.Union([t.Date(), t.Null()])),
    duration: t.Optional(t.Union([t.String(), t.Null()])),
    exception: t.Optional(t.Union([t.String(), t.Null()])),
    trigger: t.Optional(CommandTriggerSchema),
    clientUserAgent: t.Optional(t.Union([t.String(), t.Null()])),
    stateChangeTime: t.Optional(t.Union([t.Date(), t.Null()])),
    sendUpdatesToClient: t.Optional(t.Boolean()),
    updateScheduledTask: t.Optional(t.Boolean()),
    lastExecutionTime: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomFilterResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    filters: t.Optional(t.Union([t.Array(t.Record(t.String(), t.Unknown())), t.Null()])),
  },
  { additionalProperties: false },
)

export const DatabaseTypeSchema = t.UnionEnum(['sqLite', 'postgreSQL'], { default: undefined })

export const DelayProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enableUsenet: t.Optional(t.Boolean()),
    enableTorrent: t.Optional(t.Boolean()),
    preferredProtocol: t.Optional(DownloadProtocolSchema),
    usenetDelay: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    torrentDelay: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bypassIfHighestQuality: t.Optional(t.Boolean()),
    bypassIfAboveCustomFormatScore: t.Optional(t.Boolean()),
    minimumCustomFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DevelopmentConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    metadataSource: t.Optional(t.Union([t.String(), t.Null()])),
    consoleLogLevel: t.Optional(t.Union([t.String(), t.Null()])),
    logSql: t.Optional(t.Boolean()),
    logRotate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    filterSentryEvents: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const DiskSpaceResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    freeSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const DownloadClientBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    enable: t.Optional(t.Union([t.Boolean(), t.Null()])),
    priority: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    removeCompletedDownloads: t.Optional(t.Union([t.Boolean(), t.Null()])),
    removeFailedDownloads: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadClientConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    downloadClientWorkingFolders: t.Optional(t.Union([t.String(), t.Null()])),
    enableCompletedDownloadHandling: t.Optional(t.Boolean()),
    autoRedownloadFailed: t.Optional(t.Boolean()),
    autoRedownloadFailedFromInteractiveSearch: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ProviderMessageTypeSchema = t.UnionEnum(['info', 'warning', 'error'], {
  default: undefined,
})

export const ProviderMessageSchema = t.Object(
  {
    message: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(ProviderMessageTypeSchema),
  },
  { additionalProperties: false },
)

export const DownloadClientResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enable: t.Optional(t.Boolean()),
      protocol: t.Optional(DownloadProtocolSchema),
      priority: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      removeCompletedDownloads: t.Optional(t.Boolean()),
      removeFailedDownloads: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const EntityHistoryEventTypeSchema = t.UnionEnum(
  [
    'unknown',
    'grabbed',
    'bookFileImported',
    'downloadFailed',
    'bookFileDeleted',
    'bookFileRenamed',
    'bookImportIncomplete',
    'downloadImported',
    'bookFileRetagged',
    'downloadIgnored',
  ],
  { default: undefined },
)

export const FileDateTypeSchema = t.UnionEnum(['none', 'bookReleaseDate'], { default: undefined })

export const HealthCheckResultSchema = t.UnionEnum(['ok', 'notice', 'warning', 'error'], {
  default: undefined,
})

export const HealthResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    source: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(HealthCheckResultSchema),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    wikiUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const HistoryResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bookId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sourceTitle: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    qualityCutoffNotMet: t.Optional(t.Boolean()),
    date: t.Optional(t.Date()),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    eventType: t.Optional(EntityHistoryEventTypeSchema),
    data: t.Optional(t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()])),
    book: t.Optional(BookResourceSchema),
    author: t.Optional(AuthorResourceSchema),
  },
  { additionalProperties: false },
)

export const HistoryResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(HistoryResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateMechanismSchema = t.UnionEnum(
  ['builtIn', 'script', 'external', 'apt', 'docker'],
  { default: undefined },
)

export const ProxyTypeSchema = t.UnionEnum(['http', 'socks4', 'socks5'], { default: undefined })

export const HostConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bindAddress: t.Optional(t.Union([t.String(), t.Null()])),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sslPort: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enableSsl: t.Optional(t.Boolean()),
    launchBrowser: t.Optional(t.Boolean()),
    authenticationMethod: t.Optional(AuthenticationTypeSchema),
    authenticationRequired: t.Optional(AuthenticationRequiredTypeSchema),
    analyticsEnabled: t.Optional(t.Boolean()),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
    passwordConfirmation: t.Optional(t.Union([t.String(), t.Null()])),
    logLevel: t.Optional(t.Union([t.String(), t.Null()])),
    consoleLogLevel: t.Optional(t.Union([t.String(), t.Null()])),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    apiKey: t.Optional(t.Union([t.String(), t.Null()])),
    sslCertPath: t.Optional(t.Union([t.String(), t.Null()])),
    sslCertPassword: t.Optional(t.Union([t.String(), t.Null()])),
    urlBase: t.Optional(t.Union([t.String(), t.Null()])),
    instanceName: t.Optional(t.Union([t.String(), t.Null()])),
    applicationUrl: t.Optional(t.Union([t.String(), t.Null()])),
    updateAutomatically: t.Optional(t.Boolean()),
    updateMechanism: t.Optional(UpdateMechanismSchema),
    updateScriptPath: t.Optional(t.Union([t.String(), t.Null()])),
    proxyEnabled: t.Optional(t.Boolean()),
    proxyType: t.Optional(ProxyTypeSchema),
    proxyHostname: t.Optional(t.Union([t.String(), t.Null()])),
    proxyPort: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    proxyUsername: t.Optional(t.Union([t.String(), t.Null()])),
    proxyPassword: t.Optional(t.Union([t.String(), t.Null()])),
    proxyBypassFilter: t.Optional(t.Union([t.String(), t.Null()])),
    proxyBypassLocalAddresses: t.Optional(t.Boolean()),
    certificateValidation: t.Optional(CertificateValidationTypeSchema),
    backupFolder: t.Optional(t.Union([t.String(), t.Null()])),
    backupInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    backupRetention: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trustCgnatIpAddresses: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ImportListBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    enableAutomaticAdd: t.Optional(t.Union([t.Boolean(), t.Null()])),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    metadataProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ImportListExclusionResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    foreignId: t.Optional(t.Union([t.String(), t.Null()])),
    authorName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ImportListMonitorTypeSchema = t.UnionEnum(['none', 'specificBook', 'entireAuthor'], {
  default: undefined,
})

export const ImportListTypeSchema = t.UnionEnum(['program', 'goodreads', 'other'], {
  default: undefined,
})

export const ImportListResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enableAutomaticAdd: t.Optional(t.Boolean()),
      shouldMonitor: t.Optional(ImportListMonitorTypeSchema),
      shouldMonitorExisting: t.Optional(t.Boolean()),
      shouldSearch: t.Optional(t.Boolean()),
      rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
      monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
      qualityProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      metadataProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      listType: t.Optional(ImportListTypeSchema),
      listOrder: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      minRefreshInterval: t.Optional(t.String()),
    },
    { additionalProperties: false },
  ),
)

export const IndexerBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    enableRss: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableAutomaticSearch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableInteractiveSearch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    priority: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const IndexerConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minimumAge: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maximumSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    retention: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rssSyncInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const IndexerFlagResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nameLower: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const IndexerResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enableRss: t.Optional(t.Boolean()),
      enableAutomaticSearch: t.Optional(t.Boolean()),
      enableInteractiveSearch: t.Optional(t.Boolean()),
      supportsRss: t.Optional(t.Boolean()),
      supportsSearch: t.Optional(t.Boolean()),
      protocol: t.Optional(DownloadProtocolSchema),
      priority: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      downloadClientId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    },
    { additionalProperties: false },
  ),
)

export const LanguageResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nameLower: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogFileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filename: t.Optional(t.Union([t.String(), t.Null()])),
    lastWriteTime: t.Optional(t.Date()),
    contentsUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    time: t.Optional(t.Date()),
    exception: t.Optional(t.Union([t.String(), t.Null()])),
    exceptionType: t.Optional(t.Union([t.String(), t.Null()])),
    level: t.Optional(t.Union([t.String(), t.Null()])),
    logger: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(LogResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const RejectionTypeSchema = t.UnionEnum(['permanent', 'temporary'], { default: undefined })

export const RejectionSchema = t.Object(
  { reason: t.Optional(t.Union([t.String(), t.Null()])), type: t.Optional(RejectionTypeSchema) },
  { additionalProperties: false },
)

export const ManualImportResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    author: t.Optional(AuthorResourceSchema),
    book: t.Optional(BookResourceSchema),
    foreignEditionId: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    qualityWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rejections: t.Optional(t.Union([t.Array(RejectionSchema), t.Null()])),
    audioTags: t.Optional(ParsedTrackInfoSchema),
    additionalFile: t.Optional(t.Boolean()),
    replaceExistingFiles: t.Optional(t.Boolean()),
    disableReleaseSwitching: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ManualImportUpdateResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    authorId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    foreignEditionId: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    additionalFile: t.Optional(t.Boolean()),
    replaceExistingFiles: t.Optional(t.Boolean()),
    disableReleaseSwitching: t.Optional(t.Boolean()),
    rejections: t.Optional(t.Union([t.Array(RejectionSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProperDownloadTypesSchema = t.UnionEnum(
  ['preferAndUpgrade', 'doNotUpgrade', 'doNotPrefer'],
  { default: undefined },
)

export const RescanAfterRefreshTypeSchema = t.UnionEnum(['always', 'afterManual', 'never'], {
  default: undefined,
})

export const MediaManagementConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    autoUnmonitorPreviouslyDownloadedBooks: t.Optional(t.Boolean()),
    recycleBin: t.Optional(t.Union([t.String(), t.Null()])),
    recycleBinCleanupDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadPropersAndRepacks: t.Optional(ProperDownloadTypesSchema),
    createEmptyAuthorFolders: t.Optional(t.Boolean()),
    deleteEmptyFolders: t.Optional(t.Boolean()),
    fileDate: t.Optional(FileDateTypeSchema),
    watchLibraryForChanges: t.Optional(t.Boolean()),
    rescanAfterRefresh: t.Optional(RescanAfterRefreshTypeSchema),
    allowFingerprinting: t.Optional(AllowFingerprintingSchema),
    setPermissionsLinux: t.Optional(t.Boolean()),
    chmodFolder: t.Optional(t.Union([t.String(), t.Null()])),
    chownGroup: t.Optional(t.Union([t.String(), t.Null()])),
    skipFreeSpaceCheckWhenImporting: t.Optional(t.Boolean()),
    minimumFreeSpaceWhenImporting: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    copyUsingHardlinks: t.Optional(t.Boolean()),
    importExtraFiles: t.Optional(t.Boolean()),
    extraFileExtensions: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MetadataProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    minPopularity: t.Optional(t.Number({ format: 'double' })),
    skipMissingDate: t.Optional(t.Boolean()),
    skipMissingIsbn: t.Optional(t.Boolean()),
    skipPartsAndSets: t.Optional(t.Boolean()),
    skipSeriesSecondary: t.Optional(t.Boolean()),
    allowedLanguages: t.Optional(t.Union([t.String(), t.Null()])),
    minPages: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ignored: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const WriteAudioTagsTypeSchema = t.UnionEnum(['no', 'newFiles', 'allFiles', 'sync'], {
  default: undefined,
})

export const WriteBookTagsTypeSchema = t.UnionEnum(['newFiles', 'allFiles', 'sync'], {
  default: undefined,
})

export const MetadataProviderConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    writeAudioTags: t.Optional(WriteAudioTagsTypeSchema),
    scrubAudioTags: t.Optional(t.Boolean()),
    writeBookTags: t.Optional(WriteBookTagsTypeSchema),
    updateCovers: t.Optional(t.Boolean()),
    embedMetadata: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MetadataResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enable: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const NamingConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    renameBooks: t.Optional(t.Boolean()),
    replaceIllegalCharacters: t.Optional(t.Boolean()),
    colonReplacementFormat: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    standardBookFormat: t.Optional(t.Union([t.String(), t.Null()])),
    authorFolderFormat: t.Optional(t.Union([t.String(), t.Null()])),
    includeAuthorName: t.Optional(t.Boolean()),
    includeBookTitle: t.Optional(t.Boolean()),
    includeQuality: t.Optional(t.Boolean()),
    replaceSpaces: t.Optional(t.Boolean()),
    separator: t.Optional(t.Union([t.String(), t.Null()])),
    numberStyle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NotificationResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      link: t.Optional(t.Union([t.String(), t.Null()])),
      onGrab: t.Optional(t.Boolean()),
      onReleaseImport: t.Optional(t.Boolean()),
      onUpgrade: t.Optional(t.Boolean()),
      onRename: t.Optional(t.Boolean()),
      onAuthorAdded: t.Optional(t.Boolean()),
      onAuthorDelete: t.Optional(t.Boolean()),
      onBookDelete: t.Optional(t.Boolean()),
      onBookFileDelete: t.Optional(t.Boolean()),
      onBookFileDeleteForUpgrade: t.Optional(t.Boolean()),
      onHealthIssue: t.Optional(t.Boolean()),
      onDownloadFailure: t.Optional(t.Boolean()),
      onImportFailure: t.Optional(t.Boolean()),
      onBookRetag: t.Optional(t.Boolean()),
      onApplicationUpdate: t.Optional(t.Boolean()),
      supportsOnGrab: t.Optional(t.Boolean()),
      supportsOnReleaseImport: t.Optional(t.Boolean()),
      supportsOnUpgrade: t.Optional(t.Boolean()),
      supportsOnRename: t.Optional(t.Boolean()),
      supportsOnAuthorAdded: t.Optional(t.Boolean()),
      supportsOnAuthorDelete: t.Optional(t.Boolean()),
      supportsOnBookDelete: t.Optional(t.Boolean()),
      supportsOnBookFileDelete: t.Optional(t.Boolean()),
      supportsOnBookFileDeleteForUpgrade: t.Optional(t.Boolean()),
      supportsOnHealthIssue: t.Optional(t.Boolean()),
      includeHealthWarnings: t.Optional(t.Boolean()),
      supportsOnDownloadFailure: t.Optional(t.Boolean()),
      supportsOnImportFailure: t.Optional(t.Boolean()),
      supportsOnBookRetag: t.Optional(t.Boolean()),
      supportsOnApplicationUpdate: t.Optional(t.Boolean()),
      testCommand: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const ParsedBookInfoSchema = t.Object(
  {
    bookTitle: t.Optional(t.Union([t.String(), t.Null()])),
    authorName: t.Optional(t.Union([t.String(), t.Null()])),
    authorTitleInfo: t.Optional(AuthorTitleInfoSchema),
    quality: t.Optional(QualityModelSchema),
    releaseDate: t.Optional(t.Union([t.String(), t.Null()])),
    discography: t.Optional(t.Boolean()),
    discographyStart: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    discographyEnd: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
    releaseVersion: t.Optional(t.Union([t.String(), t.Null()])),
    releaseTitle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ParseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    parsedBookInfo: t.Optional(ParsedBookInfoSchema),
    author: t.Optional(AuthorResourceSchema),
    books: t.Optional(t.Union([t.Array(BookResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const PingResourceSchema = t.Object(
  { status: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const ProfileFormatItemResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    format: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    score: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const QualityDefinitionResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    quality: t.Optional(QualitySchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    maxSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const QualityProfileQualityItemResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      quality: t.Optional(QualitySchema),
      items: t.Optional(t.Union([t.Array(Self), t.Null()])),
      allowed: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const QualityProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    upgradeAllowed: t.Optional(t.Boolean()),
    cutoff: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    items: t.Optional(t.Union([t.Array(QualityProfileQualityItemResourceSchema), t.Null()])),
    minFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cutoffFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    formatItems: t.Optional(t.Union([t.Array(ProfileFormatItemResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TrackedDownloadStatusSchema = t.UnionEnum(['ok', 'warning', 'error'], {
  default: undefined,
})

export const TrackedDownloadStateSchema = t.UnionEnum(
  [
    'downloading',
    'downloadFailed',
    'downloadFailedPending',
    'importPending',
    'importing',
    'importFailed',
    'imported',
    'ignored',
  ],
  { default: undefined },
)

export const TrackedDownloadStatusMessageSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    messages: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    author: t.Optional(AuthorResourceSchema),
    book: t.Optional(BookResourceSchema),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    size: t.Optional(t.Number({ format: 'double' })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    sizeleft: t.Optional(t.Number({ format: 'double' })),
    timeleft: t.Optional(t.Union([t.String(), t.Null()])),
    estimatedCompletionTime: t.Optional(t.Union([t.Date(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    trackedDownloadStatus: t.Optional(TrackedDownloadStatusSchema),
    trackedDownloadState: t.Optional(TrackedDownloadStateSchema),
    statusMessages: t.Optional(t.Union([t.Array(TrackedDownloadStatusMessageSchema), t.Null()])),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    protocol: t.Optional(DownloadProtocolSchema),
    downloadClient: t.Optional(t.Union([t.String(), t.Null()])),
    downloadClientHasPostImportCategory: t.Optional(t.Boolean()),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    outputPath: t.Optional(t.Union([t.String(), t.Null()])),
    downloadForced: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const QueueResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(QueueResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueStatusResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    unknownCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    errors: t.Optional(t.Boolean()),
    warnings: t.Optional(t.Boolean()),
    unknownErrors: t.Optional(t.Boolean()),
    unknownWarnings: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ReleaseProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enabled: t.Optional(t.Boolean()),
    required: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ignored: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ReleaseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    guid: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    qualityWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    age: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ageHours: t.Optional(t.Number({ format: 'double' })),
    ageMinutes: t.Optional(t.Number({ format: 'double' })),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    subGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    discography: t.Optional(t.Boolean()),
    sceneSource: t.Optional(t.Boolean()),
    airDate: t.Optional(t.Union([t.String(), t.Null()])),
    authorName: t.Optional(t.Union([t.String(), t.Null()])),
    bookTitle: t.Optional(t.Union([t.String(), t.Null()])),
    approved: t.Optional(t.Boolean()),
    temporarilyRejected: t.Optional(t.Boolean()),
    rejected: t.Optional(t.Boolean()),
    rejections: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    publishDate: t.Optional(t.Date()),
    commentUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    infoUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadAllowed: t.Optional(t.Boolean()),
    releaseWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    magnetUrl: t.Optional(t.Union([t.String(), t.Null()])),
    infoHash: t.Optional(t.Union([t.String(), t.Null()])),
    seeders: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    leechers: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    protocol: t.Optional(DownloadProtocolSchema),
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    authorId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    bookId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    downloadClientId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    downloadClient: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RemotePathMappingResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    host: t.Optional(t.Union([t.String(), t.Null()])),
    remotePath: t.Optional(t.Union([t.String(), t.Null()])),
    localPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RenameBookResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bookId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bookFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    existingPath: t.Optional(t.Union([t.String(), t.Null()])),
    newPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagDifferenceSchema = t.Object(
  {
    field: t.Optional(t.Union([t.String(), t.Null()])),
    oldValue: t.Optional(t.Union([t.String(), t.Null()])),
    newValue: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RetagBookResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    authorId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bookId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    trackNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    bookFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    changes: t.Optional(t.Union([t.Array(TagDifferenceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const RootFolderResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    defaultMetadataProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    defaultQualityProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    defaultMonitorOption: t.Optional(MonitorTypesSchema),
    defaultNewItemMonitorOption: t.Optional(NewItemMonitorTypesSchema),
    defaultTags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    isCalibreLibrary: t.Optional(t.Boolean()),
    host: t.Optional(t.Union([t.String(), t.Null()])),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    urlBase: t.Optional(t.Union([t.String(), t.Null()])),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
    library: t.Optional(t.Union([t.String(), t.Null()])),
    outputFormat: t.Optional(t.Union([t.String(), t.Null()])),
    outputProfile: t.Optional(t.Union([t.String(), t.Null()])),
    useSsl: t.Optional(t.Boolean()),
    accessible: t.Optional(t.Boolean()),
    freeSpace: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    totalSpace: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const RuntimeModeSchema = t.UnionEnum(['console', 'service', 'tray'], { default: undefined })

export const SeriesBookLinkResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    position: t.Optional(t.Union([t.String(), t.Null()])),
    seriesPosition: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    seriesId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bookId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const SeriesResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    links: t.Optional(t.Union([t.Array(SeriesBookLinkResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const SystemResourceSchema = t.Object(
  {
    appName: t.Optional(t.Union([t.String(), t.Null()])),
    instanceName: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Union([t.String(), t.Null()])),
    buildTime: t.Optional(t.Date()),
    isDebug: t.Optional(t.Boolean()),
    isProduction: t.Optional(t.Boolean()),
    isAdmin: t.Optional(t.Boolean()),
    isUserInteractive: t.Optional(t.Boolean()),
    startupPath: t.Optional(t.Union([t.String(), t.Null()])),
    appData: t.Optional(t.Union([t.String(), t.Null()])),
    osName: t.Optional(t.Union([t.String(), t.Null()])),
    osVersion: t.Optional(t.Union([t.String(), t.Null()])),
    isNetCore: t.Optional(t.Boolean()),
    isLinux: t.Optional(t.Boolean()),
    isOsx: t.Optional(t.Boolean()),
    isWindows: t.Optional(t.Boolean()),
    isDocker: t.Optional(t.Boolean()),
    mode: t.Optional(RuntimeModeSchema),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    databaseType: t.Optional(DatabaseTypeSchema),
    databaseVersion: t.Optional(t.Union([t.String(), t.Null()])),
    authentication: t.Optional(AuthenticationTypeSchema),
    migrationVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    urlBase: t.Optional(t.Union([t.String(), t.Null()])),
    runtimeVersion: t.Optional(t.Union([t.String(), t.Null()])),
    runtimeName: t.Optional(t.Union([t.String(), t.Null()])),
    startTime: t.Optional(t.Date()),
    packageVersion: t.Optional(t.Union([t.String(), t.Null()])),
    packageAuthor: t.Optional(t.Union([t.String(), t.Null()])),
    packageUpdateMechanism: t.Optional(UpdateMechanismSchema),
    packageUpdateMechanismMessage: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagDetailsResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    delayProfileIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    importListIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    notificationIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    restrictionIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    indexerIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    downloadClientIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    authorIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TagResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    label: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TaskResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    taskName: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastExecution: t.Optional(t.Date()),
    lastStartTime: t.Optional(t.Date()),
    nextExecution: t.Optional(t.Date()),
    lastDuration: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const UiConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    firstDayOfWeek: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    calendarWeekColumnHeader: t.Optional(t.Union([t.String(), t.Null()])),
    shortDateFormat: t.Optional(t.Union([t.String(), t.Null()])),
    longDateFormat: t.Optional(t.Union([t.String(), t.Null()])),
    timeFormat: t.Optional(t.Union([t.String(), t.Null()])),
    showRelativeDates: t.Optional(t.Boolean()),
    enableColorImpairedMode: t.Optional(t.Boolean()),
    uiLanguage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    theme: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateChangesSchema = t.Object(
  {
    new: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    fixed: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    version: t.Optional(t.Union([t.String(), t.Null()])),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    releaseDate: t.Optional(t.Date()),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
    installed: t.Optional(t.Boolean()),
    installedOn: t.Optional(t.Union([t.Date(), t.Null()])),
    installable: t.Optional(t.Boolean()),
    latest: t.Optional(t.Boolean()),
    changes: t.Optional(UpdateChangesSchema),
    hash: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)
