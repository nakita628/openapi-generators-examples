import { Type, type Static } from 'typebox'

export const MonitorTypesSchema = Type.Union(
  [
    Type.Literal('all'),
    Type.Literal('future'),
    Type.Literal('missing'),
    Type.Literal('existing'),
    Type.Literal('latest'),
    Type.Literal('first'),
    Type.Literal('none'),
    Type.Literal('unknown'),
  ],
  { ref: 'MonitorTypes' },
)

export type MonitorTypes = Static<typeof MonitorTypesSchema>

export const AddAuthorOptionsSchema = Type.Object(
  {
    monitor: Type.Optional(MonitorTypesSchema),
    booksToMonitor: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
    searchForMissingBooks: Type.Optional(Type.Boolean()),
  },
  { ref: 'AddAuthorOptions', additionalProperties: false },
)

export type AddAuthorOptions = Static<typeof AddAuthorOptionsSchema>

export const BookAddTypeSchema = Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
  ref: 'BookAddType',
})

export type BookAddType = Static<typeof BookAddTypeSchema>

export const AddBookOptionsSchema = Type.Object(
  { addType: Type.Optional(BookAddTypeSchema), searchForNewBook: Type.Optional(Type.Boolean()) },
  { ref: 'AddBookOptions', additionalProperties: false },
)

export type AddBookOptions = Static<typeof AddBookOptionsSchema>

export const AllowFingerprintingSchema = Type.Union(
  [Type.Literal('never'), Type.Literal('newFiles'), Type.Literal('allFiles')],
  { ref: 'AllowFingerprinting' },
)

export type AllowFingerprinting = Static<typeof AllowFingerprintingSchema>

export const ApiInfoResourceSchema = Type.Object(
  {
    current: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deprecated: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ApiInfoResource', additionalProperties: false },
)

export type ApiInfoResource = Static<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = Type.Union(
  [Type.Literal('add'), Type.Literal('remove'), Type.Literal('replace')],
  { ref: 'ApplyTags' },
)

export type ApplyTags = Static<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabledForLocalAddresses')],
  { ref: 'AuthenticationRequiredType' },
)

export type AuthenticationRequiredType = Static<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('basic'), Type.Literal('forms'), Type.Literal('external')],
  { ref: 'AuthenticationType' },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const NewItemMonitorTypesSchema = Type.Union(
  [Type.Literal('all'), Type.Literal('none'), Type.Literal('new')],
  { ref: 'NewItemMonitorTypes' },
)

export type NewItemMonitorTypes = Static<typeof NewItemMonitorTypesSchema>

export const AuthorStatusTypeSchema = Type.Union(
  [Type.Literal('continuing'), Type.Literal('ended')],
  { ref: 'AuthorStatusType' },
)

export type AuthorStatusType = Static<typeof AuthorStatusTypeSchema>

export const MediaCoverTypesSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('poster'),
    Type.Literal('banner'),
    Type.Literal('fanart'),
    Type.Literal('screenshot'),
    Type.Literal('headshot'),
    Type.Literal('cover'),
    Type.Literal('disc'),
    Type.Literal('logo'),
    Type.Literal('clearlogo'),
  ],
  { ref: 'MediaCoverTypes' },
)

export type MediaCoverTypes = Static<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = Type.Object(
  {
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    coverType: Type.Optional(MediaCoverTypesSchema),
    extension: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    remoteUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaCover', additionalProperties: false },
)

export type MediaCover = Static<typeof MediaCoverSchema>

export const LinksSchema = Type.Object(
  {
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Links', additionalProperties: false },
)

export type Links = Static<typeof LinksSchema>

export const RatingsSchema = Type.Object(
  {
    votes: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    value: Type.Optional(Type.Number()),
    popularity: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'Ratings', additionalProperties: false },
)

export type Ratings = Static<typeof RatingsSchema>

export const AuthorMetadataSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameLastFirst: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortNameLastFirst: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    aliases: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hometown: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    born: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    died: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    status: Type.Optional(AuthorStatusTypeSchema),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ratings: Type.Optional(RatingsSchema),
  },
  { ref: 'AuthorMetadata', additionalProperties: false },
)

export type AuthorMetadata = Static<typeof AuthorMetadataSchema>

export const AuthorMetadataLazyLoadedSchema = Type.Object(
  {
    value: Type.Optional(AuthorMetadataSchema),
    isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'AuthorMetadataLazyLoaded', additionalProperties: false },
)

export type AuthorMetadataLazyLoaded = Static<typeof AuthorMetadataLazyLoadedSchema>

export const ICustomFormatSpecificationSchema = Type.Object(
  {
    order: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    infoLink: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    implementationName: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    negate: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'ICustomFormatSpecification', additionalProperties: false },
)

export type ICustomFormatSpecification = Static<typeof ICustomFormatSpecificationSchema>

export const CustomFormatSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    includeCustomFormatWhenRenaming: Type.Optional(Type.Boolean()),
    specifications: Type.Optional(
      Type.Union([Type.Array(ICustomFormatSpecificationSchema), Type.Null()]),
    ),
  },
  { ref: 'CustomFormat', additionalProperties: false },
)

export type CustomFormat = Static<typeof CustomFormatSchema>

export const ProfileFormatItemSchema = Type.Object(
  {
    format: Type.Optional(CustomFormatSchema),
    score: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'ProfileFormatItem', additionalProperties: false },
)

export type ProfileFormatItem = Static<typeof ProfileFormatItemSchema>

export const QualitySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Quality', additionalProperties: false },
)

export type Quality = Static<typeof QualitySchema>

export const QualityProfileQualityItemSchema = Type.Cyclic(
  {
    QualityProfileQualityItemSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualitySchema),
        items: Type.Optional(
          Type.Union([Type.Array(Type.Ref('QualityProfileQualityItemSchema')), Type.Null()]),
        ),
        allowed: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'QualityProfileQualityItemSchema',
  { ref: 'QualityProfileQualityItem' },
)

export type QualityProfileQualityItem = Static<typeof QualityProfileQualityItemSchema>

export const QualityProfileSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    upgradeAllowed: Type.Optional(Type.Boolean()),
    cutoff: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    minFormatScore: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    cutoffFormatScore: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    formatItems: Type.Optional(Type.Union([Type.Array(ProfileFormatItemSchema), Type.Null()])),
    items: Type.Optional(Type.Union([Type.Array(QualityProfileQualityItemSchema), Type.Null()])),
  },
  { ref: 'QualityProfile', additionalProperties: false },
)

export type QualityProfile = Static<typeof QualityProfileSchema>

export const QualityProfileLazyLoadedSchema = Type.Object(
  {
    value: Type.Optional(QualityProfileSchema),
    isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'QualityProfileLazyLoaded', additionalProperties: false },
)

export type QualityProfileLazyLoaded = Static<typeof QualityProfileLazyLoadedSchema>

export const MetadataProfileSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minPopularity: Type.Optional(Type.Number()),
    skipMissingDate: Type.Optional(Type.Boolean()),
    skipMissingIsbn: Type.Optional(Type.Boolean()),
    skipPartsAndSets: Type.Optional(Type.Boolean()),
    skipSeriesSecondary: Type.Optional(Type.Boolean()),
    allowedLanguages: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minPages: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    ignored: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'MetadataProfile', additionalProperties: false },
)

export type MetadataProfile = Static<typeof MetadataProfileSchema>

export const MetadataProfileLazyLoadedSchema = Type.Object(
  {
    value: Type.Optional(MetadataProfileSchema),
    isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'MetadataProfileLazyLoaded', additionalProperties: false },
)

export type MetadataProfileLazyLoaded = Static<typeof MetadataProfileLazyLoadedSchema>

export const RevisionSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    real: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    isRepack: Type.Optional(Type.Boolean()),
  },
  { ref: 'Revision', additionalProperties: false },
)

export type Revision = Static<typeof RevisionSchema>

export const QualityModelSchema = Type.Object(
  { quality: Type.Optional(QualitySchema), revision: Type.Optional(RevisionSchema) },
  { ref: 'QualityModel', additionalProperties: false },
)

export type QualityModel = Static<typeof QualityModelSchema>

export const IndexerFlagsSchema = Type.Union(
  [
    Type.Literal('freeleech'),
    Type.Literal('halfleech'),
    Type.Literal('doubleUpload'),
    Type.Literal('internal'),
    Type.Literal('scene'),
    Type.Literal('freeleech75'),
    Type.Literal('freeleech25'),
  ],
  { ref: 'IndexerFlags' },
)

export type IndexerFlags = Static<typeof IndexerFlagsSchema>

export const MediaInfoModelSchema = Type.Object(
  {
    audioFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioBitrate: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    audioChannels: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    audioBits: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    audioSampleRate: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'MediaInfoModel', additionalProperties: false },
)

export type MediaInfoModel = Static<typeof MediaInfoModelSchema>

export const AuthorSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'AuthorSchema',
  { ref: 'Author' },
)

export type Author = Static<typeof AuthorSchema>

export const BookListLazyLoadedSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'BookListLazyLoadedSchema',
  { ref: 'BookListLazyLoaded' },
)

export type BookListLazyLoaded = Static<typeof BookListLazyLoadedSchema>

export const BookSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
  },
  'BookSchema',
  { ref: 'Book' },
)

export type Book = Static<typeof BookSchema>

export const AuthorLazyLoadedSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'AuthorLazyLoadedSchema',
  { ref: 'AuthorLazyLoaded' },
)

export type AuthorLazyLoaded = Static<typeof AuthorLazyLoadedSchema>

export const EditionListLazyLoadedSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'EditionListLazyLoadedSchema',
  { ref: 'EditionListLazyLoaded' },
)

export type EditionListLazyLoaded = Static<typeof EditionListLazyLoadedSchema>

export const EditionSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
  },
  'EditionSchema',
  { ref: 'Edition' },
)

export type Edition = Static<typeof EditionSchema>

export const BookLazyLoadedSchema = Type.Cyclic(
  {
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'BookLazyLoadedSchema',
  { ref: 'BookLazyLoaded' },
)

export type BookLazyLoaded = Static<typeof BookLazyLoadedSchema>

export const BookFileListLazyLoadedSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'BookFileListLazyLoadedSchema',
  { ref: 'BookFileListLazyLoaded' },
)

export type BookFileListLazyLoaded = Static<typeof BookFileListLazyLoadedSchema>

export const BookFileSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
  },
  'BookFileSchema',
  { ref: 'BookFile' },
)

export type BookFile = Static<typeof BookFileSchema>

export const EditionLazyLoadedSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'EditionLazyLoadedSchema',
  { ref: 'EditionLazyLoaded' },
)

export type EditionLazyLoaded = Static<typeof EditionLazyLoadedSchema>

export const SeriesBookLinkListLazyLoadedSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'SeriesBookLinkListLazyLoadedSchema',
  { ref: 'SeriesBookLinkListLazyLoaded' },
)

export type SeriesBookLinkListLazyLoaded = Static<typeof SeriesBookLinkListLazyLoadedSchema>

export const SeriesBookLinkSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
  },
  'SeriesBookLinkSchema',
  { ref: 'SeriesBookLink' },
)

export type SeriesBookLink = Static<typeof SeriesBookLinkSchema>

export const SeriesLazyLoadedSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'SeriesLazyLoadedSchema',
  { ref: 'SeriesLazyLoaded' },
)

export type SeriesLazyLoaded = Static<typeof SeriesLazyLoadedSchema>

export const SeriesSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'SeriesSchema',
  { ref: 'Series' },
)

export type Series = Static<typeof SeriesSchema>

export const SeriesListLazyLoadedSchema = Type.Cyclic(
  {
    BookLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('BookSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isEbook: Type.Optional(Type.Boolean()),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        ratings: Type.Optional(RatingsSchema),
        monitored: Type.Optional(Type.Boolean()),
        manualAdd: Type.Optional(Type.Boolean()),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    EditionLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('EditionSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookFileSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        size: Type.Optional(Type.Integer()),
        modified: Type.Optional(Type.String({ format: 'date-time' })),
        dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
        originalFilePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualityModelSchema),
        indexerFlags: Type.Optional(IndexerFlagsSchema),
        mediaInfo: Type.Optional(MediaInfoModelSchema),
        editionId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        calibreId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        part: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        edition: Type.Optional(Type.Ref('EditionLazyLoadedSchema')),
        partCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      },
      { additionalProperties: false },
    ),
    BookFileListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookFileSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    EditionListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('EditionSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        foreignSeriesId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        numbered: Type.Optional(Type.Boolean()),
        workCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        primaryWorkCount: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        linkItems: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    SeriesLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('SeriesSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        isPrimary: Type.Optional(Type.Boolean()),
        series: Type.Optional(Type.Ref('SeriesLazyLoadedSchema')),
        book: Type.Optional(Type.Ref('BookLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    SeriesBookLinkListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('SeriesBookLinkSchema'), { readOnly: true }),
            Type.Null(),
          ]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    BookSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        relatedBooks: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
            Type.Null(),
          ]),
        ),
        ratings: Type.Optional(RatingsSchema),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyEditionOk: Type.Optional(Type.Boolean()),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddBookOptionsSchema),
        authorMetadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        author: Type.Optional(Type.Ref('AuthorLazyLoadedSchema')),
        editions: Type.Optional(Type.Ref('EditionListLazyLoadedSchema')),
        bookFiles: Type.Optional(Type.Ref('BookFileListLazyLoadedSchema')),
        seriesLinks: Type.Optional(Type.Ref('SeriesBookLinkListLazyLoadedSchema')),
      },
      { additionalProperties: false },
    ),
    BookListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('BookSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    AuthorSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        authorMetadataId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        lastInfoSync: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        addOptions: Type.Optional(AddAuthorOptionsSchema),
        metadata: Type.Optional(AuthorMetadataLazyLoadedSchema),
        qualityProfile: Type.Optional(QualityProfileLazyLoadedSchema),
        metadataProfile: Type.Optional(MetadataProfileLazyLoadedSchema),
        books: Type.Optional(Type.Ref('BookListLazyLoadedSchema')),
        series: Type.Optional(Type.Ref('SeriesListLazyLoadedSchema')),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    AuthorLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(Type.Ref('AuthorSchema')),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
    SeriesListLazyLoadedSchema: Type.Object(
      {
        value: Type.Optional(
          Type.Union([Type.Array(Type.Ref('SeriesSchema'), { readOnly: true }), Type.Null()]),
        ),
        isLoaded: Type.Optional(Type.Boolean({ readOnly: true })),
      },
      { additionalProperties: false },
    ),
  },
  'SeriesListLazyLoadedSchema',
  { ref: 'SeriesListLazyLoaded' },
)

export type SeriesListLazyLoaded = Static<typeof SeriesListLazyLoadedSchema>

export const AuthorEditorResourceSchema = Type.Object(
  {
    authorIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
    qualityProfileId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    metadataProfileId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    applyTags: Type.Optional(ApplyTagsSchema),
    moveFiles: Type.Optional(Type.Boolean()),
    deleteFiles: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthorEditorResource', additionalProperties: false },
)

export type AuthorEditorResource = Static<typeof AuthorEditorResourceSchema>

export const AuthorStatisticsResourceSchema = Type.Object(
  {
    bookFileCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    availableBookCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    totalBookCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sizeOnDisk: Type.Optional(Type.Integer()),
    percentOfBooks: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'AuthorStatisticsResource', additionalProperties: false },
)

export type AuthorStatisticsResource = Static<typeof AuthorStatisticsResourceSchema>

export const AuthorResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    authorMetadataId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    status: Type.Optional(AuthorStatusTypeSchema),
    ended: Type.Optional(Type.Boolean({ readOnly: true })),
    authorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorNameLastFirst: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    foreignAuthorId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
    nextBook: Type.Optional(BookSchema),
    lastBook: Type.Optional(BookSchema),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    remotePoster: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    metadataProfileId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    monitored: Type.Optional(Type.Boolean()),
    monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortNameLastFirst: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        Type.Null(),
      ]),
    ),
    added: Type.Optional(Type.String({ format: 'date-time' })),
    addOptions: Type.Optional(AddAuthorOptionsSchema),
    ratings: Type.Optional(RatingsSchema),
    statistics: Type.Optional(AuthorStatisticsResourceSchema),
  },
  { ref: 'AuthorResource', additionalProperties: false },
)

export type AuthorResource = Static<typeof AuthorResourceSchema>

export const AuthorTitleInfoSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleWithoutYear: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    year: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'AuthorTitleInfo', additionalProperties: false },
)

export type AuthorTitleInfo = Static<typeof AuthorTitleInfoSchema>

export const BackupTypeSchema = Type.Union(
  [Type.Literal('scheduled'), Type.Literal('manual'), Type.Literal('update')],
  { ref: 'BackupType' },
)

export type BackupType = Static<typeof BackupTypeSchema>

export const BackupResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(BackupTypeSchema),
    size: Type.Optional(Type.Integer()),
    time: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BackupResource', additionalProperties: false },
)

export type BackupResource = Static<typeof BackupResourceSchema>

export const BlocklistBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BlocklistBulkResource', additionalProperties: false },
)

export type BlocklistBulkResource = Static<typeof BlocklistBulkResourceSchema>

export const SelectOptionSchema = Type.Object(
  {
    value: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    hint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SelectOption', additionalProperties: false },
)

export type SelectOption = Static<typeof SelectOptionSchema>

export const FieldSchema = Type.Object(
  {
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpTextWarning: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    advanced: Type.Optional(Type.Boolean()),
    selectOptions: Type.Optional(Type.Union([Type.Array(SelectOptionSchema), Type.Null()])),
    selectOptionsProviderAction: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    section: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hidden: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    placeholder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isFloat: Type.Optional(Type.Boolean()),
  },
  { ref: 'Field', additionalProperties: false },
)

export type Field = Static<typeof FieldSchema>

export const CustomFormatSpecificationSchemaSchema = Type.Cyclic(
  {
    CustomFormatSpecificationSchemaSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        negate: Type.Optional(Type.Boolean()),
        required: Type.Optional(Type.Boolean()),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('CustomFormatSpecificationSchemaSchema')), Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'CustomFormatSpecificationSchemaSchema',
  { ref: 'CustomFormatSpecificationSchema' },
)

export type CustomFormatSpecificationSchema = Static<typeof CustomFormatSpecificationSchemaSchema>

export const CustomFormatResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    includeCustomFormatWhenRenaming: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    specifications: Type.Optional(
      Type.Union([Type.Array(CustomFormatSpecificationSchemaSchema), Type.Null()]),
    ),
  },
  { ref: 'CustomFormatResource', additionalProperties: false },
)

export type CustomFormatResource = Static<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('usenet'), Type.Literal('torrent')],
  { ref: 'DownloadProtocol' },
)

export type DownloadProtocol = Static<typeof DownloadProtocolSchema>

export const BlocklistResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    authorId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    sourceTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    protocol: Type.Optional(DownloadProtocolSchema),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    author: Type.Optional(AuthorResourceSchema),
  },
  { ref: 'BlocklistResource', additionalProperties: false },
)

export type BlocklistResource = Static<typeof BlocklistResourceSchema>

export const SortDirectionSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('ascending'), Type.Literal('descending')],
  { ref: 'SortDirection' },
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    pageSize: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    records: Type.Optional(Type.Union([Type.Array(BlocklistResourceSchema), Type.Null()])),
  },
  { ref: 'BlocklistResourcePagingResource', additionalProperties: false },
)

export type BlocklistResourcePagingResource = Static<typeof BlocklistResourcePagingResourceSchema>

export const BookEditorResourceSchema = Type.Object(
  {
    bookIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    deleteFiles: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    addImportListExclusion: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'BookEditorResource', additionalProperties: false },
)

export type BookEditorResource = Static<typeof BookEditorResourceSchema>

export const BookFileListResourceSchema = Type.Object(
  {
    bookFileIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    quality: Type.Optional(QualityModelSchema),
  },
  { ref: 'BookFileListResource', additionalProperties: false },
)

export type BookFileListResource = Static<typeof BookFileListResourceSchema>

export const MediaInfoResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    audioChannels: Type.Optional(Type.Number()),
    audioBitRate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioBits: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioSampleRate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaInfoResource', additionalProperties: false },
)

export type MediaInfoResource = Static<typeof MediaInfoResourceSchema>

export const IsoCountrySchema = Type.Object(
  {
    twoLetterCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'IsoCountry', additionalProperties: false },
)

export type IsoCountry = Static<typeof IsoCountrySchema>

export const ParsedTrackInfoSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authors: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    authorTitle: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    bookTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesIndex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isbn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    goodreadsId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recordingMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trackMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discNumber: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    discCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    country: Type.Optional(IsoCountrySchema),
    year: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    catalogNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.String()),
    quality: Type.Optional(QualityModelSchema),
    mediaInfo: Type.Optional(MediaInfoModelSchema),
    trackNumbers: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ParsedTrackInfo', additionalProperties: false },
)

export type ParsedTrackInfo = Static<typeof ParsedTrackInfoSchema>

export const BookFileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    authorId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
    quality: Type.Optional(QualityModelSchema),
    qualityWeight: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    indexerFlags: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    mediaInfo: Type.Optional(MediaInfoResourceSchema),
    qualityCutoffNotMet: Type.Optional(Type.Boolean()),
    audioTags: Type.Optional(ParsedTrackInfoSchema),
  },
  { ref: 'BookFileResource', additionalProperties: false },
)

export type BookFileResource = Static<typeof BookFileResourceSchema>

export const BookStatisticsResourceSchema = Type.Object(
  {
    bookFileCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    totalBookCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sizeOnDisk: Type.Optional(Type.Integer()),
    percentOfBooks: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'BookStatisticsResource', additionalProperties: false },
)

export type BookStatisticsResource = Static<typeof BookStatisticsResourceSchema>

export const EditionResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isbn13: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isEbook: Type.Optional(Type.Boolean()),
    disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    publisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
    ratings: Type.Optional(RatingsSchema),
    monitored: Type.Optional(Type.Boolean()),
    manualAdd: Type.Optional(Type.Boolean()),
    remoteCover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EditionResource', additionalProperties: false },
)

export type EditionResource = Static<typeof EditionResourceSchema>

export const BookResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    foreignBookId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleSlug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
    anyEditionOk: Type.Optional(Type.Boolean()),
    ratings: Type.Optional(RatingsSchema),
    releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    pageCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    author: Type.Optional(AuthorResourceSchema),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
    statistics: Type.Optional(BookStatisticsResourceSchema),
    added: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    addOptions: Type.Optional(AddBookOptionsSchema),
    remoteCover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastSearchTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    editions: Type.Optional(Type.Union([Type.Array(EditionResourceSchema), Type.Null()])),
  },
  { ref: 'BookResource', additionalProperties: false },
)

export type BookResource = Static<typeof BookResourceSchema>

export const BookResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    pageSize: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    records: Type.Optional(Type.Union([Type.Array(BookResourceSchema), Type.Null()])),
  },
  { ref: 'BookResourcePagingResource', additionalProperties: false },
)

export type BookResourcePagingResource = Static<typeof BookResourcePagingResourceSchema>

export const BooksMonitoredResourceSchema = Type.Object(
  {
    bookIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    monitored: Type.Optional(Type.Boolean()),
  },
  { ref: 'BooksMonitoredResource', additionalProperties: false },
)

export type BooksMonitoredResource = Static<typeof BooksMonitoredResourceSchema>

export const BookshelfAuthorResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    books: Type.Optional(Type.Union([Type.Array(BookResourceSchema), Type.Null()])),
  },
  { ref: 'BookshelfAuthorResource', additionalProperties: false },
)

export type BookshelfAuthorResource = Static<typeof BookshelfAuthorResourceSchema>

export const MonitoringOptionsSchema = Type.Object(
  {
    monitor: Type.Optional(MonitorTypesSchema),
    booksToMonitor: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
  },
  { ref: 'MonitoringOptions', additionalProperties: false },
)

export type MonitoringOptions = Static<typeof MonitoringOptionsSchema>

export const BookshelfResourceSchema = Type.Object(
  {
    authors: Type.Optional(Type.Union([Type.Array(BookshelfAuthorResourceSchema), Type.Null()])),
    monitoringOptions: Type.Optional(MonitoringOptionsSchema),
    monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
  },
  { ref: 'BookshelfResource', additionalProperties: false },
)

export type BookshelfResource = Static<typeof BookshelfResourceSchema>

export const CertificateValidationTypeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabledForLocalAddresses'), Type.Literal('disabled')],
  { ref: 'CertificateValidationType' },
)

export type CertificateValidationType = Static<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = Type.Union(
  [Type.Literal('unspecified'), Type.Literal('manual'), Type.Literal('scheduled')],
  { ref: 'CommandTrigger' },
)

export type CommandTrigger = Static<typeof CommandTriggerSchema>

export const CommandSchema = Type.Object(
  {
    sendUpdatesToClient: Type.Optional(Type.Boolean()),
    updateScheduledTask: Type.Optional(Type.Boolean({ readOnly: true })),
    completionMessage: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    requiresDiskAccess: Type.Optional(Type.Boolean({ readOnly: true })),
    isExclusive: Type.Optional(Type.Boolean({ readOnly: true })),
    isTypeExclusive: Type.Optional(Type.Boolean({ readOnly: true })),
    isLongRunning: Type.Optional(Type.Boolean({ readOnly: true })),
    name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    lastExecutionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    lastStartTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    trigger: Type.Optional(CommandTriggerSchema),
    suppressMessages: Type.Optional(Type.Boolean()),
    clientUserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Command', additionalProperties: false },
)

export type Command = Static<typeof CommandSchema>

export const CommandPrioritySchema = Type.Union(
  [Type.Literal('normal'), Type.Literal('high'), Type.Literal('low')],
  { ref: 'CommandPriority' },
)

export type CommandPriority = Static<typeof CommandPrioritySchema>

export const CommandStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('started'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('aborted'),
    Type.Literal('cancelled'),
    Type.Literal('orphaned'),
  ],
  { ref: 'CommandStatus' },
)

export type CommandStatus = Static<typeof CommandStatusSchema>

export const CommandResultSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('successful'), Type.Literal('unsuccessful')],
  { ref: 'CommandResult' },
)

export type CommandResult = Static<typeof CommandResultSchema>

export const CommandResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commandName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    body: Type.Optional(CommandSchema),
    priority: Type.Optional(CommandPrioritySchema),
    status: Type.Optional(CommandStatusSchema),
    result: Type.Optional(CommandResultSchema),
    queued: Type.Optional(Type.String({ format: 'date-time' })),
    started: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ended: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exception: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trigger: Type.Optional(CommandTriggerSchema),
    clientUserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stateChangeTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    sendUpdatesToClient: Type.Optional(Type.Boolean()),
    updateScheduledTask: Type.Optional(Type.Boolean()),
    lastExecutionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
  },
  { ref: 'CommandResource', additionalProperties: false },
)

export type CommandResource = Static<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filters: Type.Optional(
      Type.Union([Type.Array(Type.Record(Type.String(), Type.Any())), Type.Null()]),
    ),
  },
  { ref: 'CustomFilterResource', additionalProperties: false },
)

export type CustomFilterResource = Static<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = Type.Union([Type.Literal('sqLite'), Type.Literal('postgreSQL')], {
  ref: 'DatabaseType',
})

export type DatabaseType = Static<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    enableUsenet: Type.Optional(Type.Boolean()),
    enableTorrent: Type.Optional(Type.Boolean()),
    preferredProtocol: Type.Optional(DownloadProtocolSchema),
    usenetDelay: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    torrentDelay: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bypassIfHighestQuality: Type.Optional(Type.Boolean()),
    bypassIfAboveCustomFormatScore: Type.Optional(Type.Boolean()),
    minimumCustomFormatScore: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    ),
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DelayProfileResource', additionalProperties: false },
)

export type DelayProfileResource = Static<typeof DelayProfileResourceSchema>

export const DevelopmentConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    metadataSource: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    consoleLogLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logSql: Type.Optional(Type.Boolean()),
    logRotate: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    filterSentryEvents: Type.Optional(Type.Boolean()),
  },
  { ref: 'DevelopmentConfigResource', additionalProperties: false },
)

export type DevelopmentConfigResource = Static<typeof DevelopmentConfigResourceSchema>

export const DiskSpaceResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    freeSpace: Type.Optional(Type.Integer()),
    totalSpace: Type.Optional(Type.Integer()),
  },
  { ref: 'DiskSpaceResource', additionalProperties: false },
)

export type DiskSpaceResource = Static<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    applyTags: Type.Optional(ApplyTagsSchema),
    enable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    priority: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    removeCompletedDownloads: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    removeFailedDownloads: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'DownloadClientBulkResource', additionalProperties: false },
)

export type DownloadClientBulkResource = Static<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    downloadClientWorkingFolders: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enableCompletedDownloadHandling: Type.Optional(Type.Boolean()),
    autoRedownloadFailed: Type.Optional(Type.Boolean()),
    autoRedownloadFailedFromInteractiveSearch: Type.Optional(Type.Boolean()),
  },
  { ref: 'DownloadClientConfigResource', additionalProperties: false },
)

export type DownloadClientConfigResource = Static<typeof DownloadClientConfigResourceSchema>

export const ProviderMessageTypeSchema = Type.Union(
  [Type.Literal('info'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'ProviderMessageType' },
)

export type ProviderMessageType = Static<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = Type.Object(
  {
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(ProviderMessageTypeSchema),
  },
  { ref: 'ProviderMessage', additionalProperties: false },
)

export type ProviderMessage = Static<typeof ProviderMessageSchema>

export const DownloadClientResourceSchema = Type.Cyclic(
  {
    DownloadClientResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('DownloadClientResourceSchema')), Type.Null()]),
        ),
        enable: Type.Optional(Type.Boolean()),
        protocol: Type.Optional(DownloadProtocolSchema),
        priority: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        removeCompletedDownloads: Type.Optional(Type.Boolean()),
        removeFailedDownloads: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'DownloadClientResourceSchema',
  { ref: 'DownloadClientResource' },
)

export type DownloadClientResource = Static<typeof DownloadClientResourceSchema>

export const EntityHistoryEventTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('grabbed'),
    Type.Literal('bookFileImported'),
    Type.Literal('downloadFailed'),
    Type.Literal('bookFileDeleted'),
    Type.Literal('bookFileRenamed'),
    Type.Literal('bookImportIncomplete'),
    Type.Literal('downloadImported'),
    Type.Literal('bookFileRetagged'),
    Type.Literal('downloadIgnored'),
  ],
  { ref: 'EntityHistoryEventType' },
)

export type EntityHistoryEventType = Static<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('bookReleaseDate')],
  { ref: 'FileDateType' },
)

export type FileDateType = Static<typeof FileDateTypeSchema>

export const HealthCheckResultSchema = Type.Union(
  [Type.Literal('ok'), Type.Literal('notice'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'HealthCheckResult' },
)

export type HealthCheckResult = Static<typeof HealthCheckResultSchema>

export const HealthResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(HealthCheckResultSchema),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    wikiUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'HealthResource', additionalProperties: false },
)

export type HealthResource = Static<typeof HealthResourceSchema>

export const HistoryResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    authorId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sourceTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    qualityCutoffNotMet: Type.Optional(Type.Boolean()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventType: Type.Optional(EntityHistoryEventTypeSchema),
    data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    book: Type.Optional(BookResourceSchema),
    author: Type.Optional(AuthorResourceSchema),
  },
  { ref: 'HistoryResource', additionalProperties: false },
)

export type HistoryResource = Static<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    pageSize: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    records: Type.Optional(Type.Union([Type.Array(HistoryResourceSchema), Type.Null()])),
  },
  { ref: 'HistoryResourcePagingResource', additionalProperties: false },
)

export type HistoryResourcePagingResource = Static<typeof HistoryResourcePagingResourceSchema>

export const UpdateMechanismSchema = Type.Union(
  [
    Type.Literal('builtIn'),
    Type.Literal('script'),
    Type.Literal('external'),
    Type.Literal('apt'),
    Type.Literal('docker'),
  ],
  { ref: 'UpdateMechanism' },
)

export type UpdateMechanism = Static<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = Type.Union(
  [Type.Literal('http'), Type.Literal('socks4'), Type.Literal('socks5')],
  { ref: 'ProxyType' },
)

export type ProxyType = Static<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bindAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    port: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sslPort: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    enableSsl: Type.Optional(Type.Boolean()),
    launchBrowser: Type.Optional(Type.Boolean()),
    authenticationMethod: Type.Optional(AuthenticationTypeSchema),
    authenticationRequired: Type.Optional(AuthenticationRequiredTypeSchema),
    analyticsEnabled: Type.Optional(Type.Boolean()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    passwordConfirmation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    consoleLogLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    apiKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslCertPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslCertPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instanceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    applicationUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updateAutomatically: Type.Optional(Type.Boolean()),
    updateMechanism: Type.Optional(UpdateMechanismSchema),
    updateScriptPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyEnabled: Type.Optional(Type.Boolean()),
    proxyType: Type.Optional(ProxyTypeSchema),
    proxyHostname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyPort: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    proxyUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyBypassFilter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyBypassLocalAddresses: Type.Optional(Type.Boolean()),
    certificateValidation: Type.Optional(CertificateValidationTypeSchema),
    backupFolder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backupInterval: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    backupRetention: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    trustCgnatIpAddresses: Type.Optional(Type.Boolean()),
  },
  { ref: 'HostConfigResource', additionalProperties: false },
)

export type HostConfigResource = Static<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    applyTags: Type.Optional(ApplyTagsSchema),
    enableAutomaticAdd: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityProfileId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    metadataProfileId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
  },
  { ref: 'ImportListBulkResource', additionalProperties: false },
)

export type ImportListBulkResource = Static<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    foreignId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ImportListExclusionResource', additionalProperties: false },
)

export type ImportListExclusionResource = Static<typeof ImportListExclusionResourceSchema>

export const ImportListMonitorTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('specificBook'), Type.Literal('entireAuthor')],
  { ref: 'ImportListMonitorType' },
)

export type ImportListMonitorType = Static<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = Type.Union(
  [Type.Literal('program'), Type.Literal('goodreads'), Type.Literal('other')],
  { ref: 'ImportListType' },
)

export type ImportListType = Static<typeof ImportListTypeSchema>

export const ImportListResourceSchema = Type.Cyclic(
  {
    ImportListResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('ImportListResourceSchema')), Type.Null()]),
        ),
        enableAutomaticAdd: Type.Optional(Type.Boolean()),
        shouldMonitor: Type.Optional(ImportListMonitorTypeSchema),
        shouldMonitorExisting: Type.Optional(Type.Boolean()),
        shouldSearch: Type.Optional(Type.Boolean()),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        qualityProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        metadataProfileId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
        listType: Type.Optional(ImportListTypeSchema),
        listOrder: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        minRefreshInterval: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  },
  'ImportListResourceSchema',
  { ref: 'ImportListResource' },
)

export type ImportListResource = Static<typeof ImportListResourceSchema>

export const IndexerBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    applyTags: Type.Optional(ApplyTagsSchema),
    enableRss: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableAutomaticSearch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableInteractiveSearch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    priority: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
  },
  { ref: 'IndexerBulkResource', additionalProperties: false },
)

export type IndexerBulkResource = Static<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    minimumAge: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    maximumSize: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    retention: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    rssSyncInterval: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'IndexerConfigResource', additionalProperties: false },
)

export type IndexerConfigResource = Static<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameLower: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'IndexerFlagResource', additionalProperties: false },
)

export type IndexerFlagResource = Static<typeof IndexerFlagResourceSchema>

export const IndexerResourceSchema = Type.Cyclic(
  {
    IndexerResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('IndexerResourceSchema')), Type.Null()]),
        ),
        enableRss: Type.Optional(Type.Boolean()),
        enableAutomaticSearch: Type.Optional(Type.Boolean()),
        enableInteractiveSearch: Type.Optional(Type.Boolean()),
        supportsRss: Type.Optional(Type.Boolean()),
        supportsSearch: Type.Optional(Type.Boolean()),
        protocol: Type.Optional(DownloadProtocolSchema),
        priority: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        downloadClientId: Type.Optional(
          Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'IndexerResourceSchema',
  { ref: 'IndexerResource' },
)

export type IndexerResource = Static<typeof IndexerResourceSchema>

export const LanguageResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameLower: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'LanguageResource', additionalProperties: false },
)

export type LanguageResource = Static<typeof LanguageResourceSchema>

export const LogFileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    filename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastWriteTime: Type.Optional(Type.String({ format: 'date-time' })),
    contentsUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LogFileResource', additionalProperties: false },
)

export type LogFileResource = Static<typeof LogFileResourceSchema>

export const LogResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    time: Type.Optional(Type.String({ format: 'date-time' })),
    exception: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exceptionType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    level: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logger: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LogResource', additionalProperties: false },
)

export type LogResource = Static<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    pageSize: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    records: Type.Optional(Type.Union([Type.Array(LogResourceSchema), Type.Null()])),
  },
  { ref: 'LogResourcePagingResource', additionalProperties: false },
)

export type LogResourcePagingResource = Static<typeof LogResourcePagingResourceSchema>

export const RejectionTypeSchema = Type.Union(
  [Type.Literal('permanent'), Type.Literal('temporary')],
  { ref: 'RejectionType' },
)

export type RejectionType = Static<typeof RejectionTypeSchema>

export const RejectionSchema = Type.Object(
  {
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(RejectionTypeSchema),
  },
  { ref: 'Rejection', additionalProperties: false },
)

export type Rejection = Static<typeof RejectionSchema>

export const ManualImportResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    author: Type.Optional(AuthorResourceSchema),
    book: Type.Optional(BookResourceSchema),
    foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityWeight: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    indexerFlags: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    rejections: Type.Optional(Type.Union([Type.Array(RejectionSchema), Type.Null()])),
    audioTags: Type.Optional(ParsedTrackInfoSchema),
    additionalFile: Type.Optional(Type.Boolean()),
    replaceExistingFiles: Type.Optional(Type.Boolean()),
    disableReleaseSwitching: Type.Optional(Type.Boolean()),
  },
  { ref: 'ManualImportResource', additionalProperties: false },
)

export type ManualImportResource = Static<typeof ManualImportResourceSchema>

export const ManualImportUpdateResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    bookId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    foreignEditionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    indexerFlags: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    additionalFile: Type.Optional(Type.Boolean()),
    replaceExistingFiles: Type.Optional(Type.Boolean()),
    disableReleaseSwitching: Type.Optional(Type.Boolean()),
    rejections: Type.Optional(Type.Union([Type.Array(RejectionSchema), Type.Null()])),
  },
  { ref: 'ManualImportUpdateResource', additionalProperties: false },
)

export type ManualImportUpdateResource = Static<typeof ManualImportUpdateResourceSchema>

export const ProperDownloadTypesSchema = Type.Union(
  [Type.Literal('preferAndUpgrade'), Type.Literal('doNotUpgrade'), Type.Literal('doNotPrefer')],
  { ref: 'ProperDownloadTypes' },
)

export type ProperDownloadTypes = Static<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = Type.Union(
  [Type.Literal('always'), Type.Literal('afterManual'), Type.Literal('never')],
  { ref: 'RescanAfterRefreshType' },
)

export type RescanAfterRefreshType = Static<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    autoUnmonitorPreviouslyDownloadedBooks: Type.Optional(Type.Boolean()),
    recycleBin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recycleBinCleanupDays: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadPropersAndRepacks: Type.Optional(ProperDownloadTypesSchema),
    createEmptyAuthorFolders: Type.Optional(Type.Boolean()),
    deleteEmptyFolders: Type.Optional(Type.Boolean()),
    fileDate: Type.Optional(FileDateTypeSchema),
    watchLibraryForChanges: Type.Optional(Type.Boolean()),
    rescanAfterRefresh: Type.Optional(RescanAfterRefreshTypeSchema),
    allowFingerprinting: Type.Optional(AllowFingerprintingSchema),
    setPermissionsLinux: Type.Optional(Type.Boolean()),
    chmodFolder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chownGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skipFreeSpaceCheckWhenImporting: Type.Optional(Type.Boolean()),
    minimumFreeSpaceWhenImporting: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    ),
    copyUsingHardlinks: Type.Optional(Type.Boolean()),
    importExtraFiles: Type.Optional(Type.Boolean()),
    extraFileExtensions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaManagementConfigResource', additionalProperties: false },
)

export type MediaManagementConfigResource = Static<typeof MediaManagementConfigResourceSchema>

export const MetadataProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minPopularity: Type.Optional(Type.Number()),
    skipMissingDate: Type.Optional(Type.Boolean()),
    skipMissingIsbn: Type.Optional(Type.Boolean()),
    skipPartsAndSets: Type.Optional(Type.Boolean()),
    skipSeriesSecondary: Type.Optional(Type.Boolean()),
    allowedLanguages: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minPages: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    ignored: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'MetadataProfileResource', additionalProperties: false },
)

export type MetadataProfileResource = Static<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = Type.Union(
  [Type.Literal('no'), Type.Literal('newFiles'), Type.Literal('allFiles'), Type.Literal('sync')],
  { ref: 'WriteAudioTagsType' },
)

export type WriteAudioTagsType = Static<typeof WriteAudioTagsTypeSchema>

export const WriteBookTagsTypeSchema = Type.Union(
  [Type.Literal('newFiles'), Type.Literal('allFiles'), Type.Literal('sync')],
  { ref: 'WriteBookTagsType' },
)

export type WriteBookTagsType = Static<typeof WriteBookTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    writeAudioTags: Type.Optional(WriteAudioTagsTypeSchema),
    scrubAudioTags: Type.Optional(Type.Boolean()),
    writeBookTags: Type.Optional(WriteBookTagsTypeSchema),
    updateCovers: Type.Optional(Type.Boolean()),
    embedMetadata: Type.Optional(Type.Boolean()),
  },
  { ref: 'MetadataProviderConfigResource', additionalProperties: false },
)

export type MetadataProviderConfigResource = Static<typeof MetadataProviderConfigResourceSchema>

export const MetadataResourceSchema = Type.Cyclic(
  {
    MetadataResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('MetadataResourceSchema')), Type.Null()]),
        ),
        enable: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'MetadataResourceSchema',
  { ref: 'MetadataResource' },
)

export type MetadataResource = Static<typeof MetadataResourceSchema>

export const NamingConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    renameBooks: Type.Optional(Type.Boolean()),
    replaceIllegalCharacters: Type.Optional(Type.Boolean()),
    colonReplacementFormat: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    ),
    standardBookFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorFolderFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    includeAuthorName: Type.Optional(Type.Boolean()),
    includeBookTitle: Type.Optional(Type.Boolean()),
    includeQuality: Type.Optional(Type.Boolean()),
    replaceSpaces: Type.Optional(Type.Boolean()),
    separator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    numberStyle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NamingConfigResource', additionalProperties: false },
)

export type NamingConfigResource = Static<typeof NamingConfigResourceSchema>

export const NotificationResourceSchema = Type.Cyclic(
  {
    NotificationResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([
            Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
              uniqueItems: true,
            }),
            Type.Null(),
          ]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('NotificationResourceSchema')), Type.Null()]),
        ),
        link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        onGrab: Type.Optional(Type.Boolean()),
        onReleaseImport: Type.Optional(Type.Boolean()),
        onUpgrade: Type.Optional(Type.Boolean()),
        onRename: Type.Optional(Type.Boolean()),
        onAuthorAdded: Type.Optional(Type.Boolean()),
        onAuthorDelete: Type.Optional(Type.Boolean()),
        onBookDelete: Type.Optional(Type.Boolean()),
        onBookFileDelete: Type.Optional(Type.Boolean()),
        onBookFileDeleteForUpgrade: Type.Optional(Type.Boolean()),
        onHealthIssue: Type.Optional(Type.Boolean()),
        onDownloadFailure: Type.Optional(Type.Boolean()),
        onImportFailure: Type.Optional(Type.Boolean()),
        onBookRetag: Type.Optional(Type.Boolean()),
        onApplicationUpdate: Type.Optional(Type.Boolean()),
        supportsOnGrab: Type.Optional(Type.Boolean()),
        supportsOnReleaseImport: Type.Optional(Type.Boolean()),
        supportsOnUpgrade: Type.Optional(Type.Boolean()),
        supportsOnRename: Type.Optional(Type.Boolean()),
        supportsOnAuthorAdded: Type.Optional(Type.Boolean()),
        supportsOnAuthorDelete: Type.Optional(Type.Boolean()),
        supportsOnBookDelete: Type.Optional(Type.Boolean()),
        supportsOnBookFileDelete: Type.Optional(Type.Boolean()),
        supportsOnBookFileDeleteForUpgrade: Type.Optional(Type.Boolean()),
        supportsOnHealthIssue: Type.Optional(Type.Boolean()),
        includeHealthWarnings: Type.Optional(Type.Boolean()),
        supportsOnDownloadFailure: Type.Optional(Type.Boolean()),
        supportsOnImportFailure: Type.Optional(Type.Boolean()),
        supportsOnBookRetag: Type.Optional(Type.Boolean()),
        supportsOnApplicationUpdate: Type.Optional(Type.Boolean()),
        testCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'NotificationResourceSchema',
  { ref: 'NotificationResource' },
)

export type NotificationResource = Static<typeof NotificationResourceSchema>

export const ParsedBookInfoSchema = Type.Object(
  {
    bookTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorTitleInfo: Type.Optional(AuthorTitleInfoSchema),
    quality: Type.Optional(QualityModelSchema),
    releaseDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discography: Type.Optional(Type.Boolean()),
    discographyStart: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    discographyEnd: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ParsedBookInfo', additionalProperties: false },
)

export type ParsedBookInfo = Static<typeof ParsedBookInfoSchema>

export const ParseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parsedBookInfo: Type.Optional(ParsedBookInfoSchema),
    author: Type.Optional(AuthorResourceSchema),
    books: Type.Optional(Type.Union([Type.Array(BookResourceSchema), Type.Null()])),
  },
  { ref: 'ParseResource', additionalProperties: false },
)

export type ParseResource = Static<typeof ParseResourceSchema>

export const PingResourceSchema = Type.Object(
  { status: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'PingResource', additionalProperties: false },
)

export type PingResource = Static<typeof PingResourceSchema>

export const ProfileFormatItemResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    format: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    score: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'ProfileFormatItemResource', additionalProperties: false },
)

export type ProfileFormatItemResource = Static<typeof ProfileFormatItemResourceSchema>

export const QualityDefinitionResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    quality: Type.Optional(QualitySchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    weight: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    minSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'QualityDefinitionResource', additionalProperties: false },
)

export type QualityDefinitionResource = Static<typeof QualityDefinitionResourceSchema>

export const QualityProfileQualityItemResourceSchema = Type.Cyclic(
  {
    QualityProfileQualityItemResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualitySchema),
        items: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('QualityProfileQualityItemResourceSchema')),
            Type.Null(),
          ]),
        ),
        allowed: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'QualityProfileQualityItemResourceSchema',
  { ref: 'QualityProfileQualityItemResource' },
)

export type QualityProfileQualityItemResource = Static<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    upgradeAllowed: Type.Optional(Type.Boolean()),
    cutoff: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    items: Type.Optional(
      Type.Union([Type.Array(QualityProfileQualityItemResourceSchema), Type.Null()]),
    ),
    minFormatScore: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    cutoffFormatScore: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    formatItems: Type.Optional(
      Type.Union([Type.Array(ProfileFormatItemResourceSchema), Type.Null()]),
    ),
  },
  { ref: 'QualityProfileResource', additionalProperties: false },
)

export type QualityProfileResource = Static<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'QueueBulkResource', additionalProperties: false },
)

export type QueueBulkResource = Static<typeof QueueBulkResourceSchema>

export const TrackedDownloadStatusSchema = Type.Union(
  [Type.Literal('ok'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'TrackedDownloadStatus' },
)

export type TrackedDownloadStatus = Static<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = Type.Union(
  [
    Type.Literal('downloading'),
    Type.Literal('downloadFailed'),
    Type.Literal('downloadFailedPending'),
    Type.Literal('importPending'),
    Type.Literal('importing'),
    Type.Literal('importFailed'),
    Type.Literal('imported'),
    Type.Literal('ignored'),
  ],
  { ref: 'TrackedDownloadState' },
)

export type TrackedDownloadState = Static<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    messages: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'TrackedDownloadStatusMessage', additionalProperties: false },
)

export type TrackedDownloadStatusMessage = Static<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    authorId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    bookId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    author: Type.Optional(AuthorResourceSchema),
    book: Type.Optional(BookResourceSchema),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    size: Type.Optional(Type.Number()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sizeleft: Type.Optional(Type.Number()),
    timeleft: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    estimatedCompletionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trackedDownloadStatus: Type.Optional(TrackedDownloadStatusSchema),
    trackedDownloadState: Type.Optional(TrackedDownloadStateSchema),
    statusMessages: Type.Optional(
      Type.Union([Type.Array(TrackedDownloadStatusMessageSchema), Type.Null()]),
    ),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    protocol: Type.Optional(DownloadProtocolSchema),
    downloadClient: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadClientHasPostImportCategory: Type.Optional(Type.Boolean()),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    outputPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadForced: Type.Optional(Type.Boolean()),
  },
  { ref: 'QueueResource', additionalProperties: false },
)

export type QueueResource = Static<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    pageSize: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    records: Type.Optional(Type.Union([Type.Array(QueueResourceSchema), Type.Null()])),
  },
  { ref: 'QueueResourcePagingResource', additionalProperties: false },
)

export type QueueResourcePagingResource = Static<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    totalCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    count: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    unknownCount: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    errors: Type.Optional(Type.Boolean()),
    warnings: Type.Optional(Type.Boolean()),
    unknownErrors: Type.Optional(Type.Boolean()),
    unknownWarnings: Type.Optional(Type.Boolean()),
  },
  { ref: 'QueueStatusResource', additionalProperties: false },
)

export type QueueStatusResource = Static<typeof QueueStatusResourceSchema>

export const ReleaseProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    enabled: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ignored: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    indexerId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    tags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReleaseProfileResource', additionalProperties: false },
)

export type ReleaseProfileResource = Static<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    guid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    qualityWeight: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    age: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    ageHours: Type.Optional(Type.Number()),
    ageMinutes: Type.Optional(Type.Number()),
    size: Type.Optional(Type.Integer()),
    indexerId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discography: Type.Optional(Type.Boolean()),
    sceneSource: Type.Optional(Type.Boolean()),
    airDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bookTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    approved: Type.Optional(Type.Boolean()),
    temporarilyRejected: Type.Optional(Type.Boolean()),
    rejected: Type.Optional(Type.Boolean()),
    rejections: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    publishDate: Type.Optional(Type.String({ format: 'date-time' })),
    commentUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadAllowed: Type.Optional(Type.Boolean()),
    releaseWeight: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    magnetUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seeders: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    leechers: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    protocol: Type.Optional(DownloadProtocolSchema),
    indexerFlags: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    authorId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    bookId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    downloadClientId: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    downloadClient: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReleaseResource', additionalProperties: false },
)

export type ReleaseResource = Static<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    remotePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RemotePathMappingResource', additionalProperties: false },
)

export type RemotePathMappingResource = Static<typeof RemotePathMappingResourceSchema>

export const RenameBookResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    authorId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookFileId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    existingPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RenameBookResource', additionalProperties: false },
)

export type RenameBookResource = Static<typeof RenameBookResourceSchema>

export const TagDifferenceSchema = Type.Object(
  {
    field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oldValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TagDifference', additionalProperties: false },
)

export type TagDifference = Static<typeof TagDifferenceSchema>

export const RetagBookResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    authorId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    trackNumbers: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    bookFileId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    changes: Type.Optional(Type.Union([Type.Array(TagDifferenceSchema), Type.Null()])),
  },
  { ref: 'RetagBookResource', additionalProperties: false },
)

export type RetagBookResource = Static<typeof RetagBookResourceSchema>

export const RootFolderResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultMetadataProfileId: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    ),
    defaultQualityProfileId: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    ),
    defaultMonitorOption: Type.Optional(MonitorTypesSchema),
    defaultNewItemMonitorOption: Type.Optional(NewItemMonitorTypesSchema),
    defaultTags: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        Type.Null(),
      ]),
    ),
    isCalibreLibrary: Type.Optional(Type.Boolean()),
    host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    port: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    library: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    outputFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    outputProfile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    useSsl: Type.Optional(Type.Boolean()),
    accessible: Type.Optional(Type.Boolean()),
    freeSpace: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    totalSpace: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'RootFolderResource', additionalProperties: false },
)

export type RootFolderResource = Static<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = Type.Union(
  [Type.Literal('console'), Type.Literal('service'), Type.Literal('tray')],
  { ref: 'RuntimeMode' },
)

export type RuntimeMode = Static<typeof RuntimeModeSchema>

export const SeriesBookLinkResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seriesPosition: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    seriesId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    bookId: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'SeriesBookLinkResource', additionalProperties: false },
)

export type SeriesBookLinkResource = Static<typeof SeriesBookLinkResourceSchema>

export const SeriesResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    links: Type.Optional(Type.Union([Type.Array(SeriesBookLinkResourceSchema), Type.Null()])),
  },
  { ref: 'SeriesResource', additionalProperties: false },
)

export type SeriesResource = Static<typeof SeriesResourceSchema>

export const SystemResourceSchema = Type.Object(
  {
    appName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instanceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    buildTime: Type.Optional(Type.String({ format: 'date-time' })),
    isDebug: Type.Optional(Type.Boolean()),
    isProduction: Type.Optional(Type.Boolean()),
    isAdmin: Type.Optional(Type.Boolean()),
    isUserInteractive: Type.Optional(Type.Boolean()),
    startupPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    appData: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    osName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    osVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isNetCore: Type.Optional(Type.Boolean()),
    isLinux: Type.Optional(Type.Boolean()),
    isOsx: Type.Optional(Type.Boolean()),
    isWindows: Type.Optional(Type.Boolean()),
    isDocker: Type.Optional(Type.Boolean()),
    mode: Type.Optional(RuntimeModeSchema),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    databaseType: Type.Optional(DatabaseTypeSchema),
    databaseVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authentication: Type.Optional(AuthenticationTypeSchema),
    migrationVersion: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtimeVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtimeName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
    packageVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageAuthor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageUpdateMechanism: Type.Optional(UpdateMechanismSchema),
    packageUpdateMechanismMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SystemResource', additionalProperties: false },
)

export type SystemResource = Static<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    delayProfileIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    importListIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    notificationIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    restrictionIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    indexerIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    downloadClientIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    authorIds: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TagDetailsResource', additionalProperties: false },
)

export type TagDetailsResource = Static<typeof TagDetailsResourceSchema>

export const TagResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TagResource', additionalProperties: false },
)

export type TagResource = Static<typeof TagResourceSchema>

export const TaskResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    taskName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interval: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    lastExecution: Type.Optional(Type.String({ format: 'date-time' })),
    lastStartTime: Type.Optional(Type.String({ format: 'date-time' })),
    nextExecution: Type.Optional(Type.String({ format: 'date-time' })),
    lastDuration: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'TaskResource', additionalProperties: false },
)

export type TaskResource = Static<typeof TaskResourceSchema>

export const UiConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    firstDayOfWeek: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    calendarWeekColumnHeader: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shortDateFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    longDateFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timeFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showRelativeDates: Type.Optional(Type.Boolean()),
    enableColorImpairedMode: Type.Optional(Type.Boolean()),
    uiLanguage: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    theme: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UiConfigResource', additionalProperties: false },
)

export type UiConfigResource = Static<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = Type.Object(
  {
    new: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    fixed: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'UpdateChanges', additionalProperties: false },
)

export type UpdateChanges = Static<typeof UpdateChangesSchema>

export const UpdateResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseDate: Type.Optional(Type.String({ format: 'date-time' })),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    installed: Type.Optional(Type.Boolean()),
    installedOn: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    installable: Type.Optional(Type.Boolean()),
    latest: Type.Optional(Type.Boolean()),
    changes: Type.Optional(UpdateChangesSchema),
    hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateResource', additionalProperties: false },
)

export type UpdateResource = Static<typeof UpdateResourceSchema>

export const XApiKeySecurityScheme = {
  type: 'apiKey',
  description: 'Apikey passed as header',
  name: 'X-Api-Key',
  in: 'header',
}
export const ApikeySecurityScheme = {
  type: 'apiKey',
  description: 'Apikey passed as query parameter',
  name: 'apikey',
  in: 'query',
}
