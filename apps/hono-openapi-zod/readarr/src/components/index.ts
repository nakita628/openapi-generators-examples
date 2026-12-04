import * as z from 'zod'

export const MonitorTypesSchema = z
  .enum(['all', 'future', 'missing', 'existing', 'latest', 'first', 'none', 'unknown'])
  .meta({ ref: 'MonitorTypes' })

export type MonitorTypes = z.infer<typeof MonitorTypesSchema>

export const AddAuthorOptionsSchema = z
  .strictObject({
    monitor: MonitorTypesSchema.exactOptional(),
    booksToMonitor: z.array(z.string()).nullable().exactOptional(),
    monitored: z.boolean().exactOptional(),
    searchForMissingBooks: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AddAuthorOptions' })

export type AddAuthorOptions = z.infer<typeof AddAuthorOptionsSchema>

export const BookAddTypeSchema = z.enum(['automatic', 'manual']).meta({ ref: 'BookAddType' })

export type BookAddType = z.infer<typeof BookAddTypeSchema>

export const AddBookOptionsSchema = z
  .strictObject({
    addType: BookAddTypeSchema.exactOptional(),
    searchForNewBook: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AddBookOptions' })

export type AddBookOptions = z.infer<typeof AddBookOptionsSchema>

export const AllowFingerprintingSchema = z
  .enum(['never', 'newFiles', 'allFiles'])
  .meta({ ref: 'AllowFingerprinting' })

export type AllowFingerprinting = z.infer<typeof AllowFingerprintingSchema>

export const ApiInfoResourceSchema = z
  .strictObject({
    current: z.string().nullable().exactOptional(),
    deprecated: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'ApiInfoResource' })

export type ApiInfoResource = z.infer<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = z.enum(['add', 'remove', 'replace']).meta({ ref: 'ApplyTags' })

export type ApplyTags = z.infer<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = z
  .enum(['enabled', 'disabledForLocalAddresses'])
  .meta({ ref: 'AuthenticationRequiredType' })

export type AuthenticationRequiredType = z.infer<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = z
  .enum(['none', 'basic', 'forms', 'external'])
  .meta({ ref: 'AuthenticationType' })

export type AuthenticationType = z.infer<typeof AuthenticationTypeSchema>

export const NewItemMonitorTypesSchema = z
  .enum(['all', 'none', 'new'])
  .meta({ ref: 'NewItemMonitorTypes' })

export type NewItemMonitorTypes = z.infer<typeof NewItemMonitorTypesSchema>

export const AuthorStatusTypeSchema = z
  .enum(['continuing', 'ended'])
  .meta({ ref: 'AuthorStatusType' })

export type AuthorStatusType = z.infer<typeof AuthorStatusTypeSchema>

export const MediaCoverTypesSchema = z
  .enum([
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
  ])
  .meta({ ref: 'MediaCoverTypes' })

export type MediaCoverTypes = z.infer<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = z
  .strictObject({
    url: z.string().nullable().exactOptional(),
    coverType: MediaCoverTypesSchema.exactOptional(),
    extension: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    remoteUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MediaCover' })

export type MediaCover = z.infer<typeof MediaCoverSchema>

export const LinksSchema = z
  .strictObject({
    url: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Links' })

export type Links = z.infer<typeof LinksSchema>

export const RatingsSchema = z
  .strictObject({
    votes: z.int32().exactOptional(),
    value: z.number().exactOptional(),
    popularity: z.number().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Ratings' })

export type Ratings = z.infer<typeof RatingsSchema>

export const AuthorMetadataSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    foreignAuthorId: z.string().nullable().exactOptional(),
    titleSlug: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    sortName: z.string().nullable().exactOptional(),
    nameLastFirst: z.string().nullable().exactOptional(),
    sortNameLastFirst: z.string().nullable().exactOptional(),
    aliases: z.array(z.string()).nullable().exactOptional(),
    overview: z.string().nullable().exactOptional(),
    disambiguation: z.string().nullable().exactOptional(),
    gender: z.string().nullable().exactOptional(),
    hometown: z.string().nullable().exactOptional(),
    born: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    died: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    status: AuthorStatusTypeSchema.exactOptional(),
    images: z.array(MediaCoverSchema).nullable().exactOptional(),
    links: z.array(LinksSchema).nullable().exactOptional(),
    genres: z.array(z.string()).nullable().exactOptional(),
    ratings: RatingsSchema.exactOptional(),
  })
  .meta({ ref: 'AuthorMetadata' })

export type AuthorMetadata = z.infer<typeof AuthorMetadataSchema>

export const AuthorMetadataLazyLoadedSchema = z
  .strictObject({
    value: AuthorMetadataSchema.exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AuthorMetadataLazyLoaded' })

export type AuthorMetadataLazyLoaded = z.infer<typeof AuthorMetadataLazyLoadedSchema>

export const ICustomFormatSpecificationSchema = z
  .strictObject({
    order: z.int32().meta({ readOnly: true }).exactOptional(),
    infoLink: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    implementationName: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().exactOptional(),
    negate: z.boolean().exactOptional(),
    required: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ICustomFormatSpecification' })

export type ICustomFormatSpecification = z.infer<typeof ICustomFormatSpecificationSchema>

export const CustomFormatSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    includeCustomFormatWhenRenaming: z.boolean().exactOptional(),
    specifications: z.array(ICustomFormatSpecificationSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'CustomFormat' })

export type CustomFormat = z.infer<typeof CustomFormatSchema>

export const ProfileFormatItemSchema = z
  .strictObject({ format: CustomFormatSchema.exactOptional(), score: z.int32().exactOptional() })
  .meta({ ref: 'ProfileFormatItem' })

export type ProfileFormatItem = z.infer<typeof ProfileFormatItemSchema>

export const QualitySchema = z
  .strictObject({ id: z.int32().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'Quality' })

export type Quality = z.infer<typeof QualitySchema>

type QualityProfileQualityItemType = {
  id?: number
  name?: string | null
  quality?: z.infer<typeof QualitySchema>
  items?: QualityProfileQualityItemType[] | null
  allowed?: boolean
}

export const QualityProfileQualityItemSchema: z.ZodType<QualityProfileQualityItemType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    quality: QualitySchema.exactOptional(),
    items: z
      .array(z.lazy(() => QualityProfileQualityItemSchema))
      .nullable()
      .exactOptional(),
    allowed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'QualityProfileQualityItem' })

export type QualityProfileQualityItem = z.infer<typeof QualityProfileQualityItemSchema>

export const QualityProfileSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    upgradeAllowed: z.boolean().exactOptional(),
    cutoff: z.int32().exactOptional(),
    minFormatScore: z.int32().exactOptional(),
    cutoffFormatScore: z.int32().exactOptional(),
    formatItems: z.array(ProfileFormatItemSchema).nullable().exactOptional(),
    items: z.array(QualityProfileQualityItemSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'QualityProfile' })

export type QualityProfile = z.infer<typeof QualityProfileSchema>

export const QualityProfileLazyLoadedSchema = z
  .strictObject({
    value: QualityProfileSchema.exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'QualityProfileLazyLoaded' })

export type QualityProfileLazyLoaded = z.infer<typeof QualityProfileLazyLoadedSchema>

export const MetadataProfileSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    minPopularity: z.number().exactOptional(),
    skipMissingDate: z.boolean().exactOptional(),
    skipMissingIsbn: z.boolean().exactOptional(),
    skipPartsAndSets: z.boolean().exactOptional(),
    skipSeriesSecondary: z.boolean().exactOptional(),
    allowedLanguages: z.string().nullable().exactOptional(),
    minPages: z.int32().exactOptional(),
    ignored: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'MetadataProfile' })

export type MetadataProfile = z.infer<typeof MetadataProfileSchema>

export const MetadataProfileLazyLoadedSchema = z
  .strictObject({
    value: MetadataProfileSchema.exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'MetadataProfileLazyLoaded' })

export type MetadataProfileLazyLoaded = z.infer<typeof MetadataProfileLazyLoadedSchema>

export const RevisionSchema = z
  .strictObject({
    version: z.int32().exactOptional(),
    real: z.int32().exactOptional(),
    isRepack: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Revision' })

export type Revision = z.infer<typeof RevisionSchema>

export const QualityModelSchema = z
  .strictObject({
    quality: QualitySchema.exactOptional(),
    revision: RevisionSchema.exactOptional(),
  })
  .meta({ ref: 'QualityModel' })

export type QualityModel = z.infer<typeof QualityModelSchema>

export const IndexerFlagsSchema = z
  .enum([
    'freeleech',
    'halfleech',
    'doubleUpload',
    'internal',
    'scene',
    'freeleech75',
    'freeleech25',
  ])
  .meta({ ref: 'IndexerFlags' })

export type IndexerFlags = z.infer<typeof IndexerFlagsSchema>

export const MediaInfoModelSchema = z
  .strictObject({
    audioFormat: z.string().nullable().exactOptional(),
    audioBitrate: z.int32().exactOptional(),
    audioChannels: z.int32().exactOptional(),
    audioBits: z.int32().exactOptional(),
    audioSampleRate: z.int32().exactOptional(),
  })
  .meta({ ref: 'MediaInfoModel' })

export type MediaInfoModel = z.infer<typeof MediaInfoModelSchema>

type AuthorType = {
  id?: number
  authorMetadataId?: number
  cleanName?: string | null
  monitored?: boolean
  monitorNewItems?: z.infer<typeof NewItemMonitorTypesSchema>
  lastInfoSync?: string | null
  path?: string | null
  rootFolderPath?: string | null
  added?: string
  qualityProfileId?: number
  metadataProfileId?: number
  tags?: number[] | null
  addOptions?: z.infer<typeof AddAuthorOptionsSchema>
  metadata?: z.infer<typeof AuthorMetadataLazyLoadedSchema>
  qualityProfile?: z.infer<typeof QualityProfileLazyLoadedSchema>
  metadataProfile?: z.infer<typeof MetadataProfileLazyLoadedSchema>
  books?: z.infer<typeof BookListLazyLoadedSchema>
  series?: z.infer<typeof SeriesListLazyLoadedSchema>
  name?: string | null
  foreignAuthorId?: string | null
}

export const AuthorSchema: z.ZodType<AuthorType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    authorMetadataId: z.int32().exactOptional(),
    cleanName: z.string().nullable().exactOptional(),
    monitored: z.boolean().exactOptional(),
    monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
    lastInfoSync: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    added: z.iso.datetime({ offset: true }).exactOptional(),
    qualityProfileId: z.int32().exactOptional(),
    metadataProfileId: z.int32().exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    addOptions: AddAuthorOptionsSchema.exactOptional(),
    metadata: AuthorMetadataLazyLoadedSchema.exactOptional(),
    qualityProfile: QualityProfileLazyLoadedSchema.exactOptional(),
    metadataProfile: MetadataProfileLazyLoadedSchema.exactOptional(),
    books: z.lazy(() => BookListLazyLoadedSchema).exactOptional(),
    series: z.lazy(() => SeriesListLazyLoadedSchema).exactOptional(),
    name: z.string().nullable().exactOptional(),
    foreignAuthorId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Author' })

export type Author = z.infer<typeof AuthorSchema>

type BookListLazyLoadedType = { value?: z.infer<typeof BookSchema>[] | null; isLoaded?: boolean }

export const BookListLazyLoadedSchema: z.ZodType<BookListLazyLoadedType> = z
  .strictObject({
    value: z
      .array(z.lazy(() => BookSchema))
      .nullable()
      .meta({ readOnly: true })
      .exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'BookListLazyLoaded' })

export type BookListLazyLoaded = z.infer<typeof BookListLazyLoadedSchema>

type BookType = {
  id?: number
  authorMetadataId?: number
  foreignBookId?: string | null
  foreignEditionId?: string | null
  titleSlug?: string | null
  title?: string | null
  releaseDate?: string | null
  links?: z.infer<typeof LinksSchema>[] | null
  genres?: string[] | null
  relatedBooks?: number[] | null
  ratings?: z.infer<typeof RatingsSchema>
  lastSearchTime?: string | null
  cleanTitle?: string | null
  monitored?: boolean
  anyEditionOk?: boolean
  lastInfoSync?: string | null
  added?: string
  addOptions?: z.infer<typeof AddBookOptionsSchema>
  authorMetadata?: z.infer<typeof AuthorMetadataLazyLoadedSchema>
  author?: z.infer<typeof AuthorLazyLoadedSchema>
  editions?: z.infer<typeof EditionListLazyLoadedSchema>
  bookFiles?: z.infer<typeof BookFileListLazyLoadedSchema>
  seriesLinks?: z.infer<typeof SeriesBookLinkListLazyLoadedSchema>
}

export const BookSchema: z.ZodType<BookType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    authorMetadataId: z.int32().exactOptional(),
    foreignBookId: z.string().nullable().exactOptional(),
    foreignEditionId: z.string().nullable().exactOptional(),
    titleSlug: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    links: z.array(LinksSchema).nullable().exactOptional(),
    genres: z.array(z.string()).nullable().exactOptional(),
    relatedBooks: z.array(z.int32()).nullable().exactOptional(),
    ratings: RatingsSchema.exactOptional(),
    lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    cleanTitle: z.string().nullable().exactOptional(),
    monitored: z.boolean().exactOptional(),
    anyEditionOk: z.boolean().exactOptional(),
    lastInfoSync: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    added: z.iso.datetime({ offset: true }).exactOptional(),
    addOptions: AddBookOptionsSchema.exactOptional(),
    authorMetadata: AuthorMetadataLazyLoadedSchema.exactOptional(),
    author: z.lazy(() => AuthorLazyLoadedSchema).exactOptional(),
    editions: z.lazy(() => EditionListLazyLoadedSchema).exactOptional(),
    bookFiles: z.lazy(() => BookFileListLazyLoadedSchema).exactOptional(),
    seriesLinks: z.lazy(() => SeriesBookLinkListLazyLoadedSchema).exactOptional(),
  })
  .meta({ ref: 'Book' })

export type Book = z.infer<typeof BookSchema>

type AuthorLazyLoadedType = { value?: z.infer<typeof AuthorSchema>; isLoaded?: boolean }

export const AuthorLazyLoadedSchema: z.ZodType<AuthorLazyLoadedType> = z
  .strictObject({
    value: z.lazy(() => AuthorSchema).exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AuthorLazyLoaded' })

export type AuthorLazyLoaded = z.infer<typeof AuthorLazyLoadedSchema>

type EditionListLazyLoadedType = {
  value?: z.infer<typeof EditionSchema>[] | null
  isLoaded?: boolean
}

export const EditionListLazyLoadedSchema: z.ZodType<EditionListLazyLoadedType> = z
  .strictObject({
    value: z
      .array(z.lazy(() => EditionSchema))
      .nullable()
      .meta({ readOnly: true })
      .exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'EditionListLazyLoaded' })

export type EditionListLazyLoaded = z.infer<typeof EditionListLazyLoadedSchema>

type EditionType = {
  id?: number
  bookId?: number
  foreignEditionId?: string | null
  titleSlug?: string | null
  isbn13?: string | null
  asin?: string | null
  title?: string | null
  language?: string | null
  overview?: string | null
  format?: string | null
  isEbook?: boolean
  disambiguation?: string | null
  publisher?: string | null
  pageCount?: number
  releaseDate?: string | null
  images?: z.infer<typeof MediaCoverSchema>[] | null
  links?: z.infer<typeof LinksSchema>[] | null
  ratings?: z.infer<typeof RatingsSchema>
  monitored?: boolean
  manualAdd?: boolean
  book?: z.infer<typeof BookLazyLoadedSchema>
  bookFiles?: z.infer<typeof BookFileListLazyLoadedSchema>
}

export const EditionSchema: z.ZodType<EditionType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    bookId: z.int32().exactOptional(),
    foreignEditionId: z.string().nullable().exactOptional(),
    titleSlug: z.string().nullable().exactOptional(),
    isbn13: z.string().nullable().exactOptional(),
    asin: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    language: z.string().nullable().exactOptional(),
    overview: z.string().nullable().exactOptional(),
    format: z.string().nullable().exactOptional(),
    isEbook: z.boolean().exactOptional(),
    disambiguation: z.string().nullable().exactOptional(),
    publisher: z.string().nullable().exactOptional(),
    pageCount: z.int32().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    images: z.array(MediaCoverSchema).nullable().exactOptional(),
    links: z.array(LinksSchema).nullable().exactOptional(),
    ratings: RatingsSchema.exactOptional(),
    monitored: z.boolean().exactOptional(),
    manualAdd: z.boolean().exactOptional(),
    book: z.lazy(() => BookLazyLoadedSchema).exactOptional(),
    bookFiles: z.lazy(() => BookFileListLazyLoadedSchema).exactOptional(),
  })
  .meta({ ref: 'Edition' })

export type Edition = z.infer<typeof EditionSchema>

type BookLazyLoadedType = { value?: z.infer<typeof BookSchema>; isLoaded?: boolean }

export const BookLazyLoadedSchema: z.ZodType<BookLazyLoadedType> = z
  .strictObject({
    value: z.lazy(() => BookSchema).exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'BookLazyLoaded' })

export type BookLazyLoaded = z.infer<typeof BookLazyLoadedSchema>

type BookFileListLazyLoadedType = {
  value?: z.infer<typeof BookFileSchema>[] | null
  isLoaded?: boolean
}

export const BookFileListLazyLoadedSchema: z.ZodType<BookFileListLazyLoadedType> = z
  .strictObject({
    value: z
      .array(z.lazy(() => BookFileSchema))
      .nullable()
      .meta({ readOnly: true })
      .exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'BookFileListLazyLoaded' })

export type BookFileListLazyLoaded = z.infer<typeof BookFileListLazyLoadedSchema>

type BookFileType = {
  id?: number
  path?: string | null
  size?: number
  modified?: string
  dateAdded?: string
  originalFilePath?: string | null
  sceneName?: string | null
  releaseGroup?: string | null
  quality?: z.infer<typeof QualityModelSchema>
  indexerFlags?: z.infer<typeof IndexerFlagsSchema>
  mediaInfo?: z.infer<typeof MediaInfoModelSchema>
  editionId?: number
  calibreId?: number
  part?: number
  author?: z.infer<typeof AuthorLazyLoadedSchema>
  edition?: z.infer<typeof EditionLazyLoadedSchema>
  partCount?: number
}

export const BookFileSchema: z.ZodType<BookFileType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    modified: z.iso.datetime({ offset: true }).exactOptional(),
    dateAdded: z.iso.datetime({ offset: true }).exactOptional(),
    originalFilePath: z.string().nullable().exactOptional(),
    sceneName: z.string().nullable().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    indexerFlags: IndexerFlagsSchema.exactOptional(),
    mediaInfo: MediaInfoModelSchema.exactOptional(),
    editionId: z.int32().exactOptional(),
    calibreId: z.int32().exactOptional(),
    part: z.int32().exactOptional(),
    author: z.lazy(() => AuthorLazyLoadedSchema).exactOptional(),
    edition: z.lazy(() => EditionLazyLoadedSchema).exactOptional(),
    partCount: z.int32().exactOptional(),
  })
  .meta({ ref: 'BookFile' })

export type BookFile = z.infer<typeof BookFileSchema>

type EditionLazyLoadedType = { value?: z.infer<typeof EditionSchema>; isLoaded?: boolean }

export const EditionLazyLoadedSchema: z.ZodType<EditionLazyLoadedType> = z
  .strictObject({
    value: z.lazy(() => EditionSchema).exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'EditionLazyLoaded' })

export type EditionLazyLoaded = z.infer<typeof EditionLazyLoadedSchema>

type SeriesBookLinkListLazyLoadedType = {
  value?: z.infer<typeof SeriesBookLinkSchema>[] | null
  isLoaded?: boolean
}

export const SeriesBookLinkListLazyLoadedSchema: z.ZodType<SeriesBookLinkListLazyLoadedType> = z
  .strictObject({
    value: z
      .array(z.lazy(() => SeriesBookLinkSchema))
      .nullable()
      .meta({ readOnly: true })
      .exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'SeriesBookLinkListLazyLoaded' })

export type SeriesBookLinkListLazyLoaded = z.infer<typeof SeriesBookLinkListLazyLoadedSchema>

type SeriesBookLinkType = {
  id?: number
  position?: string | null
  seriesPosition?: number
  seriesId?: number
  bookId?: number
  isPrimary?: boolean
  series?: z.infer<typeof SeriesLazyLoadedSchema>
  book?: z.infer<typeof BookLazyLoadedSchema>
}

export const SeriesBookLinkSchema: z.ZodType<SeriesBookLinkType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    position: z.string().nullable().exactOptional(),
    seriesPosition: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    bookId: z.int32().exactOptional(),
    isPrimary: z.boolean().exactOptional(),
    series: z.lazy(() => SeriesLazyLoadedSchema).exactOptional(),
    book: z.lazy(() => BookLazyLoadedSchema).exactOptional(),
  })
  .meta({ ref: 'SeriesBookLink' })

export type SeriesBookLink = z.infer<typeof SeriesBookLinkSchema>

type SeriesLazyLoadedType = { value?: z.infer<typeof SeriesSchema>; isLoaded?: boolean }

export const SeriesLazyLoadedSchema: z.ZodType<SeriesLazyLoadedType> = z
  .strictObject({
    value: z.lazy(() => SeriesSchema).exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'SeriesLazyLoaded' })

export type SeriesLazyLoaded = z.infer<typeof SeriesLazyLoadedSchema>

type SeriesType = {
  id?: number
  foreignSeriesId?: string | null
  title?: string | null
  description?: string | null
  numbered?: boolean
  workCount?: number
  primaryWorkCount?: number
  linkItems?: z.infer<typeof SeriesBookLinkListLazyLoadedSchema>
  books?: z.infer<typeof BookListLazyLoadedSchema>
  foreignAuthorId?: string | null
}

export const SeriesSchema: z.ZodType<SeriesType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    foreignSeriesId: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    numbered: z.boolean().exactOptional(),
    workCount: z.int32().exactOptional(),
    primaryWorkCount: z.int32().exactOptional(),
    linkItems: z.lazy(() => SeriesBookLinkListLazyLoadedSchema).exactOptional(),
    books: z.lazy(() => BookListLazyLoadedSchema).exactOptional(),
    foreignAuthorId: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Series' })

export type Series = z.infer<typeof SeriesSchema>

type SeriesListLazyLoadedType = {
  value?: z.infer<typeof SeriesSchema>[] | null
  isLoaded?: boolean
}

export const SeriesListLazyLoadedSchema: z.ZodType<SeriesListLazyLoadedType> = z
  .strictObject({
    value: z
      .array(z.lazy(() => SeriesSchema))
      .nullable()
      .meta({ readOnly: true })
      .exactOptional(),
    isLoaded: z.boolean().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'SeriesListLazyLoaded' })

export type SeriesListLazyLoaded = z.infer<typeof SeriesListLazyLoadedSchema>

export const AuthorEditorResourceSchema = z
  .strictObject({
    authorIds: z.array(z.int32()).nullable().exactOptional(),
    monitored: z.boolean().nullable().exactOptional(),
    monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
    qualityProfileId: z.int32().nullable().exactOptional(),
    metadataProfileId: z.int32().nullable().exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    moveFiles: z.boolean().exactOptional(),
    deleteFiles: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AuthorEditorResource' })

export type AuthorEditorResource = z.infer<typeof AuthorEditorResourceSchema>

export const AuthorStatisticsResourceSchema = z
  .strictObject({
    bookFileCount: z.int32().exactOptional(),
    bookCount: z.int32().exactOptional(),
    availableBookCount: z.int32().exactOptional(),
    totalBookCount: z.int32().exactOptional(),
    sizeOnDisk: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    percentOfBooks: z.number().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'AuthorStatisticsResource' })

export type AuthorStatisticsResource = z.infer<typeof AuthorStatisticsResourceSchema>

export const AuthorResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    authorMetadataId: z.int32().exactOptional(),
    status: AuthorStatusTypeSchema.exactOptional(),
    ended: z.boolean().meta({ readOnly: true }).exactOptional(),
    authorName: z.string().nullable().exactOptional(),
    authorNameLastFirst: z.string().nullable().exactOptional(),
    foreignAuthorId: z.string().nullable().exactOptional(),
    titleSlug: z.string().nullable().exactOptional(),
    overview: z.string().nullable().exactOptional(),
    disambiguation: z.string().nullable().exactOptional(),
    links: z.array(LinksSchema).nullable().exactOptional(),
    nextBook: BookSchema.exactOptional(),
    lastBook: BookSchema.exactOptional(),
    images: z.array(MediaCoverSchema).nullable().exactOptional(),
    remotePoster: z.string().nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    qualityProfileId: z.int32().exactOptional(),
    metadataProfileId: z.int32().exactOptional(),
    monitored: z.boolean().exactOptional(),
    monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    folder: z.string().nullable().exactOptional(),
    genres: z.array(z.string()).nullable().exactOptional(),
    cleanName: z.string().nullable().exactOptional(),
    sortName: z.string().nullable().exactOptional(),
    sortNameLastFirst: z.string().nullable().exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    added: z.iso.datetime({ offset: true }).exactOptional(),
    addOptions: AddAuthorOptionsSchema.exactOptional(),
    ratings: RatingsSchema.exactOptional(),
    statistics: AuthorStatisticsResourceSchema.exactOptional(),
  })
  .meta({ ref: 'AuthorResource' })

export type AuthorResource = z.infer<typeof AuthorResourceSchema>

export const AuthorTitleInfoSchema = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    titleWithoutYear: z.string().nullable().exactOptional(),
    year: z.int32().exactOptional(),
  })
  .meta({ ref: 'AuthorTitleInfo' })

export type AuthorTitleInfo = z.infer<typeof AuthorTitleInfoSchema>

export const BackupTypeSchema = z
  .enum(['scheduled', 'manual', 'update'])
  .meta({ ref: 'BackupType' })

export type BackupType = z.infer<typeof BackupTypeSchema>

export const BackupResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    type: BackupTypeSchema.exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    time: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'BackupResource' })

export type BackupResource = z.infer<typeof BackupResourceSchema>

export const BlocklistBulkResourceSchema = z
  .strictObject({ ids: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'BlocklistBulkResource' })

export type BlocklistBulkResource = z.infer<typeof BlocklistBulkResourceSchema>

export const SelectOptionSchema = z
  .strictObject({
    value: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    order: z.int32().exactOptional(),
    hint: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SelectOption' })

export type SelectOption = z.infer<typeof SelectOptionSchema>

export const FieldSchema = z
  .strictObject({
    order: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    unit: z.string().nullable().exactOptional(),
    helpText: z.string().nullable().exactOptional(),
    helpTextWarning: z.string().nullable().exactOptional(),
    helpLink: z.string().nullable().exactOptional(),
    value: z.any().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
    advanced: z.boolean().exactOptional(),
    selectOptions: z.array(SelectOptionSchema).nullable().exactOptional(),
    selectOptionsProviderAction: z.string().nullable().exactOptional(),
    section: z.string().nullable().exactOptional(),
    hidden: z.string().nullable().exactOptional(),
    placeholder: z.string().nullable().exactOptional(),
    isFloat: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

type CustomFormatSpecificationSchemaType = {
  id?: number
  name?: string | null
  implementation?: string | null
  implementationName?: string | null
  infoLink?: string | null
  negate?: boolean
  required?: boolean
  fields?: z.infer<typeof FieldSchema>[] | null
  presets?: CustomFormatSpecificationSchemaType[] | null
}

export const CustomFormatSpecificationSchemaSchema: z.ZodType<CustomFormatSpecificationSchemaType> =
  z
    .strictObject({
      id: z.int32().exactOptional(),
      name: z.string().nullable().exactOptional(),
      implementation: z.string().nullable().exactOptional(),
      implementationName: z.string().nullable().exactOptional(),
      infoLink: z.string().nullable().exactOptional(),
      negate: z.boolean().exactOptional(),
      required: z.boolean().exactOptional(),
      fields: z.array(FieldSchema).nullable().exactOptional(),
      presets: z
        .array(z.lazy(() => CustomFormatSpecificationSchemaSchema))
        .nullable()
        .exactOptional(),
    })
    .meta({ ref: 'CustomFormatSpecificationSchema' })

export type CustomFormatSpecificationSchema = z.infer<typeof CustomFormatSpecificationSchemaSchema>

export const CustomFormatResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
    specifications: z.array(CustomFormatSpecificationSchemaSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'CustomFormatResource' })

export type CustomFormatResource = z.infer<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = z
  .enum(['unknown', 'usenet', 'torrent'])
  .meta({ ref: 'DownloadProtocol' })

export type DownloadProtocol = z.infer<typeof DownloadProtocolSchema>

export const BlocklistResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    authorId: z.int32().exactOptional(),
    bookIds: z.array(z.int32()).nullable().exactOptional(),
    sourceTitle: z.string().nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    indexer: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    author: AuthorResourceSchema.exactOptional(),
  })
  .meta({ ref: 'BlocklistResource' })

export type BlocklistResource = z.infer<typeof BlocklistResourceSchema>

export const SortDirectionSchema = z
  .enum(['default', 'ascending', 'descending'])
  .meta({ ref: 'SortDirection' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(BlocklistResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BlocklistResourcePagingResource' })

export type BlocklistResourcePagingResource = z.infer<typeof BlocklistResourcePagingResourceSchema>

export const BookEditorResourceSchema = z
  .strictObject({
    bookIds: z.array(z.int32()).nullable().exactOptional(),
    monitored: z.boolean().nullable().exactOptional(),
    deleteFiles: z.boolean().nullable().exactOptional(),
    addImportListExclusion: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'BookEditorResource' })

export type BookEditorResource = z.infer<typeof BookEditorResourceSchema>

export const BookFileListResourceSchema = z
  .strictObject({
    bookFileIds: z.array(z.int32()).nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
  })
  .meta({ ref: 'BookFileListResource' })

export type BookFileListResource = z.infer<typeof BookFileListResourceSchema>

export const MediaInfoResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    audioChannels: z.number().exactOptional(),
    audioBitRate: z.string().nullable().exactOptional(),
    audioCodec: z.string().nullable().exactOptional(),
    audioBits: z.string().nullable().exactOptional(),
    audioSampleRate: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MediaInfoResource' })

export type MediaInfoResource = z.infer<typeof MediaInfoResourceSchema>

export const IsoCountrySchema = z
  .strictObject({
    twoLetterCode: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'IsoCountry' })

export type IsoCountry = z.infer<typeof IsoCountrySchema>

export const ParsedTrackInfoSchema = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    cleanTitle: z.string().nullable().exactOptional(),
    authors: z.array(z.string()).nullable().exactOptional(),
    authorTitle: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    bookTitle: z.string().nullable().exactOptional(),
    seriesTitle: z.string().nullable().exactOptional(),
    seriesIndex: z.string().nullable().exactOptional(),
    isbn: z.string().nullable().exactOptional(),
    asin: z.string().nullable().exactOptional(),
    goodreadsId: z.string().nullable().exactOptional(),
    authorMBId: z.string().nullable().exactOptional(),
    bookMBId: z.string().nullable().exactOptional(),
    releaseMBId: z.string().nullable().exactOptional(),
    recordingMBId: z.string().nullable().exactOptional(),
    trackMBId: z.string().nullable().exactOptional(),
    discNumber: z.int32().exactOptional(),
    discCount: z.int32().exactOptional(),
    country: IsoCountrySchema.exactOptional(),
    year: z.int32().exactOptional(),
    publisher: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    source: z.string().nullable().exactOptional(),
    catalogNumber: z.string().nullable().exactOptional(),
    disambiguation: z.string().nullable().exactOptional(),
    duration: z.string().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    mediaInfo: MediaInfoModelSchema.exactOptional(),
    trackNumbers: z.array(z.int32()).nullable().exactOptional(),
    language: z.string().nullable().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    releaseHash: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ParsedTrackInfo' })

export type ParsedTrackInfo = z.infer<typeof ParsedTrackInfoSchema>

export const BookFileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    authorId: z.int32().exactOptional(),
    bookId: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    dateAdded: z.iso.datetime({ offset: true }).exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    qualityWeight: z.int32().exactOptional(),
    indexerFlags: z.int32().nullable().exactOptional(),
    mediaInfo: MediaInfoResourceSchema.exactOptional(),
    qualityCutoffNotMet: z.boolean().exactOptional(),
    audioTags: ParsedTrackInfoSchema.exactOptional(),
  })
  .meta({ ref: 'BookFileResource' })

export type BookFileResource = z.infer<typeof BookFileResourceSchema>

export const BookStatisticsResourceSchema = z
  .strictObject({
    bookFileCount: z.int32().exactOptional(),
    bookCount: z.int32().exactOptional(),
    totalBookCount: z.int32().exactOptional(),
    sizeOnDisk: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    percentOfBooks: z.number().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'BookStatisticsResource' })

export type BookStatisticsResource = z.infer<typeof BookStatisticsResourceSchema>

export const EditionResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    bookId: z.int32().exactOptional(),
    foreignEditionId: z.string().nullable().exactOptional(),
    titleSlug: z.string().nullable().exactOptional(),
    isbn13: z.string().nullable().exactOptional(),
    asin: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    language: z.string().nullable().exactOptional(),
    overview: z.string().nullable().exactOptional(),
    format: z.string().nullable().exactOptional(),
    isEbook: z.boolean().exactOptional(),
    disambiguation: z.string().nullable().exactOptional(),
    publisher: z.string().nullable().exactOptional(),
    pageCount: z.int32().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    images: z.array(MediaCoverSchema).nullable().exactOptional(),
    links: z.array(LinksSchema).nullable().exactOptional(),
    ratings: RatingsSchema.exactOptional(),
    monitored: z.boolean().exactOptional(),
    manualAdd: z.boolean().exactOptional(),
    remoteCover: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'EditionResource' })

export type EditionResource = z.infer<typeof EditionResourceSchema>

export const BookResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    authorTitle: z.string().nullable().exactOptional(),
    seriesTitle: z.string().nullable().exactOptional(),
    disambiguation: z.string().nullable().exactOptional(),
    overview: z.string().nullable().exactOptional(),
    authorId: z.int32().exactOptional(),
    foreignBookId: z.string().nullable().exactOptional(),
    foreignEditionId: z.string().nullable().exactOptional(),
    titleSlug: z.string().nullable().exactOptional(),
    monitored: z.boolean().exactOptional(),
    anyEditionOk: z.boolean().exactOptional(),
    ratings: RatingsSchema.exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    pageCount: z.int32().exactOptional(),
    genres: z.array(z.string()).nullable().exactOptional(),
    author: AuthorResourceSchema.exactOptional(),
    images: z.array(MediaCoverSchema).nullable().exactOptional(),
    links: z.array(LinksSchema).nullable().exactOptional(),
    statistics: BookStatisticsResourceSchema.exactOptional(),
    added: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    addOptions: AddBookOptionsSchema.exactOptional(),
    remoteCover: z.string().nullable().exactOptional(),
    lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    editions: z.array(EditionResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BookResource' })

export type BookResource = z.infer<typeof BookResourceSchema>

export const BookResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(BookResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BookResourcePagingResource' })

export type BookResourcePagingResource = z.infer<typeof BookResourcePagingResourceSchema>

export const BooksMonitoredResourceSchema = z
  .strictObject({
    bookIds: z.array(z.int32()).nullable().exactOptional(),
    monitored: z.boolean().exactOptional(),
  })
  .meta({ ref: 'BooksMonitoredResource' })

export type BooksMonitoredResource = z.infer<typeof BooksMonitoredResourceSchema>

export const BookshelfAuthorResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    monitored: z.boolean().nullable().exactOptional(),
    books: z.array(BookResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BookshelfAuthorResource' })

export type BookshelfAuthorResource = z.infer<typeof BookshelfAuthorResourceSchema>

export const MonitoringOptionsSchema = z
  .strictObject({
    monitor: MonitorTypesSchema.exactOptional(),
    booksToMonitor: z.array(z.string()).nullable().exactOptional(),
    monitored: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MonitoringOptions' })

export type MonitoringOptions = z.infer<typeof MonitoringOptionsSchema>

export const BookshelfResourceSchema = z
  .strictObject({
    authors: z.array(BookshelfAuthorResourceSchema).nullable().exactOptional(),
    monitoringOptions: MonitoringOptionsSchema.exactOptional(),
    monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
  })
  .meta({ ref: 'BookshelfResource' })

export type BookshelfResource = z.infer<typeof BookshelfResourceSchema>

export const CertificateValidationTypeSchema = z
  .enum(['enabled', 'disabledForLocalAddresses', 'disabled'])
  .meta({ ref: 'CertificateValidationType' })

export type CertificateValidationType = z.infer<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = z
  .enum(['unspecified', 'manual', 'scheduled'])
  .meta({ ref: 'CommandTrigger' })

export type CommandTrigger = z.infer<typeof CommandTriggerSchema>

export const CommandSchema = z
  .strictObject({
    sendUpdatesToClient: z.boolean().exactOptional(),
    updateScheduledTask: z.boolean().meta({ readOnly: true }).exactOptional(),
    completionMessage: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    requiresDiskAccess: z.boolean().meta({ readOnly: true }).exactOptional(),
    isExclusive: z.boolean().meta({ readOnly: true }).exactOptional(),
    isTypeExclusive: z.boolean().meta({ readOnly: true }).exactOptional(),
    isLongRunning: z.boolean().meta({ readOnly: true }).exactOptional(),
    name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
    lastExecutionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lastStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    trigger: CommandTriggerSchema.exactOptional(),
    suppressMessages: z.boolean().exactOptional(),
    clientUserAgent: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Command' })

export type Command = z.infer<typeof CommandSchema>

export const CommandPrioritySchema = z
  .enum(['normal', 'high', 'low'])
  .meta({ ref: 'CommandPriority' })

export type CommandPriority = z.infer<typeof CommandPrioritySchema>

export const CommandStatusSchema = z
  .enum(['queued', 'started', 'completed', 'failed', 'aborted', 'cancelled', 'orphaned'])
  .meta({ ref: 'CommandStatus' })

export type CommandStatus = z.infer<typeof CommandStatusSchema>

export const CommandResultSchema = z
  .enum(['unknown', 'successful', 'unsuccessful'])
  .meta({ ref: 'CommandResult' })

export type CommandResult = z.infer<typeof CommandResultSchema>

export const CommandResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    commandName: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    body: CommandSchema.exactOptional(),
    priority: CommandPrioritySchema.exactOptional(),
    status: CommandStatusSchema.exactOptional(),
    result: CommandResultSchema.exactOptional(),
    queued: z.iso.datetime({ offset: true }).exactOptional(),
    started: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    ended: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    duration: z.string().nullable().exactOptional(),
    exception: z.string().nullable().exactOptional(),
    trigger: CommandTriggerSchema.exactOptional(),
    clientUserAgent: z.string().nullable().exactOptional(),
    stateChangeTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    sendUpdatesToClient: z.boolean().exactOptional(),
    updateScheduledTask: z.boolean().exactOptional(),
    lastExecutionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'CommandResource' })

export type CommandResource = z.infer<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    type: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    filters: z.array(z.record(z.string(), z.any())).nullable().exactOptional(),
  })
  .meta({ ref: 'CustomFilterResource' })

export type CustomFilterResource = z.infer<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = z.enum(['sqLite', 'postgreSQL']).meta({ ref: 'DatabaseType' })

export type DatabaseType = z.infer<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    enableUsenet: z.boolean().exactOptional(),
    enableTorrent: z.boolean().exactOptional(),
    preferredProtocol: DownloadProtocolSchema.exactOptional(),
    usenetDelay: z.int32().exactOptional(),
    torrentDelay: z.int32().exactOptional(),
    bypassIfHighestQuality: z.boolean().exactOptional(),
    bypassIfAboveCustomFormatScore: z.boolean().exactOptional(),
    minimumCustomFormatScore: z.int32().exactOptional(),
    order: z.int32().exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'DelayProfileResource' })

export type DelayProfileResource = z.infer<typeof DelayProfileResourceSchema>

export const DevelopmentConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    metadataSource: z.string().nullable().exactOptional(),
    consoleLogLevel: z.string().nullable().exactOptional(),
    logSql: z.boolean().exactOptional(),
    logRotate: z.int32().exactOptional(),
    filterSentryEvents: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DevelopmentConfigResource' })

export type DevelopmentConfigResource = z.infer<typeof DevelopmentConfigResourceSchema>

export const DiskSpaceResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    label: z.string().nullable().exactOptional(),
    freeSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'DiskSpaceResource' })

export type DiskSpaceResource = z.infer<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    enable: z.boolean().nullable().exactOptional(),
    priority: z.int32().nullable().exactOptional(),
    removeCompletedDownloads: z.boolean().nullable().exactOptional(),
    removeFailedDownloads: z.boolean().nullable().exactOptional(),
  })
  .meta({ ref: 'DownloadClientBulkResource' })

export type DownloadClientBulkResource = z.infer<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    downloadClientWorkingFolders: z.string().nullable().exactOptional(),
    enableCompletedDownloadHandling: z.boolean().exactOptional(),
    autoRedownloadFailed: z.boolean().exactOptional(),
    autoRedownloadFailedFromInteractiveSearch: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DownloadClientConfigResource' })

export type DownloadClientConfigResource = z.infer<typeof DownloadClientConfigResourceSchema>

export const ProviderMessageTypeSchema = z
  .enum(['info', 'warning', 'error'])
  .meta({ ref: 'ProviderMessageType' })

export type ProviderMessageType = z.infer<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = z
  .strictObject({
    message: z.string().nullable().exactOptional(),
    type: ProviderMessageTypeSchema.exactOptional(),
  })
  .meta({ ref: 'ProviderMessage' })

export type ProviderMessage = z.infer<typeof ProviderMessageSchema>

type DownloadClientResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: DownloadClientResourceType[] | null
  enable?: boolean
  protocol?: z.infer<typeof DownloadProtocolSchema>
  priority?: number
  removeCompletedDownloads?: boolean
  removeFailedDownloads?: boolean
}

export const DownloadClientResourceSchema: z.ZodType<DownloadClientResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => DownloadClientResourceSchema))
      .nullable()
      .exactOptional(),
    enable: z.boolean().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    priority: z.int32().exactOptional(),
    removeCompletedDownloads: z.boolean().exactOptional(),
    removeFailedDownloads: z.boolean().exactOptional(),
  })
  .meta({ ref: 'DownloadClientResource' })

export type DownloadClientResource = z.infer<typeof DownloadClientResourceSchema>

export const EntityHistoryEventTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'EntityHistoryEventType' })

export type EntityHistoryEventType = z.infer<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = z.enum(['none', 'bookReleaseDate']).meta({ ref: 'FileDateType' })

export type FileDateType = z.infer<typeof FileDateTypeSchema>

export const HealthCheckResultSchema = z
  .enum(['ok', 'notice', 'warning', 'error'])
  .meta({ ref: 'HealthCheckResult' })

export type HealthCheckResult = z.infer<typeof HealthCheckResultSchema>

export const HealthResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    source: z.string().nullable().exactOptional(),
    type: HealthCheckResultSchema.exactOptional(),
    message: z.string().nullable().exactOptional(),
    wikiUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'HealthResource' })

export type HealthResource = z.infer<typeof HealthResourceSchema>

export const HistoryResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    bookId: z.int32().exactOptional(),
    authorId: z.int32().exactOptional(),
    sourceTitle: z.string().nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    qualityCutoffNotMet: z.boolean().exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    eventType: EntityHistoryEventTypeSchema.exactOptional(),
    data: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
    book: BookResourceSchema.exactOptional(),
    author: AuthorResourceSchema.exactOptional(),
  })
  .meta({ ref: 'HistoryResource' })

export type HistoryResource = z.infer<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(HistoryResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'HistoryResourcePagingResource' })

export type HistoryResourcePagingResource = z.infer<typeof HistoryResourcePagingResourceSchema>

export const UpdateMechanismSchema = z
  .enum(['builtIn', 'script', 'external', 'apt', 'docker'])
  .meta({ ref: 'UpdateMechanism' })

export type UpdateMechanism = z.infer<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = z.enum(['http', 'socks4', 'socks5']).meta({ ref: 'ProxyType' })

export type ProxyType = z.infer<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    bindAddress: z.string().nullable().exactOptional(),
    port: z.int32().exactOptional(),
    sslPort: z.int32().exactOptional(),
    enableSsl: z.boolean().exactOptional(),
    launchBrowser: z.boolean().exactOptional(),
    authenticationMethod: AuthenticationTypeSchema.exactOptional(),
    authenticationRequired: AuthenticationRequiredTypeSchema.exactOptional(),
    analyticsEnabled: z.boolean().exactOptional(),
    username: z.string().nullable().exactOptional(),
    password: z.string().nullable().exactOptional(),
    passwordConfirmation: z.string().nullable().exactOptional(),
    logLevel: z.string().nullable().exactOptional(),
    consoleLogLevel: z.string().nullable().exactOptional(),
    branch: z.string().nullable().exactOptional(),
    apiKey: z.string().nullable().exactOptional(),
    sslCertPath: z.string().nullable().exactOptional(),
    sslCertPassword: z.string().nullable().exactOptional(),
    urlBase: z.string().nullable().exactOptional(),
    instanceName: z.string().nullable().exactOptional(),
    applicationUrl: z.string().nullable().exactOptional(),
    updateAutomatically: z.boolean().exactOptional(),
    updateMechanism: UpdateMechanismSchema.exactOptional(),
    updateScriptPath: z.string().nullable().exactOptional(),
    proxyEnabled: z.boolean().exactOptional(),
    proxyType: ProxyTypeSchema.exactOptional(),
    proxyHostname: z.string().nullable().exactOptional(),
    proxyPort: z.int32().exactOptional(),
    proxyUsername: z.string().nullable().exactOptional(),
    proxyPassword: z.string().nullable().exactOptional(),
    proxyBypassFilter: z.string().nullable().exactOptional(),
    proxyBypassLocalAddresses: z.boolean().exactOptional(),
    certificateValidation: CertificateValidationTypeSchema.exactOptional(),
    backupFolder: z.string().nullable().exactOptional(),
    backupInterval: z.int32().exactOptional(),
    backupRetention: z.int32().exactOptional(),
    trustCgnatIpAddresses: z.boolean().exactOptional(),
  })
  .meta({ ref: 'HostConfigResource' })

export type HostConfigResource = z.infer<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    enableAutomaticAdd: z.boolean().nullable().exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    qualityProfileId: z.int32().nullable().exactOptional(),
    metadataProfileId: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'ImportListBulkResource' })

export type ImportListBulkResource = z.infer<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    foreignId: z.string().nullable().exactOptional(),
    authorName: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ImportListExclusionResource' })

export type ImportListExclusionResource = z.infer<typeof ImportListExclusionResourceSchema>

export const ImportListMonitorTypeSchema = z
  .enum(['none', 'specificBook', 'entireAuthor'])
  .meta({ ref: 'ImportListMonitorType' })

export type ImportListMonitorType = z.infer<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = z
  .enum(['program', 'goodreads', 'other'])
  .meta({ ref: 'ImportListType' })

export type ImportListType = z.infer<typeof ImportListTypeSchema>

type ImportListResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: ImportListResourceType[] | null
  enableAutomaticAdd?: boolean
  shouldMonitor?: z.infer<typeof ImportListMonitorTypeSchema>
  shouldMonitorExisting?: boolean
  shouldSearch?: boolean
  rootFolderPath?: string | null
  monitorNewItems?: z.infer<typeof NewItemMonitorTypesSchema>
  qualityProfileId?: number
  metadataProfileId?: number
  listType?: z.infer<typeof ImportListTypeSchema>
  listOrder?: number
  minRefreshInterval?: string
}

export const ImportListResourceSchema: z.ZodType<ImportListResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => ImportListResourceSchema))
      .nullable()
      .exactOptional(),
    enableAutomaticAdd: z.boolean().exactOptional(),
    shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
    shouldMonitorExisting: z.boolean().exactOptional(),
    shouldSearch: z.boolean().exactOptional(),
    rootFolderPath: z.string().nullable().exactOptional(),
    monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
    qualityProfileId: z.int32().exactOptional(),
    metadataProfileId: z.int32().exactOptional(),
    listType: ImportListTypeSchema.exactOptional(),
    listOrder: z.int32().exactOptional(),
    minRefreshInterval: z.string().exactOptional(),
  })
  .meta({ ref: 'ImportListResource' })

export type ImportListResource = z.infer<typeof ImportListResourceSchema>

export const IndexerBulkResourceSchema = z
  .strictObject({
    ids: z.array(z.int32()).nullable().exactOptional(),
    tags: z.array(z.int32()).nullable().exactOptional(),
    applyTags: ApplyTagsSchema.exactOptional(),
    enableRss: z.boolean().nullable().exactOptional(),
    enableAutomaticSearch: z.boolean().nullable().exactOptional(),
    enableInteractiveSearch: z.boolean().nullable().exactOptional(),
    priority: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'IndexerBulkResource' })

export type IndexerBulkResource = z.infer<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    minimumAge: z.int32().exactOptional(),
    maximumSize: z.int32().exactOptional(),
    retention: z.int32().exactOptional(),
    rssSyncInterval: z.int32().exactOptional(),
  })
  .meta({ ref: 'IndexerConfigResource' })

export type IndexerConfigResource = z.infer<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    nameLower: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'IndexerFlagResource' })

export type IndexerFlagResource = z.infer<typeof IndexerFlagResourceSchema>

type IndexerResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: IndexerResourceType[] | null
  enableRss?: boolean
  enableAutomaticSearch?: boolean
  enableInteractiveSearch?: boolean
  supportsRss?: boolean
  supportsSearch?: boolean
  protocol?: z.infer<typeof DownloadProtocolSchema>
  priority?: number
  downloadClientId?: number
}

export const IndexerResourceSchema: z.ZodType<IndexerResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => IndexerResourceSchema))
      .nullable()
      .exactOptional(),
    enableRss: z.boolean().exactOptional(),
    enableAutomaticSearch: z.boolean().exactOptional(),
    enableInteractiveSearch: z.boolean().exactOptional(),
    supportsRss: z.boolean().exactOptional(),
    supportsSearch: z.boolean().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    priority: z.int32().exactOptional(),
    downloadClientId: z.int32().exactOptional(),
  })
  .meta({ ref: 'IndexerResource' })

export type IndexerResource = z.infer<typeof IndexerResourceSchema>

export const LanguageResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    nameLower: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'LanguageResource' })

export type LanguageResource = z.infer<typeof LanguageResourceSchema>

export const LogFileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    filename: z.string().nullable().exactOptional(),
    lastWriteTime: z.iso.datetime({ offset: true }).exactOptional(),
    contentsUrl: z.string().nullable().exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LogFileResource' })

export type LogFileResource = z.infer<typeof LogFileResourceSchema>

export const LogResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    time: z.iso.datetime({ offset: true }).exactOptional(),
    exception: z.string().nullable().exactOptional(),
    exceptionType: z.string().nullable().exactOptional(),
    level: z.string().nullable().exactOptional(),
    logger: z.string().nullable().exactOptional(),
    message: z.string().nullable().exactOptional(),
    method: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LogResource' })

export type LogResource = z.infer<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(LogResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'LogResourcePagingResource' })

export type LogResourcePagingResource = z.infer<typeof LogResourcePagingResourceSchema>

export const RejectionTypeSchema = z.enum(['permanent', 'temporary']).meta({ ref: 'RejectionType' })

export type RejectionType = z.infer<typeof RejectionTypeSchema>

export const RejectionSchema = z
  .strictObject({
    reason: z.string().nullable().exactOptional(),
    type: RejectionTypeSchema.exactOptional(),
  })
  .meta({ ref: 'Rejection' })

export type Rejection = z.infer<typeof RejectionSchema>

export const ManualImportResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    author: AuthorResourceSchema.exactOptional(),
    book: BookResourceSchema.exactOptional(),
    foreignEditionId: z.string().nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    qualityWeight: z.int32().exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    indexerFlags: z.int32().exactOptional(),
    rejections: z.array(RejectionSchema).nullable().exactOptional(),
    audioTags: ParsedTrackInfoSchema.exactOptional(),
    additionalFile: z.boolean().exactOptional(),
    replaceExistingFiles: z.boolean().exactOptional(),
    disableReleaseSwitching: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ManualImportResource' })

export type ManualImportResource = z.infer<typeof ManualImportResourceSchema>

export const ManualImportUpdateResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    authorId: z.int32().nullable().exactOptional(),
    bookId: z.int32().nullable().exactOptional(),
    foreignEditionId: z.string().nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    indexerFlags: z.int32().exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    additionalFile: z.boolean().exactOptional(),
    replaceExistingFiles: z.boolean().exactOptional(),
    disableReleaseSwitching: z.boolean().exactOptional(),
    rejections: z.array(RejectionSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ManualImportUpdateResource' })

export type ManualImportUpdateResource = z.infer<typeof ManualImportUpdateResourceSchema>

export const ProperDownloadTypesSchema = z
  .enum(['preferAndUpgrade', 'doNotUpgrade', 'doNotPrefer'])
  .meta({ ref: 'ProperDownloadTypes' })

export type ProperDownloadTypes = z.infer<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = z
  .enum(['always', 'afterManual', 'never'])
  .meta({ ref: 'RescanAfterRefreshType' })

export type RescanAfterRefreshType = z.infer<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    autoUnmonitorPreviouslyDownloadedBooks: z.boolean().exactOptional(),
    recycleBin: z.string().nullable().exactOptional(),
    recycleBinCleanupDays: z.int32().exactOptional(),
    downloadPropersAndRepacks: ProperDownloadTypesSchema.exactOptional(),
    createEmptyAuthorFolders: z.boolean().exactOptional(),
    deleteEmptyFolders: z.boolean().exactOptional(),
    fileDate: FileDateTypeSchema.exactOptional(),
    watchLibraryForChanges: z.boolean().exactOptional(),
    rescanAfterRefresh: RescanAfterRefreshTypeSchema.exactOptional(),
    allowFingerprinting: AllowFingerprintingSchema.exactOptional(),
    setPermissionsLinux: z.boolean().exactOptional(),
    chmodFolder: z.string().nullable().exactOptional(),
    chownGroup: z.string().nullable().exactOptional(),
    skipFreeSpaceCheckWhenImporting: z.boolean().exactOptional(),
    minimumFreeSpaceWhenImporting: z.int32().exactOptional(),
    copyUsingHardlinks: z.boolean().exactOptional(),
    importExtraFiles: z.boolean().exactOptional(),
    extraFileExtensions: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MediaManagementConfigResource' })

export type MediaManagementConfigResource = z.infer<typeof MediaManagementConfigResourceSchema>

export const MetadataProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    minPopularity: z.number().exactOptional(),
    skipMissingDate: z.boolean().exactOptional(),
    skipMissingIsbn: z.boolean().exactOptional(),
    skipPartsAndSets: z.boolean().exactOptional(),
    skipSeriesSecondary: z.boolean().exactOptional(),
    allowedLanguages: z.string().nullable().exactOptional(),
    minPages: z.int32().exactOptional(),
    ignored: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'MetadataProfileResource' })

export type MetadataProfileResource = z.infer<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = z
  .enum(['no', 'newFiles', 'allFiles', 'sync'])
  .meta({ ref: 'WriteAudioTagsType' })

export type WriteAudioTagsType = z.infer<typeof WriteAudioTagsTypeSchema>

export const WriteBookTagsTypeSchema = z
  .enum(['newFiles', 'allFiles', 'sync'])
  .meta({ ref: 'WriteBookTagsType' })

export type WriteBookTagsType = z.infer<typeof WriteBookTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    writeAudioTags: WriteAudioTagsTypeSchema.exactOptional(),
    scrubAudioTags: z.boolean().exactOptional(),
    writeBookTags: WriteBookTagsTypeSchema.exactOptional(),
    updateCovers: z.boolean().exactOptional(),
    embedMetadata: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MetadataProviderConfigResource' })

export type MetadataProviderConfigResource = z.infer<typeof MetadataProviderConfigResourceSchema>

type MetadataResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: MetadataResourceType[] | null
  enable?: boolean
}

export const MetadataResourceSchema: z.ZodType<MetadataResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => MetadataResourceSchema))
      .nullable()
      .exactOptional(),
    enable: z.boolean().exactOptional(),
  })
  .meta({ ref: 'MetadataResource' })

export type MetadataResource = z.infer<typeof MetadataResourceSchema>

export const NamingConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    renameBooks: z.boolean().exactOptional(),
    replaceIllegalCharacters: z.boolean().exactOptional(),
    colonReplacementFormat: z.int32().exactOptional(),
    standardBookFormat: z.string().nullable().exactOptional(),
    authorFolderFormat: z.string().nullable().exactOptional(),
    includeAuthorName: z.boolean().exactOptional(),
    includeBookTitle: z.boolean().exactOptional(),
    includeQuality: z.boolean().exactOptional(),
    replaceSpaces: z.boolean().exactOptional(),
    separator: z.string().nullable().exactOptional(),
    numberStyle: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NamingConfigResource' })

export type NamingConfigResource = z.infer<typeof NamingConfigResourceSchema>

type NotificationResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: NotificationResourceType[] | null
  link?: string | null
  onGrab?: boolean
  onReleaseImport?: boolean
  onUpgrade?: boolean
  onRename?: boolean
  onAuthorAdded?: boolean
  onAuthorDelete?: boolean
  onBookDelete?: boolean
  onBookFileDelete?: boolean
  onBookFileDeleteForUpgrade?: boolean
  onHealthIssue?: boolean
  onDownloadFailure?: boolean
  onImportFailure?: boolean
  onBookRetag?: boolean
  onApplicationUpdate?: boolean
  supportsOnGrab?: boolean
  supportsOnReleaseImport?: boolean
  supportsOnUpgrade?: boolean
  supportsOnRename?: boolean
  supportsOnAuthorAdded?: boolean
  supportsOnAuthorDelete?: boolean
  supportsOnBookDelete?: boolean
  supportsOnBookFileDelete?: boolean
  supportsOnBookFileDeleteForUpgrade?: boolean
  supportsOnHealthIssue?: boolean
  includeHealthWarnings?: boolean
  supportsOnDownloadFailure?: boolean
  supportsOnImportFailure?: boolean
  supportsOnBookRetag?: boolean
  supportsOnApplicationUpdate?: boolean
  testCommand?: string | null
}

export const NotificationResourceSchema: z.ZodType<NotificationResourceType> = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    configContract: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    message: ProviderMessageSchema.exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    presets: z
      .array(z.lazy(() => NotificationResourceSchema))
      .nullable()
      .exactOptional(),
    link: z.string().nullable().exactOptional(),
    onGrab: z.boolean().exactOptional(),
    onReleaseImport: z.boolean().exactOptional(),
    onUpgrade: z.boolean().exactOptional(),
    onRename: z.boolean().exactOptional(),
    onAuthorAdded: z.boolean().exactOptional(),
    onAuthorDelete: z.boolean().exactOptional(),
    onBookDelete: z.boolean().exactOptional(),
    onBookFileDelete: z.boolean().exactOptional(),
    onBookFileDeleteForUpgrade: z.boolean().exactOptional(),
    onHealthIssue: z.boolean().exactOptional(),
    onDownloadFailure: z.boolean().exactOptional(),
    onImportFailure: z.boolean().exactOptional(),
    onBookRetag: z.boolean().exactOptional(),
    onApplicationUpdate: z.boolean().exactOptional(),
    supportsOnGrab: z.boolean().exactOptional(),
    supportsOnReleaseImport: z.boolean().exactOptional(),
    supportsOnUpgrade: z.boolean().exactOptional(),
    supportsOnRename: z.boolean().exactOptional(),
    supportsOnAuthorAdded: z.boolean().exactOptional(),
    supportsOnAuthorDelete: z.boolean().exactOptional(),
    supportsOnBookDelete: z.boolean().exactOptional(),
    supportsOnBookFileDelete: z.boolean().exactOptional(),
    supportsOnBookFileDeleteForUpgrade: z.boolean().exactOptional(),
    supportsOnHealthIssue: z.boolean().exactOptional(),
    includeHealthWarnings: z.boolean().exactOptional(),
    supportsOnDownloadFailure: z.boolean().exactOptional(),
    supportsOnImportFailure: z.boolean().exactOptional(),
    supportsOnBookRetag: z.boolean().exactOptional(),
    supportsOnApplicationUpdate: z.boolean().exactOptional(),
    testCommand: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'NotificationResource' })

export type NotificationResource = z.infer<typeof NotificationResourceSchema>

export const ParsedBookInfoSchema = z
  .strictObject({
    bookTitle: z.string().nullable().exactOptional(),
    authorName: z.string().nullable().exactOptional(),
    authorTitleInfo: AuthorTitleInfoSchema.exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    releaseDate: z.string().nullable().exactOptional(),
    discography: z.boolean().exactOptional(),
    discographyStart: z.int32().exactOptional(),
    discographyEnd: z.int32().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    releaseHash: z.string().nullable().exactOptional(),
    releaseVersion: z.string().nullable().exactOptional(),
    releaseTitle: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ParsedBookInfo' })

export type ParsedBookInfo = z.infer<typeof ParsedBookInfoSchema>

export const ParseResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    parsedBookInfo: ParsedBookInfoSchema.exactOptional(),
    author: AuthorResourceSchema.exactOptional(),
    books: z.array(BookResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'ParseResource' })

export type ParseResource = z.infer<typeof ParseResourceSchema>

export const PingResourceSchema = z
  .strictObject({ status: z.string().nullable().exactOptional() })
  .meta({ ref: 'PingResource' })

export type PingResource = z.infer<typeof PingResourceSchema>

export const ProfileFormatItemResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    format: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    score: z.int32().exactOptional(),
  })
  .meta({ ref: 'ProfileFormatItemResource' })

export type ProfileFormatItemResource = z.infer<typeof ProfileFormatItemResourceSchema>

export const QualityDefinitionResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    quality: QualitySchema.exactOptional(),
    title: z.string().nullable().exactOptional(),
    weight: z.int32().exactOptional(),
    minSize: z.number().nullable().exactOptional(),
    maxSize: z.number().nullable().exactOptional(),
  })
  .meta({ ref: 'QualityDefinitionResource' })

export type QualityDefinitionResource = z.infer<typeof QualityDefinitionResourceSchema>

type QualityProfileQualityItemResourceType = {
  id?: number
  name?: string | null
  quality?: z.infer<typeof QualitySchema>
  items?: QualityProfileQualityItemResourceType[] | null
  allowed?: boolean
}

export const QualityProfileQualityItemResourceSchema: z.ZodType<QualityProfileQualityItemResourceType> =
  z
    .strictObject({
      id: z.int32().exactOptional(),
      name: z.string().nullable().exactOptional(),
      quality: QualitySchema.exactOptional(),
      items: z
        .array(z.lazy(() => QualityProfileQualityItemResourceSchema))
        .nullable()
        .exactOptional(),
      allowed: z.boolean().exactOptional(),
    })
    .meta({ ref: 'QualityProfileQualityItemResource' })

export type QualityProfileQualityItemResource = z.infer<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    upgradeAllowed: z.boolean().exactOptional(),
    cutoff: z.int32().exactOptional(),
    items: z.array(QualityProfileQualityItemResourceSchema).nullable().exactOptional(),
    minFormatScore: z.int32().exactOptional(),
    cutoffFormatScore: z.int32().exactOptional(),
    formatItems: z.array(ProfileFormatItemResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'QualityProfileResource' })

export type QualityProfileResource = z.infer<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = z
  .strictObject({ ids: z.array(z.int32()).nullable().exactOptional() })
  .meta({ ref: 'QueueBulkResource' })

export type QueueBulkResource = z.infer<typeof QueueBulkResourceSchema>

export const TrackedDownloadStatusSchema = z
  .enum(['ok', 'warning', 'error'])
  .meta({ ref: 'TrackedDownloadStatus' })

export type TrackedDownloadStatus = z.infer<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = z
  .enum([
    'downloading',
    'downloadFailed',
    'downloadFailedPending',
    'importPending',
    'importing',
    'importFailed',
    'imported',
    'ignored',
  ])
  .meta({ ref: 'TrackedDownloadState' })

export type TrackedDownloadState = z.infer<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = z
  .strictObject({
    title: z.string().nullable().exactOptional(),
    messages: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'TrackedDownloadStatusMessage' })

export type TrackedDownloadStatusMessage = z.infer<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    authorId: z.int32().nullable().exactOptional(),
    bookId: z.int32().nullable().exactOptional(),
    author: AuthorResourceSchema.exactOptional(),
    book: BookResourceSchema.exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    size: z.number().exactOptional(),
    title: z.string().nullable().exactOptional(),
    sizeleft: z.number().exactOptional(),
    timeleft: z.string().nullable().exactOptional(),
    estimatedCompletionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    status: z.string().nullable().exactOptional(),
    trackedDownloadStatus: TrackedDownloadStatusSchema.exactOptional(),
    trackedDownloadState: TrackedDownloadStateSchema.exactOptional(),
    statusMessages: z.array(TrackedDownloadStatusMessageSchema).nullable().exactOptional(),
    errorMessage: z.string().nullable().exactOptional(),
    downloadId: z.string().nullable().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    downloadClient: z.string().nullable().exactOptional(),
    downloadClientHasPostImportCategory: z.boolean().exactOptional(),
    indexer: z.string().nullable().exactOptional(),
    outputPath: z.string().nullable().exactOptional(),
    downloadForced: z.boolean().exactOptional(),
  })
  .meta({ ref: 'QueueResource' })

export type QueueResource = z.infer<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = z
  .strictObject({
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    sortKey: z.string().nullable().exactOptional(),
    sortDirection: SortDirectionSchema.exactOptional(),
    totalRecords: z.int32().exactOptional(),
    records: z.array(QueueResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'QueueResourcePagingResource' })

export type QueueResourcePagingResource = z.infer<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    totalCount: z.int32().exactOptional(),
    count: z.int32().exactOptional(),
    unknownCount: z.int32().exactOptional(),
    errors: z.boolean().exactOptional(),
    warnings: z.boolean().exactOptional(),
    unknownErrors: z.boolean().exactOptional(),
    unknownWarnings: z.boolean().exactOptional(),
  })
  .meta({ ref: 'QueueStatusResource' })

export type QueueStatusResource = z.infer<typeof QueueStatusResourceSchema>

export const ReleaseProfileResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    enabled: z.boolean().exactOptional(),
    required: z.array(z.string()).nullable().exactOptional(),
    ignored: z.array(z.string()).nullable().exactOptional(),
    indexerId: z.int32().exactOptional(),
    tags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'ReleaseProfileResource' })

export type ReleaseProfileResource = z.infer<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    guid: z.string().nullable().exactOptional(),
    quality: QualityModelSchema.exactOptional(),
    qualityWeight: z.int32().exactOptional(),
    age: z.int32().exactOptional(),
    ageHours: z.number().exactOptional(),
    ageMinutes: z.number().exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    indexerId: z.int32().exactOptional(),
    indexer: z.string().nullable().exactOptional(),
    releaseGroup: z.string().nullable().exactOptional(),
    subGroup: z.string().nullable().exactOptional(),
    releaseHash: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    discography: z.boolean().exactOptional(),
    sceneSource: z.boolean().exactOptional(),
    airDate: z.string().nullable().exactOptional(),
    authorName: z.string().nullable().exactOptional(),
    bookTitle: z.string().nullable().exactOptional(),
    approved: z.boolean().exactOptional(),
    temporarilyRejected: z.boolean().exactOptional(),
    rejected: z.boolean().exactOptional(),
    rejections: z.array(z.string()).nullable().exactOptional(),
    publishDate: z.iso.datetime({ offset: true }).exactOptional(),
    commentUrl: z.string().nullable().exactOptional(),
    downloadUrl: z.string().nullable().exactOptional(),
    infoUrl: z.string().nullable().exactOptional(),
    downloadAllowed: z.boolean().exactOptional(),
    releaseWeight: z.int32().exactOptional(),
    customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
    customFormatScore: z.int32().exactOptional(),
    magnetUrl: z.string().nullable().exactOptional(),
    infoHash: z.string().nullable().exactOptional(),
    seeders: z.int32().nullable().exactOptional(),
    leechers: z.int32().nullable().exactOptional(),
    protocol: DownloadProtocolSchema.exactOptional(),
    indexerFlags: z.int32().exactOptional(),
    authorId: z.int32().nullable().exactOptional(),
    bookId: z.int32().nullable().exactOptional(),
    downloadClientId: z.int32().nullable().exactOptional(),
    downloadClient: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ReleaseResource' })

export type ReleaseResource = z.infer<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    host: z.string().nullable().exactOptional(),
    remotePath: z.string().nullable().exactOptional(),
    localPath: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'RemotePathMappingResource' })

export type RemotePathMappingResource = z.infer<typeof RemotePathMappingResourceSchema>

export const RenameBookResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    authorId: z.int32().exactOptional(),
    bookId: z.int32().exactOptional(),
    bookFileId: z.int32().exactOptional(),
    existingPath: z.string().nullable().exactOptional(),
    newPath: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'RenameBookResource' })

export type RenameBookResource = z.infer<typeof RenameBookResourceSchema>

export const TagDifferenceSchema = z
  .strictObject({
    field: z.string().nullable().exactOptional(),
    oldValue: z.string().nullable().exactOptional(),
    newValue: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TagDifference' })

export type TagDifference = z.infer<typeof TagDifferenceSchema>

export const RetagBookResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    authorId: z.int32().exactOptional(),
    bookId: z.int32().exactOptional(),
    trackNumbers: z.array(z.int32()).nullable().exactOptional(),
    bookFileId: z.int32().exactOptional(),
    path: z.string().nullable().exactOptional(),
    changes: z.array(TagDifferenceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'RetagBookResource' })

export type RetagBookResource = z.infer<typeof RetagBookResourceSchema>

export const RootFolderResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    path: z.string().nullable().exactOptional(),
    defaultMetadataProfileId: z.int32().exactOptional(),
    defaultQualityProfileId: z.int32().exactOptional(),
    defaultMonitorOption: MonitorTypesSchema.exactOptional(),
    defaultNewItemMonitorOption: NewItemMonitorTypesSchema.exactOptional(),
    defaultTags: z
      .array(z.int32())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .exactOptional(),
    isCalibreLibrary: z.boolean().exactOptional(),
    host: z.string().nullable().exactOptional(),
    port: z.int32().exactOptional(),
    urlBase: z.string().nullable().exactOptional(),
    username: z.string().nullable().exactOptional(),
    password: z.string().nullable().exactOptional(),
    library: z.string().nullable().exactOptional(),
    outputFormat: z.string().nullable().exactOptional(),
    outputProfile: z.string().nullable().exactOptional(),
    useSsl: z.boolean().exactOptional(),
    accessible: z.boolean().exactOptional(),
    freeSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    totalSpace: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'RootFolderResource' })

export type RootFolderResource = z.infer<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = z.enum(['console', 'service', 'tray']).meta({ ref: 'RuntimeMode' })

export type RuntimeMode = z.infer<typeof RuntimeModeSchema>

export const SeriesBookLinkResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    position: z.string().nullable().exactOptional(),
    seriesPosition: z.int32().exactOptional(),
    seriesId: z.int32().exactOptional(),
    bookId: z.int32().exactOptional(),
  })
  .meta({ ref: 'SeriesBookLinkResource' })

export type SeriesBookLinkResource = z.infer<typeof SeriesBookLinkResourceSchema>

export const SeriesResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    title: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    links: z.array(SeriesBookLinkResourceSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SeriesResource' })

export type SeriesResource = z.infer<typeof SeriesResourceSchema>

export const SystemResourceSchema = z
  .strictObject({
    appName: z.string().nullable().exactOptional(),
    instanceName: z.string().nullable().exactOptional(),
    version: z.string().nullable().exactOptional(),
    buildTime: z.iso.datetime({ offset: true }).exactOptional(),
    isDebug: z.boolean().exactOptional(),
    isProduction: z.boolean().exactOptional(),
    isAdmin: z.boolean().exactOptional(),
    isUserInteractive: z.boolean().exactOptional(),
    startupPath: z.string().nullable().exactOptional(),
    appData: z.string().nullable().exactOptional(),
    osName: z.string().nullable().exactOptional(),
    osVersion: z.string().nullable().exactOptional(),
    isNetCore: z.boolean().exactOptional(),
    isLinux: z.boolean().exactOptional(),
    isOsx: z.boolean().exactOptional(),
    isWindows: z.boolean().exactOptional(),
    isDocker: z.boolean().exactOptional(),
    mode: RuntimeModeSchema.exactOptional(),
    branch: z.string().nullable().exactOptional(),
    databaseType: DatabaseTypeSchema.exactOptional(),
    databaseVersion: z.string().nullable().exactOptional(),
    authentication: AuthenticationTypeSchema.exactOptional(),
    migrationVersion: z.int32().exactOptional(),
    urlBase: z.string().nullable().exactOptional(),
    runtimeVersion: z.string().nullable().exactOptional(),
    runtimeName: z.string().nullable().exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    packageVersion: z.string().nullable().exactOptional(),
    packageAuthor: z.string().nullable().exactOptional(),
    packageUpdateMechanism: UpdateMechanismSchema.exactOptional(),
    packageUpdateMechanismMessage: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SystemResource' })

export type SystemResource = z.infer<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    label: z.string().nullable().exactOptional(),
    delayProfileIds: z.array(z.int32()).nullable().exactOptional(),
    importListIds: z.array(z.int32()).nullable().exactOptional(),
    notificationIds: z.array(z.int32()).nullable().exactOptional(),
    restrictionIds: z.array(z.int32()).nullable().exactOptional(),
    indexerIds: z.array(z.int32()).nullable().exactOptional(),
    downloadClientIds: z.array(z.int32()).nullable().exactOptional(),
    authorIds: z.array(z.int32()).nullable().exactOptional(),
  })
  .meta({ ref: 'TagDetailsResource' })

export type TagDetailsResource = z.infer<typeof TagDetailsResourceSchema>

export const TagResourceSchema = z
  .strictObject({ id: z.int32().exactOptional(), label: z.string().nullable().exactOptional() })
  .meta({ ref: 'TagResource' })

export type TagResource = z.infer<typeof TagResourceSchema>

export const TaskResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    taskName: z.string().nullable().exactOptional(),
    interval: z.int32().exactOptional(),
    lastExecution: z.iso.datetime({ offset: true }).exactOptional(),
    lastStartTime: z.iso.datetime({ offset: true }).exactOptional(),
    nextExecution: z.iso.datetime({ offset: true }).exactOptional(),
    lastDuration: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'TaskResource' })

export type TaskResource = z.infer<typeof TaskResourceSchema>

export const UiConfigResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    firstDayOfWeek: z.int32().exactOptional(),
    calendarWeekColumnHeader: z.string().nullable().exactOptional(),
    shortDateFormat: z.string().nullable().exactOptional(),
    longDateFormat: z.string().nullable().exactOptional(),
    timeFormat: z.string().nullable().exactOptional(),
    showRelativeDates: z.boolean().exactOptional(),
    enableColorImpairedMode: z.boolean().exactOptional(),
    uiLanguage: z.int32().exactOptional(),
    theme: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UiConfigResource' })

export type UiConfigResource = z.infer<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = z
  .strictObject({
    new: z.array(z.string()).nullable().exactOptional(),
    fixed: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateChanges' })

export type UpdateChanges = z.infer<typeof UpdateChangesSchema>

export const UpdateResourceSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    version: z.string().nullable().exactOptional(),
    branch: z.string().nullable().exactOptional(),
    releaseDate: z.iso.datetime({ offset: true }).exactOptional(),
    fileName: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
    installed: z.boolean().exactOptional(),
    installedOn: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    installable: z.boolean().exactOptional(),
    latest: z.boolean().exactOptional(),
    changes: UpdateChangesSchema.exactOptional(),
    hash: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'UpdateResource' })

export type UpdateResource = z.infer<typeof UpdateResourceSchema>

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
