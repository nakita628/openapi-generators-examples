import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MonitorTypesSchema = v.picklist([
  'all',
  'future',
  'missing',
  'existing',
  'latest',
  'first',
  'none',
  'unknown',
])

export type MonitorTypes = v.InferOutput<typeof MonitorTypesSchema>

export const AddAuthorOptionsSchema = v.partial(
  v.strictObject({
    monitor: MonitorTypesSchema,
    booksToMonitor: v.nullable(v.array(v.string())),
    monitored: v.boolean(),
    searchForMissingBooks: v.boolean(),
  }),
)

export type AddAuthorOptions = v.InferOutput<typeof AddAuthorOptionsSchema>

export const BookAddTypeSchema = v.picklist(['automatic', 'manual'])

export type BookAddType = v.InferOutput<typeof BookAddTypeSchema>

export const AddBookOptionsSchema = v.partial(
  v.strictObject({ addType: BookAddTypeSchema, searchForNewBook: v.boolean() }),
)

export type AddBookOptions = v.InferOutput<typeof AddBookOptionsSchema>

export const AllowFingerprintingSchema = v.picklist(['never', 'newFiles', 'allFiles'])

export type AllowFingerprinting = v.InferOutput<typeof AllowFingerprintingSchema>

export const ApiInfoResourceSchema = v.partial(
  v.strictObject({ current: v.nullable(v.string()), deprecated: v.nullable(v.array(v.string())) }),
)

export type ApiInfoResource = v.InferOutput<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = v.picklist(['add', 'remove', 'replace'])

export type ApplyTags = v.InferOutput<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = v.picklist(['enabled', 'disabledForLocalAddresses'])

export type AuthenticationRequiredType = v.InferOutput<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = v.picklist(['none', 'basic', 'forms', 'external'])

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const NewItemMonitorTypesSchema = v.picklist(['all', 'none', 'new'])

export type NewItemMonitorTypes = v.InferOutput<typeof NewItemMonitorTypesSchema>

export const AuthorStatusTypeSchema = v.picklist(['continuing', 'ended'])

export type AuthorStatusType = v.InferOutput<typeof AuthorStatusTypeSchema>

export const MediaCoverTypesSchema = v.picklist([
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

export type MediaCoverTypes = v.InferOutput<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = v.partial(
  v.strictObject({
    url: v.nullable(v.string()),
    coverType: MediaCoverTypesSchema,
    extension: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    remoteUrl: v.nullable(v.string()),
  }),
)

export type MediaCover = v.InferOutput<typeof MediaCoverSchema>

export const LinksSchema = v.partial(
  v.strictObject({ url: v.nullable(v.string()), name: v.nullable(v.string()) }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const RatingsSchema = v.partial(
  v.strictObject({
    votes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value: v.number(),
    popularity: v.pipe(v.number(), v.metadata({ readOnly: true })),
  }),
)

export type Ratings = v.InferOutput<typeof RatingsSchema>

export const AuthorMetadataSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignAuthorId: v.nullable(v.string()),
    titleSlug: v.nullable(v.string()),
    name: v.nullable(v.string()),
    sortName: v.nullable(v.string()),
    nameLastFirst: v.nullable(v.string()),
    sortNameLastFirst: v.nullable(v.string()),
    aliases: v.nullable(v.array(v.string())),
    overview: v.nullable(v.string()),
    disambiguation: v.nullable(v.string()),
    gender: v.nullable(v.string()),
    hometown: v.nullable(v.string()),
    born: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    died: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: AuthorStatusTypeSchema,
    images: v.nullable(v.array(MediaCoverSchema)),
    links: v.nullable(v.array(LinksSchema)),
    genres: v.nullable(v.array(v.string())),
    ratings: RatingsSchema,
  }),
)

export type AuthorMetadata = v.InferOutput<typeof AuthorMetadataSchema>

export const AuthorMetadataLazyLoadedSchema = v.partial(
  v.strictObject({
    value: AuthorMetadataSchema,
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type AuthorMetadataLazyLoaded = v.InferOutput<typeof AuthorMetadataLazyLoadedSchema>

export const ICustomFormatSpecificationSchema = v.partial(
  v.strictObject({
    order: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    infoLink: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    implementationName: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    name: v.nullable(v.string()),
    negate: v.boolean(),
    required: v.boolean(),
  }),
)

export type ICustomFormatSpecification = v.InferOutput<typeof ICustomFormatSpecificationSchema>

export const CustomFormatSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    includeCustomFormatWhenRenaming: v.boolean(),
    specifications: v.nullable(v.array(ICustomFormatSpecificationSchema)),
  }),
)

export type CustomFormat = v.InferOutput<typeof CustomFormatSchema>

export const ProfileFormatItemSchema = v.partial(
  v.strictObject({
    format: CustomFormatSchema,
    score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProfileFormatItem = v.InferOutput<typeof ProfileFormatItemSchema>

export const QualitySchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type Quality = v.InferOutput<typeof QualitySchema>

type QualityProfileQualityItemType = {
  id?: number | undefined
  name?: (string | null) | undefined
  quality?: v.InferOutput<typeof QualitySchema> | undefined
  items?: (QualityProfileQualityItemType[] | null) | undefined
  allowed?: boolean | undefined
}

export const QualityProfileQualityItemSchema: v.GenericSchema<QualityProfileQualityItemType> =
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      quality: QualitySchema,
      items: v.nullable(v.array(v.lazy(() => QualityProfileQualityItemSchema))),
      allowed: v.boolean(),
    }),
  )

export type QualityProfileQualityItem = v.InferOutput<typeof QualityProfileQualityItemSchema>

export const QualityProfileSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    upgradeAllowed: v.boolean(),
    cutoff: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    cutoffFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    formatItems: v.nullable(v.array(ProfileFormatItemSchema)),
    items: v.nullable(v.array(QualityProfileQualityItemSchema)),
  }),
)

export type QualityProfile = v.InferOutput<typeof QualityProfileSchema>

export const QualityProfileLazyLoadedSchema = v.partial(
  v.strictObject({
    value: QualityProfileSchema,
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type QualityProfileLazyLoaded = v.InferOutput<typeof QualityProfileLazyLoadedSchema>

export const MetadataProfileSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    minPopularity: v.number(),
    skipMissingDate: v.boolean(),
    skipMissingIsbn: v.boolean(),
    skipPartsAndSets: v.boolean(),
    skipSeriesSecondary: v.boolean(),
    allowedLanguages: v.nullable(v.string()),
    minPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ignored: v.nullable(v.array(v.string())),
  }),
)

export type MetadataProfile = v.InferOutput<typeof MetadataProfileSchema>

export const MetadataProfileLazyLoadedSchema = v.partial(
  v.strictObject({
    value: MetadataProfileSchema,
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type MetadataProfileLazyLoaded = v.InferOutput<typeof MetadataProfileLazyLoadedSchema>

export const RevisionSchema = v.partial(
  v.strictObject({
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    real: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isRepack: v.boolean(),
  }),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const QualityModelSchema = v.partial(
  v.strictObject({ quality: QualitySchema, revision: RevisionSchema }),
)

export type QualityModel = v.InferOutput<typeof QualityModelSchema>

export const IndexerFlagsSchema = v.picklist([
  'freeleech',
  'halfleech',
  'doubleUpload',
  'internal',
  'scene',
  'freeleech75',
  'freeleech25',
])

export type IndexerFlags = v.InferOutput<typeof IndexerFlagsSchema>

export const MediaInfoModelSchema = v.partial(
  v.strictObject({
    audioFormat: v.nullable(v.string()),
    audioBitrate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    audioChannels: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    audioBits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    audioSampleRate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type MediaInfoModel = v.InferOutput<typeof MediaInfoModelSchema>

type AuthorType = {
  id?: number | undefined
  authorMetadataId?: number | undefined
  cleanName?: (string | null) | undefined
  monitored?: boolean | undefined
  monitorNewItems?: v.InferOutput<typeof NewItemMonitorTypesSchema> | undefined
  lastInfoSync?: (string | null) | undefined
  path?: (string | null) | undefined
  rootFolderPath?: (string | null) | undefined
  added?: string | undefined
  qualityProfileId?: number | undefined
  metadataProfileId?: number | undefined
  tags?: (number[] | null) | undefined
  addOptions?: v.InferOutput<typeof AddAuthorOptionsSchema> | undefined
  metadata?: v.InferOutput<typeof AuthorMetadataLazyLoadedSchema> | undefined
  qualityProfile?: v.InferOutput<typeof QualityProfileLazyLoadedSchema> | undefined
  metadataProfile?: v.InferOutput<typeof MetadataProfileLazyLoadedSchema> | undefined
  books?: v.InferOutput<typeof BookListLazyLoadedSchema> | undefined
  series?: v.InferOutput<typeof SeriesListLazyLoadedSchema> | undefined
  name?: (string | null) | undefined
  foreignAuthorId?: (string | null) | undefined
}

export const AuthorSchema: v.GenericSchema<AuthorType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorMetadataId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    cleanName: v.nullable(v.string()),
    monitored: v.boolean(),
    monitorNewItems: NewItemMonitorTypesSchema,
    lastInfoSync: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    path: v.nullable(v.string()),
    rootFolderPath: v.nullable(v.string()),
    added: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    qualityProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    metadataProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    addOptions: AddAuthorOptionsSchema,
    metadata: AuthorMetadataLazyLoadedSchema,
    qualityProfile: QualityProfileLazyLoadedSchema,
    metadataProfile: MetadataProfileLazyLoadedSchema,
    books: v.lazy(() => BookListLazyLoadedSchema),
    series: v.lazy(() => SeriesListLazyLoadedSchema),
    name: v.nullable(v.string()),
    foreignAuthorId: v.nullable(v.string()),
  }),
)

export type Author = v.InferOutput<typeof AuthorSchema>

type BookListLazyLoadedType = {
  value?: (v.InferOutput<typeof BookSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const BookListLazyLoadedSchema: v.GenericSchema<BookListLazyLoadedType> = v.partial(
  v.strictObject({
    value: v.pipe(v.nullable(v.array(v.lazy(() => BookSchema))), v.metadata({ readOnly: true })),
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type BookListLazyLoaded = v.InferOutput<typeof BookListLazyLoadedSchema>

type BookType = {
  id?: number | undefined
  authorMetadataId?: number | undefined
  foreignBookId?: (string | null) | undefined
  foreignEditionId?: (string | null) | undefined
  titleSlug?: (string | null) | undefined
  title?: (string | null) | undefined
  releaseDate?: (string | null) | undefined
  links?: (v.InferOutput<typeof LinksSchema>[] | null) | undefined
  genres?: (string[] | null) | undefined
  relatedBooks?: (number[] | null) | undefined
  ratings?: v.InferOutput<typeof RatingsSchema> | undefined
  lastSearchTime?: (string | null) | undefined
  cleanTitle?: (string | null) | undefined
  monitored?: boolean | undefined
  anyEditionOk?: boolean | undefined
  lastInfoSync?: (string | null) | undefined
  added?: string | undefined
  addOptions?: v.InferOutput<typeof AddBookOptionsSchema> | undefined
  authorMetadata?: v.InferOutput<typeof AuthorMetadataLazyLoadedSchema> | undefined
  author?: v.InferOutput<typeof AuthorLazyLoadedSchema> | undefined
  editions?: v.InferOutput<typeof EditionListLazyLoadedSchema> | undefined
  bookFiles?: v.InferOutput<typeof BookFileListLazyLoadedSchema> | undefined
  seriesLinks?: v.InferOutput<typeof SeriesBookLinkListLazyLoadedSchema> | undefined
}

export const BookSchema: v.GenericSchema<BookType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorMetadataId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    foreignBookId: v.nullable(v.string()),
    foreignEditionId: v.nullable(v.string()),
    titleSlug: v.nullable(v.string()),
    title: v.nullable(v.string()),
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    links: v.nullable(v.array(LinksSchema)),
    genres: v.nullable(v.array(v.string())),
    relatedBooks: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    ratings: RatingsSchema,
    lastSearchTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    cleanTitle: v.nullable(v.string()),
    monitored: v.boolean(),
    anyEditionOk: v.boolean(),
    lastInfoSync: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    added: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    addOptions: AddBookOptionsSchema,
    authorMetadata: AuthorMetadataLazyLoadedSchema,
    author: v.lazy(() => AuthorLazyLoadedSchema),
    editions: v.lazy(() => EditionListLazyLoadedSchema),
    bookFiles: v.lazy(() => BookFileListLazyLoadedSchema),
    seriesLinks: v.lazy(() => SeriesBookLinkListLazyLoadedSchema),
  }),
)

export type Book = v.InferOutput<typeof BookSchema>

type AuthorLazyLoadedType = {
  value?: v.InferOutput<typeof AuthorSchema> | undefined
  isLoaded?: boolean | undefined
}

export const AuthorLazyLoadedSchema: v.GenericSchema<AuthorLazyLoadedType> = v.partial(
  v.strictObject({
    value: v.lazy(() => AuthorSchema),
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type AuthorLazyLoaded = v.InferOutput<typeof AuthorLazyLoadedSchema>

type EditionListLazyLoadedType = {
  value?: (v.InferOutput<typeof EditionSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const EditionListLazyLoadedSchema: v.GenericSchema<EditionListLazyLoadedType> = v.partial(
  v.strictObject({
    value: v.pipe(v.nullable(v.array(v.lazy(() => EditionSchema))), v.metadata({ readOnly: true })),
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type EditionListLazyLoaded = v.InferOutput<typeof EditionListLazyLoadedSchema>

type EditionType = {
  id?: number | undefined
  bookId?: number | undefined
  foreignEditionId?: (string | null) | undefined
  titleSlug?: (string | null) | undefined
  isbn13?: (string | null) | undefined
  asin?: (string | null) | undefined
  title?: (string | null) | undefined
  language?: (string | null) | undefined
  overview?: (string | null) | undefined
  format?: (string | null) | undefined
  isEbook?: boolean | undefined
  disambiguation?: (string | null) | undefined
  publisher?: (string | null) | undefined
  pageCount?: number | undefined
  releaseDate?: (string | null) | undefined
  images?: (v.InferOutput<typeof MediaCoverSchema>[] | null) | undefined
  links?: (v.InferOutput<typeof LinksSchema>[] | null) | undefined
  ratings?: v.InferOutput<typeof RatingsSchema> | undefined
  monitored?: boolean | undefined
  manualAdd?: boolean | undefined
  book?: v.InferOutput<typeof BookLazyLoadedSchema> | undefined
  bookFiles?: v.InferOutput<typeof BookFileListLazyLoadedSchema> | undefined
}

export const EditionSchema: v.GenericSchema<EditionType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignEditionId: v.nullable(v.string()),
    titleSlug: v.nullable(v.string()),
    isbn13: v.nullable(v.string()),
    asin: v.nullable(v.string()),
    title: v.nullable(v.string()),
    language: v.nullable(v.string()),
    overview: v.nullable(v.string()),
    format: v.nullable(v.string()),
    isEbook: v.boolean(),
    disambiguation: v.nullable(v.string()),
    publisher: v.nullable(v.string()),
    pageCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    images: v.nullable(v.array(MediaCoverSchema)),
    links: v.nullable(v.array(LinksSchema)),
    ratings: RatingsSchema,
    monitored: v.boolean(),
    manualAdd: v.boolean(),
    book: v.lazy(() => BookLazyLoadedSchema),
    bookFiles: v.lazy(() => BookFileListLazyLoadedSchema),
  }),
)

export type Edition = v.InferOutput<typeof EditionSchema>

type BookLazyLoadedType = {
  value?: v.InferOutput<typeof BookSchema> | undefined
  isLoaded?: boolean | undefined
}

export const BookLazyLoadedSchema: v.GenericSchema<BookLazyLoadedType> = v.partial(
  v.strictObject({
    value: v.lazy(() => BookSchema),
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type BookLazyLoaded = v.InferOutput<typeof BookLazyLoadedSchema>

type BookFileListLazyLoadedType = {
  value?: (v.InferOutput<typeof BookFileSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const BookFileListLazyLoadedSchema: v.GenericSchema<BookFileListLazyLoadedType> = v.partial(
  v.strictObject({
    value: v.pipe(
      v.nullable(v.array(v.lazy(() => BookFileSchema))),
      v.metadata({ readOnly: true }),
    ),
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type BookFileListLazyLoaded = v.InferOutput<typeof BookFileListLazyLoadedSchema>

type BookFileType = {
  id?: number | undefined
  path?: (string | null) | undefined
  size?: number | undefined
  modified?: string | undefined
  dateAdded?: string | undefined
  originalFilePath?: (string | null) | undefined
  sceneName?: (string | null) | undefined
  releaseGroup?: (string | null) | undefined
  quality?: v.InferOutput<typeof QualityModelSchema> | undefined
  indexerFlags?: v.InferOutput<typeof IndexerFlagsSchema> | undefined
  mediaInfo?: v.InferOutput<typeof MediaInfoModelSchema> | undefined
  editionId?: number | undefined
  calibreId?: number | undefined
  part?: number | undefined
  author?: v.InferOutput<typeof AuthorLazyLoadedSchema> | undefined
  edition?: v.InferOutput<typeof EditionLazyLoadedSchema> | undefined
  partCount?: number | undefined
}

export const BookFileSchema: v.GenericSchema<BookFileType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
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
    modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateAdded: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    originalFilePath: v.nullable(v.string()),
    sceneName: v.nullable(v.string()),
    releaseGroup: v.nullable(v.string()),
    quality: QualityModelSchema,
    indexerFlags: IndexerFlagsSchema,
    mediaInfo: MediaInfoModelSchema,
    editionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    calibreId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    part: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    author: v.lazy(() => AuthorLazyLoadedSchema),
    edition: v.lazy(() => EditionLazyLoadedSchema),
    partCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BookFile = v.InferOutput<typeof BookFileSchema>

type EditionLazyLoadedType = {
  value?: v.InferOutput<typeof EditionSchema> | undefined
  isLoaded?: boolean | undefined
}

export const EditionLazyLoadedSchema: v.GenericSchema<EditionLazyLoadedType> = v.partial(
  v.strictObject({
    value: v.lazy(() => EditionSchema),
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type EditionLazyLoaded = v.InferOutput<typeof EditionLazyLoadedSchema>

type SeriesBookLinkListLazyLoadedType = {
  value?: (v.InferOutput<typeof SeriesBookLinkSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const SeriesBookLinkListLazyLoadedSchema: v.GenericSchema<SeriesBookLinkListLazyLoadedType> =
  v.partial(
    v.strictObject({
      value: v.pipe(
        v.nullable(v.array(v.lazy(() => SeriesBookLinkSchema))),
        v.metadata({ readOnly: true }),
      ),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  )

export type SeriesBookLinkListLazyLoaded = v.InferOutput<typeof SeriesBookLinkListLazyLoadedSchema>

type SeriesBookLinkType = {
  id?: number | undefined
  position?: (string | null) | undefined
  seriesPosition?: number | undefined
  seriesId?: number | undefined
  bookId?: number | undefined
  isPrimary?: boolean | undefined
  series?: v.InferOutput<typeof SeriesLazyLoadedSchema> | undefined
  book?: v.InferOutput<typeof BookLazyLoadedSchema> | undefined
}

export const SeriesBookLinkSchema: v.GenericSchema<SeriesBookLinkType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    position: v.nullable(v.string()),
    seriesPosition: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isPrimary: v.boolean(),
    series: v.lazy(() => SeriesLazyLoadedSchema),
    book: v.lazy(() => BookLazyLoadedSchema),
  }),
)

export type SeriesBookLink = v.InferOutput<typeof SeriesBookLinkSchema>

type SeriesLazyLoadedType = {
  value?: v.InferOutput<typeof SeriesSchema> | undefined
  isLoaded?: boolean | undefined
}

export const SeriesLazyLoadedSchema: v.GenericSchema<SeriesLazyLoadedType> = v.partial(
  v.strictObject({
    value: v.lazy(() => SeriesSchema),
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type SeriesLazyLoaded = v.InferOutput<typeof SeriesLazyLoadedSchema>

type SeriesType = {
  id?: number | undefined
  foreignSeriesId?: (string | null) | undefined
  title?: (string | null) | undefined
  description?: (string | null) | undefined
  numbered?: boolean | undefined
  workCount?: number | undefined
  primaryWorkCount?: number | undefined
  linkItems?: v.InferOutput<typeof SeriesBookLinkListLazyLoadedSchema> | undefined
  books?: v.InferOutput<typeof BookListLazyLoadedSchema> | undefined
  foreignAuthorId?: (string | null) | undefined
}

export const SeriesSchema: v.GenericSchema<SeriesType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignSeriesId: v.nullable(v.string()),
    title: v.nullable(v.string()),
    description: v.nullable(v.string()),
    numbered: v.boolean(),
    workCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    primaryWorkCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    linkItems: v.lazy(() => SeriesBookLinkListLazyLoadedSchema),
    books: v.lazy(() => BookListLazyLoadedSchema),
    foreignAuthorId: v.nullable(v.string()),
  }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

type SeriesListLazyLoadedType = {
  value?: (v.InferOutput<typeof SeriesSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const SeriesListLazyLoadedSchema: v.GenericSchema<SeriesListLazyLoadedType> = v.partial(
  v.strictObject({
    value: v.pipe(v.nullable(v.array(v.lazy(() => SeriesSchema))), v.metadata({ readOnly: true })),
    isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type SeriesListLazyLoaded = v.InferOutput<typeof SeriesListLazyLoadedSchema>

export const AuthorEditorResourceSchema = v.partial(
  v.strictObject({
    authorIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    monitored: v.nullable(v.boolean()),
    monitorNewItems: NewItemMonitorTypesSchema,
    qualityProfileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metadataProfileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    rootFolderPath: v.nullable(v.string()),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    moveFiles: v.boolean(),
    deleteFiles: v.boolean(),
  }),
)

export type AuthorEditorResource = v.InferOutput<typeof AuthorEditorResourceSchema>

export const AuthorStatisticsResourceSchema = v.partial(
  v.strictObject({
    bookFileCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    availableBookCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalBookCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sizeOnDisk: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    percentOfBooks: v.pipe(v.number(), v.metadata({ readOnly: true })),
  }),
)

export type AuthorStatisticsResource = v.InferOutput<typeof AuthorStatisticsResourceSchema>

export const AuthorResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorMetadataId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    status: AuthorStatusTypeSchema,
    ended: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    authorName: v.nullable(v.string()),
    authorNameLastFirst: v.nullable(v.string()),
    foreignAuthorId: v.nullable(v.string()),
    titleSlug: v.nullable(v.string()),
    overview: v.nullable(v.string()),
    disambiguation: v.nullable(v.string()),
    links: v.nullable(v.array(LinksSchema)),
    nextBook: BookSchema,
    lastBook: BookSchema,
    images: v.nullable(v.array(MediaCoverSchema)),
    remotePoster: v.nullable(v.string()),
    path: v.nullable(v.string()),
    qualityProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    metadataProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    monitored: v.boolean(),
    monitorNewItems: NewItemMonitorTypesSchema,
    rootFolderPath: v.nullable(v.string()),
    folder: v.nullable(v.string()),
    genres: v.nullable(v.array(v.string())),
    cleanName: v.nullable(v.string()),
    sortName: v.nullable(v.string()),
    sortNameLastFirst: v.nullable(v.string()),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    added: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    addOptions: AddAuthorOptionsSchema,
    ratings: RatingsSchema,
    statistics: AuthorStatisticsResourceSchema,
  }),
)

export type AuthorResource = v.InferOutput<typeof AuthorResourceSchema>

export const AuthorTitleInfoSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    titleWithoutYear: v.nullable(v.string()),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AuthorTitleInfo = v.InferOutput<typeof AuthorTitleInfoSchema>

export const BackupTypeSchema = v.picklist(['scheduled', 'manual', 'update'])

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const BackupResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    path: v.nullable(v.string()),
    type: BackupTypeSchema,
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
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BackupResource = v.InferOutput<typeof BackupResourceSchema>

export const BlocklistBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BlocklistBulkResource = v.InferOutput<typeof BlocklistBulkResourceSchema>

export const SelectOptionSchema = v.partial(
  v.strictObject({
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hint: v.nullable(v.string()),
  }),
)

export type SelectOption = v.InferOutput<typeof SelectOptionSchema>

export const FieldSchema = v.partial(
  v.strictObject({
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    label: v.nullable(v.string()),
    unit: v.nullable(v.string()),
    helpText: v.nullable(v.string()),
    helpTextWarning: v.nullable(v.string()),
    helpLink: v.nullable(v.string()),
    value: v.nullable(v.any()),
    type: v.nullable(v.string()),
    advanced: v.boolean(),
    selectOptions: v.nullable(v.array(SelectOptionSchema)),
    selectOptionsProviderAction: v.nullable(v.string()),
    section: v.nullable(v.string()),
    hidden: v.nullable(v.string()),
    placeholder: v.nullable(v.string()),
    isFloat: v.boolean(),
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

type CustomFormatSpecificationSchemaType = {
  id?: number | undefined
  name?: (string | null) | undefined
  implementation?: (string | null) | undefined
  implementationName?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  negate?: boolean | undefined
  required?: boolean | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  presets?: (CustomFormatSpecificationSchemaType[] | null) | undefined
}

export const CustomFormatSpecificationSchemaSchema: v.GenericSchema<CustomFormatSpecificationSchemaType> =
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      implementation: v.nullable(v.string()),
      implementationName: v.nullable(v.string()),
      infoLink: v.nullable(v.string()),
      negate: v.boolean(),
      required: v.boolean(),
      fields: v.nullable(v.array(FieldSchema)),
      presets: v.nullable(v.array(v.lazy(() => CustomFormatSpecificationSchemaSchema))),
    }),
  )

export type CustomFormatSpecificationSchema = v.InferOutput<
  typeof CustomFormatSpecificationSchemaSchema
>

export const CustomFormatResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    includeCustomFormatWhenRenaming: v.nullable(v.boolean()),
    specifications: v.nullable(v.array(CustomFormatSpecificationSchemaSchema)),
  }),
)

export type CustomFormatResource = v.InferOutput<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = v.picklist(['unknown', 'usenet', 'torrent'])

export type DownloadProtocol = v.InferOutput<typeof DownloadProtocolSchema>

export const BlocklistResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    sourceTitle: v.nullable(v.string()),
    quality: QualityModelSchema,
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    protocol: DownloadProtocolSchema,
    indexer: v.nullable(v.string()),
    message: v.nullable(v.string()),
    author: AuthorResourceSchema,
  }),
)

export type BlocklistResource = v.InferOutput<typeof BlocklistResourceSchema>

export const SortDirectionSchema = v.picklist(['default', 'ascending', 'descending'])

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(BlocklistResourceSchema)),
  }),
)

export type BlocklistResourcePagingResource = v.InferOutput<
  typeof BlocklistResourcePagingResourceSchema
>

export const BookEditorResourceSchema = v.partial(
  v.strictObject({
    bookIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    monitored: v.nullable(v.boolean()),
    deleteFiles: v.nullable(v.boolean()),
    addImportListExclusion: v.nullable(v.boolean()),
  }),
)

export type BookEditorResource = v.InferOutput<typeof BookEditorResourceSchema>

export const BookFileListResourceSchema = v.partial(
  v.strictObject({
    bookFileIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    quality: QualityModelSchema,
  }),
)

export type BookFileListResource = v.InferOutput<typeof BookFileListResourceSchema>

export const MediaInfoResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    audioChannels: v.number(),
    audioBitRate: v.nullable(v.string()),
    audioCodec: v.nullable(v.string()),
    audioBits: v.nullable(v.string()),
    audioSampleRate: v.nullable(v.string()),
  }),
)

export type MediaInfoResource = v.InferOutput<typeof MediaInfoResourceSchema>

export const IsoCountrySchema = v.partial(
  v.strictObject({ twoLetterCode: v.nullable(v.string()), name: v.nullable(v.string()) }),
)

export type IsoCountry = v.InferOutput<typeof IsoCountrySchema>

export const ParsedTrackInfoSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    cleanTitle: v.nullable(v.string()),
    authors: v.nullable(v.array(v.string())),
    authorTitle: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    bookTitle: v.nullable(v.string()),
    seriesTitle: v.nullable(v.string()),
    seriesIndex: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    asin: v.nullable(v.string()),
    goodreadsId: v.nullable(v.string()),
    authorMBId: v.nullable(v.string()),
    bookMBId: v.nullable(v.string()),
    releaseMBId: v.nullable(v.string()),
    recordingMBId: v.nullable(v.string()),
    trackMBId: v.nullable(v.string()),
    discNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    discCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    country: IsoCountrySchema,
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    publisher: v.nullable(v.string()),
    label: v.nullable(v.string()),
    source: v.nullable(v.string()),
    catalogNumber: v.nullable(v.string()),
    disambiguation: v.nullable(v.string()),
    duration: v.string(),
    quality: QualityModelSchema,
    mediaInfo: MediaInfoModelSchema,
    trackNumbers: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    language: v.nullable(v.string()),
    releaseGroup: v.nullable(v.string()),
    releaseHash: v.nullable(v.string()),
  }),
)

export type ParsedTrackInfo = v.InferOutput<typeof ParsedTrackInfoSchema>

export const BookFileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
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
    dateAdded: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    quality: QualityModelSchema,
    qualityWeight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexerFlags: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mediaInfo: MediaInfoResourceSchema,
    qualityCutoffNotMet: v.boolean(),
    audioTags: ParsedTrackInfoSchema,
  }),
)

export type BookFileResource = v.InferOutput<typeof BookFileResourceSchema>

export const BookStatisticsResourceSchema = v.partial(
  v.strictObject({
    bookFileCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalBookCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sizeOnDisk: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    percentOfBooks: v.pipe(v.number(), v.metadata({ readOnly: true })),
  }),
)

export type BookStatisticsResource = v.InferOutput<typeof BookStatisticsResourceSchema>

export const EditionResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignEditionId: v.nullable(v.string()),
    titleSlug: v.nullable(v.string()),
    isbn13: v.nullable(v.string()),
    asin: v.nullable(v.string()),
    title: v.nullable(v.string()),
    language: v.nullable(v.string()),
    overview: v.nullable(v.string()),
    format: v.nullable(v.string()),
    isEbook: v.boolean(),
    disambiguation: v.nullable(v.string()),
    publisher: v.nullable(v.string()),
    pageCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    images: v.nullable(v.array(MediaCoverSchema)),
    links: v.nullable(v.array(LinksSchema)),
    ratings: RatingsSchema,
    monitored: v.boolean(),
    manualAdd: v.boolean(),
    remoteCover: v.nullable(v.string()),
  }),
)

export type EditionResource = v.InferOutput<typeof EditionResourceSchema>

export const BookResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    authorTitle: v.nullable(v.string()),
    seriesTitle: v.nullable(v.string()),
    disambiguation: v.nullable(v.string()),
    overview: v.nullable(v.string()),
    authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignBookId: v.nullable(v.string()),
    foreignEditionId: v.nullable(v.string()),
    titleSlug: v.nullable(v.string()),
    monitored: v.boolean(),
    anyEditionOk: v.boolean(),
    ratings: RatingsSchema,
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pageCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    genres: v.nullable(v.array(v.string())),
    author: AuthorResourceSchema,
    images: v.nullable(v.array(MediaCoverSchema)),
    links: v.nullable(v.array(LinksSchema)),
    statistics: BookStatisticsResourceSchema,
    added: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    addOptions: AddBookOptionsSchema,
    remoteCover: v.nullable(v.string()),
    lastSearchTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    editions: v.nullable(v.array(EditionResourceSchema)),
  }),
)

export type BookResource = v.InferOutput<typeof BookResourceSchema>

export const BookResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(BookResourceSchema)),
  }),
)

export type BookResourcePagingResource = v.InferOutput<typeof BookResourcePagingResourceSchema>

export const BooksMonitoredResourceSchema = v.partial(
  v.strictObject({
    bookIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    monitored: v.boolean(),
  }),
)

export type BooksMonitoredResource = v.InferOutput<typeof BooksMonitoredResourceSchema>

export const BookshelfAuthorResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    monitored: v.nullable(v.boolean()),
    books: v.nullable(v.array(BookResourceSchema)),
  }),
)

export type BookshelfAuthorResource = v.InferOutput<typeof BookshelfAuthorResourceSchema>

export const MonitoringOptionsSchema = v.partial(
  v.strictObject({
    monitor: MonitorTypesSchema,
    booksToMonitor: v.nullable(v.array(v.string())),
    monitored: v.boolean(),
  }),
)

export type MonitoringOptions = v.InferOutput<typeof MonitoringOptionsSchema>

export const BookshelfResourceSchema = v.partial(
  v.strictObject({
    authors: v.nullable(v.array(BookshelfAuthorResourceSchema)),
    monitoringOptions: MonitoringOptionsSchema,
    monitorNewItems: NewItemMonitorTypesSchema,
  }),
)

export type BookshelfResource = v.InferOutput<typeof BookshelfResourceSchema>

export const CertificateValidationTypeSchema = v.picklist([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
])

export type CertificateValidationType = v.InferOutput<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = v.picklist(['unspecified', 'manual', 'scheduled'])

export type CommandTrigger = v.InferOutput<typeof CommandTriggerSchema>

export const CommandSchema = v.partial(
  v.strictObject({
    sendUpdatesToClient: v.boolean(),
    updateScheduledTask: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    completionMessage: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    requiresDiskAccess: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isExclusive: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isTypeExclusive: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isLongRunning: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    name: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    lastExecutionTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastStartTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    trigger: CommandTriggerSchema,
    suppressMessages: v.boolean(),
    clientUserAgent: v.nullable(v.string()),
  }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandPrioritySchema = v.picklist(['normal', 'high', 'low'])

export type CommandPriority = v.InferOutput<typeof CommandPrioritySchema>

export const CommandStatusSchema = v.picklist([
  'queued',
  'started',
  'completed',
  'failed',
  'aborted',
  'cancelled',
  'orphaned',
])

export type CommandStatus = v.InferOutput<typeof CommandStatusSchema>

export const CommandResultSchema = v.picklist(['unknown', 'successful', 'unsuccessful'])

export type CommandResult = v.InferOutput<typeof CommandResultSchema>

export const CommandResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    commandName: v.nullable(v.string()),
    message: v.nullable(v.string()),
    body: CommandSchema,
    priority: CommandPrioritySchema,
    status: CommandStatusSchema,
    result: CommandResultSchema,
    queued: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ended: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration: v.nullable(v.string()),
    exception: v.nullable(v.string()),
    trigger: CommandTriggerSchema,
    clientUserAgent: v.nullable(v.string()),
    stateChangeTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sendUpdatesToClient: v.boolean(),
    updateScheduledTask: v.boolean(),
    lastExecutionTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type CommandResource = v.InferOutput<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.nullable(v.string()),
    label: v.nullable(v.string()),
    filters: v.nullable(v.array(v.record(v.string(), v.any()))),
  }),
)

export type CustomFilterResource = v.InferOutput<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = v.picklist(['sqLite', 'postgreSQL'])

export type DatabaseType = v.InferOutput<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableUsenet: v.boolean(),
    enableTorrent: v.boolean(),
    preferredProtocol: DownloadProtocolSchema,
    usenetDelay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    torrentDelay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bypassIfHighestQuality: v.boolean(),
    bypassIfAboveCustomFormatScore: v.boolean(),
    minimumCustomFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type DelayProfileResource = v.InferOutput<typeof DelayProfileResourceSchema>

export const DevelopmentConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metadataSource: v.nullable(v.string()),
    consoleLogLevel: v.nullable(v.string()),
    logSql: v.boolean(),
    logRotate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filterSentryEvents: v.boolean(),
  }),
)

export type DevelopmentConfigResource = v.InferOutput<typeof DevelopmentConfigResourceSchema>

export const DiskSpaceResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    label: v.nullable(v.string()),
    freeSpace: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalSpace: v.pipe(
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

export type DiskSpaceResource = v.InferOutput<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    enable: v.nullable(v.boolean()),
    priority: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    removeCompletedDownloads: v.nullable(v.boolean()),
    removeFailedDownloads: v.nullable(v.boolean()),
  }),
)

export type DownloadClientBulkResource = v.InferOutput<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    downloadClientWorkingFolders: v.nullable(v.string()),
    enableCompletedDownloadHandling: v.boolean(),
    autoRedownloadFailed: v.boolean(),
    autoRedownloadFailedFromInteractiveSearch: v.boolean(),
  }),
)

export type DownloadClientConfigResource = v.InferOutput<typeof DownloadClientConfigResourceSchema>

export const ProviderMessageTypeSchema = v.picklist(['info', 'warning', 'error'])

export type ProviderMessageType = v.InferOutput<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = v.partial(
  v.strictObject({ message: v.nullable(v.string()), type: ProviderMessageTypeSchema }),
)

export type ProviderMessage = v.InferOutput<typeof ProviderMessageSchema>

type DownloadClientResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (DownloadClientResourceType[] | null) | undefined
  enable?: boolean | undefined
  protocol?: v.InferOutput<typeof DownloadProtocolSchema> | undefined
  priority?: number | undefined
  removeCompletedDownloads?: boolean | undefined
  removeFailedDownloads?: boolean | undefined
}

export const DownloadClientResourceSchema: v.GenericSchema<DownloadClientResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => DownloadClientResourceSchema))),
    enable: v.boolean(),
    protocol: DownloadProtocolSchema,
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    removeCompletedDownloads: v.boolean(),
    removeFailedDownloads: v.boolean(),
  }),
)

export type DownloadClientResource = v.InferOutput<typeof DownloadClientResourceSchema>

export const EntityHistoryEventTypeSchema = v.picklist([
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

export type EntityHistoryEventType = v.InferOutput<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = v.picklist(['none', 'bookReleaseDate'])

export type FileDateType = v.InferOutput<typeof FileDateTypeSchema>

export const HealthCheckResultSchema = v.picklist(['ok', 'notice', 'warning', 'error'])

export type HealthCheckResult = v.InferOutput<typeof HealthCheckResultSchema>

export const HealthResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    source: v.nullable(v.string()),
    type: HealthCheckResultSchema,
    message: v.nullable(v.string()),
    wikiUrl: v.nullable(v.string()),
  }),
)

export type HealthResource = v.InferOutput<typeof HealthResourceSchema>

export const HistoryResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sourceTitle: v.nullable(v.string()),
    quality: QualityModelSchema,
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    qualityCutoffNotMet: v.boolean(),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    downloadId: v.nullable(v.string()),
    eventType: EntityHistoryEventTypeSchema,
    data: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    book: BookResourceSchema,
    author: AuthorResourceSchema,
  }),
)

export type HistoryResource = v.InferOutput<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(HistoryResourceSchema)),
  }),
)

export type HistoryResourcePagingResource = v.InferOutput<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = v.picklist(['builtIn', 'script', 'external', 'apt', 'docker'])

export type UpdateMechanism = v.InferOutput<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = v.picklist(['http', 'socks4', 'socks5'])

export type ProxyType = v.InferOutput<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bindAddress: v.nullable(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sslPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableSsl: v.boolean(),
    launchBrowser: v.boolean(),
    authenticationMethod: AuthenticationTypeSchema,
    authenticationRequired: AuthenticationRequiredTypeSchema,
    analyticsEnabled: v.boolean(),
    username: v.nullable(v.string()),
    password: v.nullable(v.string()),
    passwordConfirmation: v.nullable(v.string()),
    logLevel: v.nullable(v.string()),
    consoleLogLevel: v.nullable(v.string()),
    branch: v.nullable(v.string()),
    apiKey: v.nullable(v.string()),
    sslCertPath: v.nullable(v.string()),
    sslCertPassword: v.nullable(v.string()),
    urlBase: v.nullable(v.string()),
    instanceName: v.nullable(v.string()),
    applicationUrl: v.nullable(v.string()),
    updateAutomatically: v.boolean(),
    updateMechanism: UpdateMechanismSchema,
    updateScriptPath: v.nullable(v.string()),
    proxyEnabled: v.boolean(),
    proxyType: ProxyTypeSchema,
    proxyHostname: v.nullable(v.string()),
    proxyPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    proxyUsername: v.nullable(v.string()),
    proxyPassword: v.nullable(v.string()),
    proxyBypassFilter: v.nullable(v.string()),
    proxyBypassLocalAddresses: v.boolean(),
    certificateValidation: CertificateValidationTypeSchema,
    backupFolder: v.nullable(v.string()),
    backupInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    backupRetention: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    trustCgnatIpAddresses: v.boolean(),
  }),
)

export type HostConfigResource = v.InferOutput<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    enableAutomaticAdd: v.nullable(v.boolean()),
    rootFolderPath: v.nullable(v.string()),
    qualityProfileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metadataProfileId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ImportListBulkResource = v.InferOutput<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignId: v.nullable(v.string()),
    authorName: v.nullable(v.string()),
  }),
)

export type ImportListExclusionResource = v.InferOutput<typeof ImportListExclusionResourceSchema>

export const ImportListMonitorTypeSchema = v.picklist(['none', 'specificBook', 'entireAuthor'])

export type ImportListMonitorType = v.InferOutput<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = v.picklist(['program', 'goodreads', 'other'])

export type ImportListType = v.InferOutput<typeof ImportListTypeSchema>

type ImportListResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (ImportListResourceType[] | null) | undefined
  enableAutomaticAdd?: boolean | undefined
  shouldMonitor?: v.InferOutput<typeof ImportListMonitorTypeSchema> | undefined
  shouldMonitorExisting?: boolean | undefined
  shouldSearch?: boolean | undefined
  rootFolderPath?: (string | null) | undefined
  monitorNewItems?: v.InferOutput<typeof NewItemMonitorTypesSchema> | undefined
  qualityProfileId?: number | undefined
  metadataProfileId?: number | undefined
  listType?: v.InferOutput<typeof ImportListTypeSchema> | undefined
  listOrder?: number | undefined
  minRefreshInterval?: string | undefined
}

export const ImportListResourceSchema: v.GenericSchema<ImportListResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => ImportListResourceSchema))),
    enableAutomaticAdd: v.boolean(),
    shouldMonitor: ImportListMonitorTypeSchema,
    shouldMonitorExisting: v.boolean(),
    shouldSearch: v.boolean(),
    rootFolderPath: v.nullable(v.string()),
    monitorNewItems: NewItemMonitorTypesSchema,
    qualityProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    metadataProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    listType: ImportListTypeSchema,
    listOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minRefreshInterval: v.string(),
  }),
)

export type ImportListResource = v.InferOutput<typeof ImportListResourceSchema>

export const IndexerBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    tags: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    applyTags: ApplyTagsSchema,
    enableRss: v.nullable(v.boolean()),
    enableAutomaticSearch: v.nullable(v.boolean()),
    enableInteractiveSearch: v.nullable(v.boolean()),
    priority: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type IndexerBulkResource = v.InferOutput<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minimumAge: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maximumSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    retention: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rssSyncInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type IndexerConfigResource = v.InferOutput<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    nameLower: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
  }),
)

export type IndexerFlagResource = v.InferOutput<typeof IndexerFlagResourceSchema>

type IndexerResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (IndexerResourceType[] | null) | undefined
  enableRss?: boolean | undefined
  enableAutomaticSearch?: boolean | undefined
  enableInteractiveSearch?: boolean | undefined
  supportsRss?: boolean | undefined
  supportsSearch?: boolean | undefined
  protocol?: v.InferOutput<typeof DownloadProtocolSchema> | undefined
  priority?: number | undefined
  downloadClientId?: number | undefined
}

export const IndexerResourceSchema: v.GenericSchema<IndexerResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => IndexerResourceSchema))),
    enableRss: v.boolean(),
    enableAutomaticSearch: v.boolean(),
    enableInteractiveSearch: v.boolean(),
    supportsRss: v.boolean(),
    supportsSearch: v.boolean(),
    protocol: DownloadProtocolSchema,
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    downloadClientId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type IndexerResource = v.InferOutput<typeof IndexerResourceSchema>

export const LanguageResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    nameLower: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
  }),
)

export type LanguageResource = v.InferOutput<typeof LanguageResourceSchema>

export const LogFileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filename: v.nullable(v.string()),
    lastWriteTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    contentsUrl: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
  }),
)

export type LogFileResource = v.InferOutput<typeof LogFileResourceSchema>

export const LogResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    exception: v.nullable(v.string()),
    exceptionType: v.nullable(v.string()),
    level: v.nullable(v.string()),
    logger: v.nullable(v.string()),
    message: v.nullable(v.string()),
    method: v.nullable(v.string()),
  }),
)

export type LogResource = v.InferOutput<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(LogResourceSchema)),
  }),
)

export type LogResourcePagingResource = v.InferOutput<typeof LogResourcePagingResourceSchema>

export const RejectionTypeSchema = v.picklist(['permanent', 'temporary'])

export type RejectionType = v.InferOutput<typeof RejectionTypeSchema>

export const RejectionSchema = v.partial(
  v.strictObject({ reason: v.nullable(v.string()), type: RejectionTypeSchema }),
)

export type Rejection = v.InferOutput<typeof RejectionSchema>

export const ManualImportResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    name: v.nullable(v.string()),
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
    author: AuthorResourceSchema,
    book: BookResourceSchema,
    foreignEditionId: v.nullable(v.string()),
    quality: QualityModelSchema,
    releaseGroup: v.nullable(v.string()),
    qualityWeight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    downloadId: v.nullable(v.string()),
    indexerFlags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rejections: v.nullable(v.array(RejectionSchema)),
    audioTags: ParsedTrackInfoSchema,
    additionalFile: v.boolean(),
    replaceExistingFiles: v.boolean(),
    disableReleaseSwitching: v.boolean(),
  }),
)

export type ManualImportResource = v.InferOutput<typeof ManualImportResourceSchema>

export const ManualImportUpdateResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    name: v.nullable(v.string()),
    authorId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    bookId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    foreignEditionId: v.nullable(v.string()),
    quality: QualityModelSchema,
    releaseGroup: v.nullable(v.string()),
    indexerFlags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    downloadId: v.nullable(v.string()),
    additionalFile: v.boolean(),
    replaceExistingFiles: v.boolean(),
    disableReleaseSwitching: v.boolean(),
    rejections: v.nullable(v.array(RejectionSchema)),
  }),
)

export type ManualImportUpdateResource = v.InferOutput<typeof ManualImportUpdateResourceSchema>

export const ProperDownloadTypesSchema = v.picklist([
  'preferAndUpgrade',
  'doNotUpgrade',
  'doNotPrefer',
])

export type ProperDownloadTypes = v.InferOutput<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = v.picklist(['always', 'afterManual', 'never'])

export type RescanAfterRefreshType = v.InferOutput<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    autoUnmonitorPreviouslyDownloadedBooks: v.boolean(),
    recycleBin: v.nullable(v.string()),
    recycleBinCleanupDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    downloadPropersAndRepacks: ProperDownloadTypesSchema,
    createEmptyAuthorFolders: v.boolean(),
    deleteEmptyFolders: v.boolean(),
    fileDate: FileDateTypeSchema,
    watchLibraryForChanges: v.boolean(),
    rescanAfterRefresh: RescanAfterRefreshTypeSchema,
    allowFingerprinting: AllowFingerprintingSchema,
    setPermissionsLinux: v.boolean(),
    chmodFolder: v.nullable(v.string()),
    chownGroup: v.nullable(v.string()),
    skipFreeSpaceCheckWhenImporting: v.boolean(),
    minimumFreeSpaceWhenImporting: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    copyUsingHardlinks: v.boolean(),
    importExtraFiles: v.boolean(),
    extraFileExtensions: v.nullable(v.string()),
  }),
)

export type MediaManagementConfigResource = v.InferOutput<
  typeof MediaManagementConfigResourceSchema
>

export const MetadataProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    minPopularity: v.number(),
    skipMissingDate: v.boolean(),
    skipMissingIsbn: v.boolean(),
    skipPartsAndSets: v.boolean(),
    skipSeriesSecondary: v.boolean(),
    allowedLanguages: v.nullable(v.string()),
    minPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ignored: v.nullable(v.array(v.string())),
  }),
)

export type MetadataProfileResource = v.InferOutput<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = v.picklist(['no', 'newFiles', 'allFiles', 'sync'])

export type WriteAudioTagsType = v.InferOutput<typeof WriteAudioTagsTypeSchema>

export const WriteBookTagsTypeSchema = v.picklist(['newFiles', 'allFiles', 'sync'])

export type WriteBookTagsType = v.InferOutput<typeof WriteBookTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    writeAudioTags: WriteAudioTagsTypeSchema,
    scrubAudioTags: v.boolean(),
    writeBookTags: WriteBookTagsTypeSchema,
    updateCovers: v.boolean(),
    embedMetadata: v.boolean(),
  }),
)

export type MetadataProviderConfigResource = v.InferOutput<
  typeof MetadataProviderConfigResourceSchema
>

type MetadataResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (MetadataResourceType[] | null) | undefined
  enable?: boolean | undefined
}

export const MetadataResourceSchema: v.GenericSchema<MetadataResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => MetadataResourceSchema))),
    enable: v.boolean(),
  }),
)

export type MetadataResource = v.InferOutput<typeof MetadataResourceSchema>

export const NamingConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    renameBooks: v.boolean(),
    replaceIllegalCharacters: v.boolean(),
    colonReplacementFormat: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    standardBookFormat: v.nullable(v.string()),
    authorFolderFormat: v.nullable(v.string()),
    includeAuthorName: v.boolean(),
    includeBookTitle: v.boolean(),
    includeQuality: v.boolean(),
    replaceSpaces: v.boolean(),
    separator: v.nullable(v.string()),
    numberStyle: v.nullable(v.string()),
  }),
)

export type NamingConfigResource = v.InferOutput<typeof NamingConfigResourceSchema>

type NotificationResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  fields?: (v.InferOutput<typeof FieldSchema>[] | null) | undefined
  implementationName?: (string | null) | undefined
  implementation?: (string | null) | undefined
  configContract?: (string | null) | undefined
  infoLink?: (string | null) | undefined
  message?: v.InferOutput<typeof ProviderMessageSchema> | undefined
  tags?: (number[] | null) | undefined
  presets?: (NotificationResourceType[] | null) | undefined
  link?: (string | null) | undefined
  onGrab?: boolean | undefined
  onReleaseImport?: boolean | undefined
  onUpgrade?: boolean | undefined
  onRename?: boolean | undefined
  onAuthorAdded?: boolean | undefined
  onAuthorDelete?: boolean | undefined
  onBookDelete?: boolean | undefined
  onBookFileDelete?: boolean | undefined
  onBookFileDeleteForUpgrade?: boolean | undefined
  onHealthIssue?: boolean | undefined
  onDownloadFailure?: boolean | undefined
  onImportFailure?: boolean | undefined
  onBookRetag?: boolean | undefined
  onApplicationUpdate?: boolean | undefined
  supportsOnGrab?: boolean | undefined
  supportsOnReleaseImport?: boolean | undefined
  supportsOnUpgrade?: boolean | undefined
  supportsOnRename?: boolean | undefined
  supportsOnAuthorAdded?: boolean | undefined
  supportsOnAuthorDelete?: boolean | undefined
  supportsOnBookDelete?: boolean | undefined
  supportsOnBookFileDelete?: boolean | undefined
  supportsOnBookFileDeleteForUpgrade?: boolean | undefined
  supportsOnHealthIssue?: boolean | undefined
  includeHealthWarnings?: boolean | undefined
  supportsOnDownloadFailure?: boolean | undefined
  supportsOnImportFailure?: boolean | undefined
  supportsOnBookRetag?: boolean | undefined
  supportsOnApplicationUpdate?: boolean | undefined
  testCommand?: (string | null) | undefined
}

export const NotificationResourceSchema: v.GenericSchema<NotificationResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    fields: v.nullable(v.array(FieldSchema)),
    implementationName: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    configContract: v.nullable(v.string()),
    infoLink: v.nullable(v.string()),
    message: ProviderMessageSchema,
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    presets: v.nullable(v.array(v.lazy(() => NotificationResourceSchema))),
    link: v.nullable(v.string()),
    onGrab: v.boolean(),
    onReleaseImport: v.boolean(),
    onUpgrade: v.boolean(),
    onRename: v.boolean(),
    onAuthorAdded: v.boolean(),
    onAuthorDelete: v.boolean(),
    onBookDelete: v.boolean(),
    onBookFileDelete: v.boolean(),
    onBookFileDeleteForUpgrade: v.boolean(),
    onHealthIssue: v.boolean(),
    onDownloadFailure: v.boolean(),
    onImportFailure: v.boolean(),
    onBookRetag: v.boolean(),
    onApplicationUpdate: v.boolean(),
    supportsOnGrab: v.boolean(),
    supportsOnReleaseImport: v.boolean(),
    supportsOnUpgrade: v.boolean(),
    supportsOnRename: v.boolean(),
    supportsOnAuthorAdded: v.boolean(),
    supportsOnAuthorDelete: v.boolean(),
    supportsOnBookDelete: v.boolean(),
    supportsOnBookFileDelete: v.boolean(),
    supportsOnBookFileDeleteForUpgrade: v.boolean(),
    supportsOnHealthIssue: v.boolean(),
    includeHealthWarnings: v.boolean(),
    supportsOnDownloadFailure: v.boolean(),
    supportsOnImportFailure: v.boolean(),
    supportsOnBookRetag: v.boolean(),
    supportsOnApplicationUpdate: v.boolean(),
    testCommand: v.nullable(v.string()),
  }),
)

export type NotificationResource = v.InferOutput<typeof NotificationResourceSchema>

export const ParsedBookInfoSchema = v.partial(
  v.strictObject({
    bookTitle: v.nullable(v.string()),
    authorName: v.nullable(v.string()),
    authorTitleInfo: AuthorTitleInfoSchema,
    quality: QualityModelSchema,
    releaseDate: v.nullable(v.string()),
    discography: v.boolean(),
    discographyStart: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    discographyEnd: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    releaseGroup: v.nullable(v.string()),
    releaseHash: v.nullable(v.string()),
    releaseVersion: v.nullable(v.string()),
    releaseTitle: v.nullable(v.string()),
  }),
)

export type ParsedBookInfo = v.InferOutput<typeof ParsedBookInfoSchema>

export const ParseResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    parsedBookInfo: ParsedBookInfoSchema,
    author: AuthorResourceSchema,
    books: v.nullable(v.array(BookResourceSchema)),
  }),
)

export type ParseResource = v.InferOutput<typeof ParseResourceSchema>

export const PingResourceSchema = v.partial(v.strictObject({ status: v.nullable(v.string()) }))

export type PingResource = v.InferOutput<typeof PingResourceSchema>

export const ProfileFormatItemResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    format: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProfileFormatItemResource = v.InferOutput<typeof ProfileFormatItemResourceSchema>

export const QualityDefinitionResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    quality: QualitySchema,
    title: v.nullable(v.string()),
    weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minSize: v.nullable(v.number()),
    maxSize: v.nullable(v.number()),
  }),
)

export type QualityDefinitionResource = v.InferOutput<typeof QualityDefinitionResourceSchema>

type QualityProfileQualityItemResourceType = {
  id?: number | undefined
  name?: (string | null) | undefined
  quality?: v.InferOutput<typeof QualitySchema> | undefined
  items?: (QualityProfileQualityItemResourceType[] | null) | undefined
  allowed?: boolean | undefined
}

export const QualityProfileQualityItemResourceSchema: v.GenericSchema<QualityProfileQualityItemResourceType> =
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      quality: QualitySchema,
      items: v.nullable(v.array(v.lazy(() => QualityProfileQualityItemResourceSchema))),
      allowed: v.boolean(),
    }),
  )

export type QualityProfileQualityItemResource = v.InferOutput<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    upgradeAllowed: v.boolean(),
    cutoff: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    items: v.nullable(v.array(QualityProfileQualityItemResourceSchema)),
    minFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    cutoffFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    formatItems: v.nullable(v.array(ProfileFormatItemResourceSchema)),
  }),
)

export type QualityProfileResource = v.InferOutput<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type QueueBulkResource = v.InferOutput<typeof QueueBulkResourceSchema>

export const TrackedDownloadStatusSchema = v.picklist(['ok', 'warning', 'error'])

export type TrackedDownloadStatus = v.InferOutput<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = v.picklist([
  'downloading',
  'downloadFailed',
  'downloadFailedPending',
  'importPending',
  'importing',
  'importFailed',
  'imported',
  'ignored',
])

export type TrackedDownloadState = v.InferOutput<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = v.partial(
  v.strictObject({ title: v.nullable(v.string()), messages: v.nullable(v.array(v.string())) }),
)

export type TrackedDownloadStatusMessage = v.InferOutput<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    bookId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    author: AuthorResourceSchema,
    book: BookResourceSchema,
    quality: QualityModelSchema,
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    size: v.number(),
    title: v.nullable(v.string()),
    sizeleft: v.number(),
    timeleft: v.nullable(v.string()),
    estimatedCompletionTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: v.nullable(v.string()),
    trackedDownloadStatus: TrackedDownloadStatusSchema,
    trackedDownloadState: TrackedDownloadStateSchema,
    statusMessages: v.nullable(v.array(TrackedDownloadStatusMessageSchema)),
    errorMessage: v.nullable(v.string()),
    downloadId: v.nullable(v.string()),
    protocol: DownloadProtocolSchema,
    downloadClient: v.nullable(v.string()),
    downloadClientHasPostImportCategory: v.boolean(),
    indexer: v.nullable(v.string()),
    outputPath: v.nullable(v.string()),
    downloadForced: v.boolean(),
  }),
)

export type QueueResource = v.InferOutput<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(QueueResourceSchema)),
  }),
)

export type QueueResourcePagingResource = v.InferOutput<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    unknownCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    errors: v.boolean(),
    warnings: v.boolean(),
    unknownErrors: v.boolean(),
    unknownWarnings: v.boolean(),
  }),
)

export type QueueStatusResource = v.InferOutput<typeof QueueStatusResourceSchema>

export const ReleaseProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enabled: v.boolean(),
    required: v.nullable(v.array(v.string())),
    ignored: v.nullable(v.array(v.string())),
    indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type ReleaseProfileResource = v.InferOutput<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    guid: v.nullable(v.string()),
    quality: QualityModelSchema,
    qualityWeight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ageHours: v.number(),
    ageMinutes: v.number(),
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
    indexerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexer: v.nullable(v.string()),
    releaseGroup: v.nullable(v.string()),
    subGroup: v.nullable(v.string()),
    releaseHash: v.nullable(v.string()),
    title: v.nullable(v.string()),
    discography: v.boolean(),
    sceneSource: v.boolean(),
    airDate: v.nullable(v.string()),
    authorName: v.nullable(v.string()),
    bookTitle: v.nullable(v.string()),
    approved: v.boolean(),
    temporarilyRejected: v.boolean(),
    rejected: v.boolean(),
    rejections: v.nullable(v.array(v.string())),
    publishDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    commentUrl: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
    infoUrl: v.nullable(v.string()),
    downloadAllowed: v.boolean(),
    releaseWeight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    magnetUrl: v.nullable(v.string()),
    infoHash: v.nullable(v.string()),
    seeders: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    leechers: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    protocol: DownloadProtocolSchema,
    indexerFlags: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    bookId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    downloadClientId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    downloadClient: v.nullable(v.string()),
  }),
)

export type ReleaseResource = v.InferOutput<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    host: v.nullable(v.string()),
    remotePath: v.nullable(v.string()),
    localPath: v.nullable(v.string()),
  }),
)

export type RemotePathMappingResource = v.InferOutput<typeof RemotePathMappingResourceSchema>

export const RenameBookResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    existingPath: v.nullable(v.string()),
    newPath: v.nullable(v.string()),
  }),
)

export type RenameBookResource = v.InferOutput<typeof RenameBookResourceSchema>

export const TagDifferenceSchema = v.partial(
  v.strictObject({
    field: v.nullable(v.string()),
    oldValue: v.nullable(v.string()),
    newValue: v.nullable(v.string()),
  }),
)

export type TagDifference = v.InferOutput<typeof TagDifferenceSchema>

export const RetagBookResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    trackNumbers: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    bookFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    changes: v.nullable(v.array(TagDifferenceSchema)),
  }),
)

export type RetagBookResource = v.InferOutput<typeof RetagBookResourceSchema>

export const RootFolderResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    path: v.nullable(v.string()),
    defaultMetadataProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    defaultQualityProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    defaultMonitorOption: MonitorTypesSchema,
    defaultNewItemMonitorOption: NewItemMonitorTypesSchema,
    defaultTags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    isCalibreLibrary: v.boolean(),
    host: v.nullable(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    urlBase: v.nullable(v.string()),
    username: v.nullable(v.string()),
    password: v.nullable(v.string()),
    library: v.nullable(v.string()),
    outputFormat: v.nullable(v.string()),
    outputProfile: v.nullable(v.string()),
    useSsl: v.boolean(),
    accessible: v.boolean(),
    freeSpace: v.nullable(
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
    totalSpace: v.nullable(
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
  }),
)

export type RootFolderResource = v.InferOutput<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = v.picklist(['console', 'service', 'tray'])

export type RuntimeMode = v.InferOutput<typeof RuntimeModeSchema>

export const SeriesBookLinkResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    position: v.nullable(v.string()),
    seriesPosition: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesBookLinkResource = v.InferOutput<typeof SeriesBookLinkResourceSchema>

export const SeriesResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    description: v.nullable(v.string()),
    links: v.nullable(v.array(SeriesBookLinkResourceSchema)),
  }),
)

export type SeriesResource = v.InferOutput<typeof SeriesResourceSchema>

export const SystemResourceSchema = v.partial(
  v.strictObject({
    appName: v.nullable(v.string()),
    instanceName: v.nullable(v.string()),
    version: v.nullable(v.string()),
    buildTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    isDebug: v.boolean(),
    isProduction: v.boolean(),
    isAdmin: v.boolean(),
    isUserInteractive: v.boolean(),
    startupPath: v.nullable(v.string()),
    appData: v.nullable(v.string()),
    osName: v.nullable(v.string()),
    osVersion: v.nullable(v.string()),
    isNetCore: v.boolean(),
    isLinux: v.boolean(),
    isOsx: v.boolean(),
    isWindows: v.boolean(),
    isDocker: v.boolean(),
    mode: RuntimeModeSchema,
    branch: v.nullable(v.string()),
    databaseType: DatabaseTypeSchema,
    databaseVersion: v.nullable(v.string()),
    authentication: AuthenticationTypeSchema,
    migrationVersion: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    urlBase: v.nullable(v.string()),
    runtimeVersion: v.nullable(v.string()),
    runtimeName: v.nullable(v.string()),
    startTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    packageVersion: v.nullable(v.string()),
    packageAuthor: v.nullable(v.string()),
    packageUpdateMechanism: UpdateMechanismSchema,
    packageUpdateMechanismMessage: v.nullable(v.string()),
  }),
)

export type SystemResource = v.InferOutput<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
    delayProfileIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    importListIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    notificationIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    restrictionIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    indexerIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    downloadClientIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    authorIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type TagDetailsResource = v.InferOutput<typeof TagDetailsResourceSchema>

export const TagResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
  }),
)

export type TagResource = v.InferOutput<typeof TagResourceSchema>

export const TaskResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    taskName: v.nullable(v.string()),
    interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastExecution: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastStartTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nextExecution: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastDuration: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type TaskResource = v.InferOutput<typeof TaskResourceSchema>

export const UiConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    firstDayOfWeek: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    calendarWeekColumnHeader: v.nullable(v.string()),
    shortDateFormat: v.nullable(v.string()),
    longDateFormat: v.nullable(v.string()),
    timeFormat: v.nullable(v.string()),
    showRelativeDates: v.boolean(),
    enableColorImpairedMode: v.boolean(),
    uiLanguage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    theme: v.nullable(v.string()),
  }),
)

export type UiConfigResource = v.InferOutput<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = v.partial(
  v.strictObject({ new: v.nullable(v.array(v.string())), fixed: v.nullable(v.array(v.string())) }),
)

export type UpdateChanges = v.InferOutput<typeof UpdateChangesSchema>

export const UpdateResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    version: v.nullable(v.string()),
    branch: v.nullable(v.string()),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fileName: v.nullable(v.string()),
    url: v.nullable(v.string()),
    installed: v.boolean(),
    installedOn: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    installable: v.boolean(),
    latest: v.boolean(),
    changes: UpdateChangesSchema,
    hash: v.nullable(v.string()),
  }),
)

export type UpdateResource = v.InferOutput<typeof UpdateResourceSchema>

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

export const getApiHandler = defineHandler({ response: ApiInfoResourceSchema })

export const getApiV1AuthorHandler = defineHandler({ response: v.array(AuthorResourceSchema) })

export const postApiV1AuthorHandler = defineHandler({
  json: AuthorResourceSchema,
  response: AuthorResourceSchema,
})

export const getApiV1AuthorIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AuthorResourceSchema,
})

export const putApiV1AuthorIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    moveFiles: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: AuthorResourceSchema,
  response: AuthorResourceSchema,
})

export const deleteApiV1AuthorIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    deleteFiles: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    addImportListExclusion: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
})

export const putApiV1AuthorEditorHandler = defineHandler({ json: AuthorEditorResourceSchema })

export const deleteApiV1AuthorEditorHandler = defineHandler({ json: AuthorEditorResourceSchema })

export const getApiV1AuthorLookupHandler = defineHandler({
  query: v.partial(v.object({ term: v.string() })),
})

export const getApiV1SystemBackupHandler = defineHandler({
  response: v.array(BackupResourceSchema),
})

export const deleteApiV1SystemBackupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1SystemBackupRestoreIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1SystemBackupRestoreUploadHandler = defineHandler({})

export const getApiV1BlocklistHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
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
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
  }),
  response: BlocklistResourcePagingResourceSchema,
})

export const deleteApiV1BlocklistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const deleteApiV1BlocklistBulkHandler = defineHandler({ json: BlocklistBulkResourceSchema })

export const getApiV1BookHandler = defineHandler({
  query: v.object({
    authorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    bookIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    titleSlug: v.optional(v.string()),
    includeAllAuthorBooks: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: v.array(BookResourceSchema),
})

export const postApiV1BookHandler = defineHandler({
  json: BookResourceSchema,
  response: BookResourceSchema,
})

export const getApiV1BookIdOverviewHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1BookIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BookResourceSchema,
})

export const putApiV1BookIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BookResourceSchema,
  response: BookResourceSchema,
})

export const deleteApiV1BookIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    deleteFiles: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    addImportListExclusion: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
})

export const putApiV1BookMonitorHandler = defineHandler({ json: BooksMonitoredResourceSchema })

export const putApiV1BookEditorHandler = defineHandler({ json: BookEditorResourceSchema })

export const deleteApiV1BookEditorHandler = defineHandler({ json: BookEditorResourceSchema })

export const getApiV1BookfileHandler = defineHandler({
  query: v.partial(
    v.object({
      authorId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookFileIds: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      bookId: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      unmapped: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  response: v.array(BookFileResourceSchema),
})

export const getApiV1BookfileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BookFileResourceSchema,
})

export const putApiV1BookfileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BookFileResourceSchema,
  response: BookFileResourceSchema,
})

export const deleteApiV1BookfileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV1BookfileEditorHandler = defineHandler({ json: BookFileListResourceSchema })

export const deleteApiV1BookfileBulkHandler = defineHandler({ json: BookFileListResourceSchema })

export const getApiV1BookLookupHandler = defineHandler({
  query: v.partial(v.object({ term: v.string() })),
})

export const postApiV1BookshelfHandler = defineHandler({ json: BookshelfResourceSchema })

export const getApiV1CalendarHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    unmonitored: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    includeAuthor: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: v.array(BookResourceSchema),
})

export const getApiV1CalendarIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BookResourceSchema,
})

export const getApiV1CommandHandler = defineHandler({ response: v.array(CommandResourceSchema) })

export const postApiV1CommandHandler = defineHandler({
  json: CommandResourceSchema,
  response: CommandResourceSchema,
})

export const getApiV1CommandIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CommandResourceSchema,
})

export const deleteApiV1CommandIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1CustomfilterHandler = defineHandler({
  response: v.array(CustomFilterResourceSchema),
})

export const postApiV1CustomfilterHandler = defineHandler({
  json: CustomFilterResourceSchema,
  response: CustomFilterResourceSchema,
})

export const getApiV1CustomfilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CustomFilterResourceSchema,
})

export const putApiV1CustomfilterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CustomFilterResourceSchema,
  response: CustomFilterResourceSchema,
})

export const deleteApiV1CustomfilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1CustomformatHandler = defineHandler({
  response: v.array(CustomFormatResourceSchema),
})

export const postApiV1CustomformatHandler = defineHandler({
  json: CustomFormatResourceSchema,
  response: CustomFormatResourceSchema,
})

export const getApiV1CustomformatIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: CustomFormatResourceSchema,
})

export const putApiV1CustomformatIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CustomFormatResourceSchema,
  response: CustomFormatResourceSchema,
})

export const deleteApiV1CustomformatIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1CustomformatSchemaHandler = defineHandler({})

export const getApiV1WantedCutoffHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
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
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    includeAuthor: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    monitored: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  response: BookResourcePagingResourceSchema,
})

export const getApiV1WantedCutoffIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BookResourceSchema,
})

export const getApiV1DelayprofileHandler = defineHandler({
  response: v.array(DelayProfileResourceSchema),
})

export const postApiV1DelayprofileHandler = defineHandler({
  json: DelayProfileResourceSchema,
  response: DelayProfileResourceSchema,
})

export const getApiV1DelayprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DelayProfileResourceSchema,
})

export const putApiV1DelayprofileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DelayProfileResourceSchema,
  response: DelayProfileResourceSchema,
})

export const deleteApiV1DelayprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV1DelayprofileReorderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      afterId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getApiV1ConfigDevelopmentHandler = defineHandler({
  response: DevelopmentConfigResourceSchema,
})

export const getApiV1ConfigDevelopmentIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DevelopmentConfigResourceSchema,
})

export const putApiV1ConfigDevelopmentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DevelopmentConfigResourceSchema,
  response: DevelopmentConfigResourceSchema,
})

export const getApiV1DiskspaceHandler = defineHandler({
  response: v.array(DiskSpaceResourceSchema),
})

export const getApiV1DownloadclientHandler = defineHandler({
  response: v.array(DownloadClientResourceSchema),
})

export const postApiV1DownloadclientHandler = defineHandler({
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: DownloadClientResourceSchema,
  response: DownloadClientResourceSchema,
})

export const getApiV1DownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DownloadClientResourceSchema,
})

export const putApiV1DownloadclientIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: DownloadClientResourceSchema,
  response: DownloadClientResourceSchema,
})

export const deleteApiV1DownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV1DownloadclientBulkHandler = defineHandler({
  json: DownloadClientBulkResourceSchema,
  response: DownloadClientResourceSchema,
})

export const deleteApiV1DownloadclientBulkHandler = defineHandler({
  json: DownloadClientBulkResourceSchema,
})

export const getApiV1DownloadclientSchemaHandler = defineHandler({
  response: v.array(DownloadClientResourceSchema),
})

export const postApiV1DownloadclientTestHandler = defineHandler({
  query: v.object({
    forceTest: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: DownloadClientResourceSchema,
})

export const postApiV1DownloadclientTestallHandler = defineHandler({})

export const postApiV1DownloadclientActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DownloadClientResourceSchema,
})

export const getApiV1ConfigDownloadclientHandler = defineHandler({
  response: DownloadClientConfigResourceSchema,
})

export const getApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: DownloadClientConfigResourceSchema,
})

export const putApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DownloadClientConfigResourceSchema,
  response: DownloadClientConfigResourceSchema,
})

export const getApiV1EditionHandler = defineHandler({
  query: v.partial(
    v.object({
      bookId: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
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
  response: v.array(EditionResourceSchema),
})

export const getApiV1FilesystemHandler = defineHandler({
  query: v.object({
    path: v.optional(v.string()),
    includeFiles: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    allowFoldersWithoutTrailingSlashes: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
})

export const getApiV1FilesystemTypeHandler = defineHandler({
  query: v.partial(v.object({ path: v.string() })),
})

export const getApiV1FilesystemMediafilesHandler = defineHandler({
  query: v.partial(v.object({ path: v.string() })),
})

export const getApiV1HealthHandler = defineHandler({ response: v.array(HealthResourceSchema) })

export const getApiV1HistoryHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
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
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    includeAuthor: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    ),
    includeBook: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    bookId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    downloadId: v.optional(v.string()),
  }),
  response: HistoryResourcePagingResourceSchema,
})

export const getApiV1HistorySinceHandler = defineHandler({
  query: v.object({
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    eventType: v.optional(EntityHistoryEventTypeSchema),
    includeAuthor: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    includeBook: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: v.array(HistoryResourceSchema),
})

export const getApiV1HistoryAuthorHandler = defineHandler({
  query: v.object({
    authorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    bookId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    eventType: v.optional(EntityHistoryEventTypeSchema),
    includeAuthor: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    includeBook: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: v.array(HistoryResourceSchema),
})

export const postApiV1HistoryFailedIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1ConfigHostHandler = defineHandler({ response: HostConfigResourceSchema })

export const getApiV1ConfigHostIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: HostConfigResourceSchema,
})

export const putApiV1ConfigHostIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: HostConfigResourceSchema,
  response: HostConfigResourceSchema,
})

export const getApiV1ImportlistHandler = defineHandler({
  response: v.array(ImportListResourceSchema),
})

export const postApiV1ImportlistHandler = defineHandler({
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: ImportListResourceSchema,
  response: ImportListResourceSchema,
})

export const getApiV1ImportlistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ImportListResourceSchema,
})

export const putApiV1ImportlistIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: ImportListResourceSchema,
  response: ImportListResourceSchema,
})

export const deleteApiV1ImportlistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV1ImportlistBulkHandler = defineHandler({
  json: ImportListBulkResourceSchema,
  response: ImportListResourceSchema,
})

export const deleteApiV1ImportlistBulkHandler = defineHandler({
  json: ImportListBulkResourceSchema,
})

export const getApiV1ImportlistSchemaHandler = defineHandler({
  response: v.array(ImportListResourceSchema),
})

export const postApiV1ImportlistTestHandler = defineHandler({
  query: v.object({
    forceTest: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: ImportListResourceSchema,
})

export const postApiV1ImportlistTestallHandler = defineHandler({})

export const postApiV1ImportlistActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: ImportListResourceSchema,
})

export const getApiV1ImportlistexclusionHandler = defineHandler({
  response: v.array(ImportListExclusionResourceSchema),
})

export const postApiV1ImportlistexclusionHandler = defineHandler({
  json: ImportListExclusionResourceSchema,
  response: ImportListExclusionResourceSchema,
})

export const getApiV1ImportlistexclusionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ImportListExclusionResourceSchema,
})

export const putApiV1ImportlistexclusionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ImportListExclusionResourceSchema,
  response: ImportListExclusionResourceSchema,
})

export const deleteApiV1ImportlistexclusionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1IndexerHandler = defineHandler({ response: v.array(IndexerResourceSchema) })

export const postApiV1IndexerHandler = defineHandler({
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: IndexerResourceSchema,
  response: IndexerResourceSchema,
})

export const getApiV1IndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: IndexerResourceSchema,
})

export const putApiV1IndexerIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: IndexerResourceSchema,
  response: IndexerResourceSchema,
})

export const deleteApiV1IndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const putApiV1IndexerBulkHandler = defineHandler({
  json: IndexerBulkResourceSchema,
  response: IndexerResourceSchema,
})

export const deleteApiV1IndexerBulkHandler = defineHandler({ json: IndexerBulkResourceSchema })

export const getApiV1IndexerSchemaHandler = defineHandler({
  response: v.array(IndexerResourceSchema),
})

export const postApiV1IndexerTestHandler = defineHandler({
  query: v.object({
    forceTest: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: IndexerResourceSchema,
})

export const postApiV1IndexerTestallHandler = defineHandler({})

export const postApiV1IndexerActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: IndexerResourceSchema,
})

export const getApiV1ConfigIndexerHandler = defineHandler({ response: IndexerConfigResourceSchema })

export const getApiV1ConfigIndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: IndexerConfigResourceSchema,
})

export const putApiV1ConfigIndexerIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IndexerConfigResourceSchema,
  response: IndexerConfigResourceSchema,
})

export const getApiV1IndexerflagHandler = defineHandler({
  response: v.array(IndexerFlagResourceSchema),
})

export const getApiV1LanguageHandler = defineHandler({ response: v.array(LanguageResourceSchema) })

export const getApiV1LanguageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: LanguageResourceSchema,
})

export const getApiV1LocalizationHandler = defineHandler({ response: v.string() })

export const getApiV1LogHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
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
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    level: v.optional(v.string()),
  }),
  response: LogResourcePagingResourceSchema,
})

export const getApiV1LogFileHandler = defineHandler({ response: v.array(LogFileResourceSchema) })

export const getApiV1LogFileFilenameHandler = defineHandler({
  param: v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }),
})

export const getApiV1ManualimportHandler = defineHandler({
  query: v.object({
    folder: v.optional(v.string()),
    downloadId: v.optional(v.string()),
    authorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    filterExistingFiles: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
    replaceExistingFiles: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  response: v.array(ManualImportResourceSchema),
})

export const postApiV1ManualimportHandler = defineHandler({
  json: v.array(ManualImportUpdateResourceSchema),
})

export const getApiV1MediacoverAuthorAuthorIdFilenameHandler = defineHandler({
  param: v.object({
    authorId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
  }),
})

export const getApiV1MediacoverBookBookIdFilenameHandler = defineHandler({
  param: v.object({
    bookId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
  }),
})

export const getApiV1ConfigMediamanagementHandler = defineHandler({
  response: MediaManagementConfigResourceSchema,
})

export const getApiV1ConfigMediamanagementIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MediaManagementConfigResourceSchema,
})

export const putApiV1ConfigMediamanagementIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: MediaManagementConfigResourceSchema,
  response: MediaManagementConfigResourceSchema,
})

export const getApiV1MetadataHandler = defineHandler({ response: v.array(MetadataResourceSchema) })

export const postApiV1MetadataHandler = defineHandler({
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: MetadataResourceSchema,
  response: MetadataResourceSchema,
})

export const getApiV1MetadataIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MetadataResourceSchema,
})

export const putApiV1MetadataIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: MetadataResourceSchema,
  response: MetadataResourceSchema,
})

export const deleteApiV1MetadataIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1MetadataSchemaHandler = defineHandler({
  response: v.array(MetadataResourceSchema),
})

export const postApiV1MetadataTestHandler = defineHandler({
  query: v.object({
    forceTest: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: MetadataResourceSchema,
})

export const postApiV1MetadataTestallHandler = defineHandler({})

export const postApiV1MetadataActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: MetadataResourceSchema,
})

export const getApiV1MetadataprofileHandler = defineHandler({
  response: v.array(MetadataProfileResourceSchema),
})

export const postApiV1MetadataprofileHandler = defineHandler({
  json: MetadataProfileResourceSchema,
  response: MetadataProfileResourceSchema,
})

export const getApiV1MetadataprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MetadataProfileResourceSchema,
})

export const putApiV1MetadataprofileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: MetadataProfileResourceSchema,
  response: MetadataProfileResourceSchema,
})

export const deleteApiV1MetadataprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1MetadataprofileSchemaHandler = defineHandler({
  response: MetadataProfileResourceSchema,
})

export const getApiV1ConfigMetadataproviderHandler = defineHandler({
  response: MetadataProviderConfigResourceSchema,
})

export const getApiV1ConfigMetadataproviderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MetadataProviderConfigResourceSchema,
})

export const putApiV1ConfigMetadataproviderIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: MetadataProviderConfigResourceSchema,
  response: MetadataProviderConfigResourceSchema,
})

export const getApiV1WantedMissingHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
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
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    includeAuthor: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    monitored: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  response: BookResourcePagingResourceSchema,
})

export const getApiV1WantedMissingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BookResourceSchema,
})

export const getApiV1ConfigNamingHandler = defineHandler({ response: NamingConfigResourceSchema })

export const getApiV1ConfigNamingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: NamingConfigResourceSchema,
})

export const putApiV1ConfigNamingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: NamingConfigResourceSchema,
  response: NamingConfigResourceSchema,
})

export const getApiV1ConfigNamingExamplesHandler = defineHandler({
  query: v.partial(
    v.object({
      renameBooks: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      replaceIllegalCharacters: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      colonReplacementFormat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      standardBookFormat: v.string(),
      authorFolderFormat: v.string(),
      includeAuthorName: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeBookTitle: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeQuality: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      replaceSpaces: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      separator: v.string(),
      numberStyle: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      resourceName: v.string(),
    }),
  ),
})

export const getApiV1NotificationHandler = defineHandler({
  response: v.array(NotificationResourceSchema),
})

export const postApiV1NotificationHandler = defineHandler({
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: NotificationResourceSchema,
  response: NotificationResourceSchema,
})

export const getApiV1NotificationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: NotificationResourceSchema,
})

export const putApiV1NotificationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    forceSave: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: NotificationResourceSchema,
  response: NotificationResourceSchema,
})

export const deleteApiV1NotificationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1NotificationSchemaHandler = defineHandler({
  response: v.array(NotificationResourceSchema),
})

export const postApiV1NotificationTestHandler = defineHandler({
  query: v.object({
    forceTest: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: NotificationResourceSchema,
})

export const postApiV1NotificationTestallHandler = defineHandler({})

export const postApiV1NotificationActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: NotificationResourceSchema,
})

export const getApiV1ParseHandler = defineHandler({
  query: v.partial(v.object({ title: v.string() })),
  response: ParseResourceSchema,
})

export const getApiV1QualitydefinitionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: QualityDefinitionResourceSchema,
})

export const putApiV1QualitydefinitionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: QualityDefinitionResourceSchema,
  response: QualityDefinitionResourceSchema,
})

export const getApiV1QualitydefinitionHandler = defineHandler({
  response: v.array(QualityDefinitionResourceSchema),
})

export const putApiV1QualitydefinitionUpdateHandler = defineHandler({
  json: v.array(QualityDefinitionResourceSchema),
})

export const getApiV1QualityprofileHandler = defineHandler({
  response: v.array(QualityProfileResourceSchema),
})

export const postApiV1QualityprofileHandler = defineHandler({
  json: QualityProfileResourceSchema,
  response: QualityProfileResourceSchema,
})

export const getApiV1QualityprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: QualityProfileResourceSchema,
})

export const putApiV1QualityprofileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: QualityProfileResourceSchema,
  response: QualityProfileResourceSchema,
})

export const deleteApiV1QualityprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1QualityprofileSchemaHandler = defineHandler({
  response: QualityProfileResourceSchema,
})

export const deleteApiV1QueueIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    removeFromClient: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
    blocklist: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    skipRedownload: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    changeCategory: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
})

export const deleteApiV1QueueBulkHandler = defineHandler({
  query: v.object({
    removeFromClient: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
    blocklist: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    skipRedownload: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    changeCategory: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  json: QueueBulkResourceSchema,
})

export const getApiV1QueueHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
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
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    sortKey: v.optional(v.string()),
    sortDirection: v.optional(SortDirectionSchema),
    includeUnknownAuthorItems: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    includeAuthor: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    includeBook: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: QueueResourcePagingResourceSchema,
})

export const postApiV1QueueGrabIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1QueueGrabBulkHandler = defineHandler({ json: QueueBulkResourceSchema })

export const getApiV1QueueDetailsHandler = defineHandler({
  query: v.object({
    authorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    bookIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    includeAuthor: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    includeBook: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
  response: v.array(QueueResourceSchema),
})

export const getApiV1QueueStatusHandler = defineHandler({ response: QueueStatusResourceSchema })

export const getApiV1ReleaseHandler = defineHandler({
  query: v.partial(
    v.object({
      bookId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      authorId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(ReleaseResourceSchema),
})

export const postApiV1ReleaseHandler = defineHandler({
  json: ReleaseResourceSchema,
  response: ReleaseResourceSchema,
})

export const getApiV1ReleaseprofileHandler = defineHandler({
  response: v.array(ReleaseProfileResourceSchema),
})

export const postApiV1ReleaseprofileHandler = defineHandler({
  json: ReleaseProfileResourceSchema,
  response: ReleaseProfileResourceSchema,
})

export const getApiV1ReleaseprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ReleaseProfileResourceSchema,
})

export const putApiV1ReleaseprofileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ReleaseProfileResourceSchema,
  response: ReleaseProfileResourceSchema,
})

export const deleteApiV1ReleaseprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postApiV1ReleasePushHandler = defineHandler({
  json: ReleaseResourceSchema,
  response: ReleaseResourceSchema,
})

export const getApiV1RemotepathmappingHandler = defineHandler({
  response: v.array(RemotePathMappingResourceSchema),
})

export const postApiV1RemotepathmappingHandler = defineHandler({
  json: RemotePathMappingResourceSchema,
  response: RemotePathMappingResourceSchema,
})

export const getApiV1RemotepathmappingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: RemotePathMappingResourceSchema,
})

export const putApiV1RemotepathmappingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: RemotePathMappingResourceSchema,
  response: RemotePathMappingResourceSchema,
})

export const deleteApiV1RemotepathmappingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1RenameHandler = defineHandler({
  query: v.partial(
    v.object({
      authorId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(RenameBookResourceSchema),
})

export const getApiV1RetagHandler = defineHandler({
  query: v.partial(
    v.object({
      authorId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bookId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(RetagBookResourceSchema),
})

export const getApiV1RootfolderHandler = defineHandler({
  response: v.array(RootFolderResourceSchema),
})

export const postApiV1RootfolderHandler = defineHandler({
  json: RootFolderResourceSchema,
  response: RootFolderResourceSchema,
})

export const getApiV1RootfolderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: RootFolderResourceSchema,
})

export const putApiV1RootfolderIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: RootFolderResourceSchema,
  response: RootFolderResourceSchema,
})

export const deleteApiV1RootfolderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1SearchHandler = defineHandler({
  query: v.partial(v.object({ term: v.string() })),
})

export const getApiV1SeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      authorId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SeriesResourceSchema),
})

export const getApiV1SystemStatusHandler = defineHandler({ response: SystemResourceSchema })

export const getApiV1SystemRoutesHandler = defineHandler({})

export const getApiV1SystemRoutesDuplicateHandler = defineHandler({})

export const postApiV1SystemShutdownHandler = defineHandler({})

export const postApiV1SystemRestartHandler = defineHandler({})

export const getApiV1TagHandler = defineHandler({ response: v.array(TagResourceSchema) })

export const postApiV1TagHandler = defineHandler({
  json: TagResourceSchema,
  response: TagResourceSchema,
})

export const getApiV1TagIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TagResourceSchema,
})

export const putApiV1TagIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: TagResourceSchema,
  response: TagResourceSchema,
})

export const deleteApiV1TagIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1TagDetailHandler = defineHandler({
  response: v.array(TagDetailsResourceSchema),
})

export const getApiV1TagDetailIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TagDetailsResourceSchema,
})

export const getApiV1SystemTaskHandler = defineHandler({ response: v.array(TaskResourceSchema) })

export const getApiV1SystemTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TaskResourceSchema,
})

export const getApiV1ConfigUiIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: UiConfigResourceSchema,
})

export const putApiV1ConfigUiIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UiConfigResourceSchema,
  response: UiConfigResourceSchema,
})

export const getApiV1ConfigUiHandler = defineHandler({ response: UiConfigResourceSchema })

export const getApiV1UpdateHandler = defineHandler({ response: v.array(UpdateResourceSchema) })

export const getApiV1LogFileUpdateHandler = defineHandler({
  response: v.array(LogFileResourceSchema),
})

export const getApiV1LogFileUpdateFilenameHandler = defineHandler({
  param: v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }),
})

export const getLoginHandler = defineHandler({})

export const postLoginHandler = defineHandler({
  query: v.partial(v.object({ returnUrl: v.string() })),
  form: v.partial(v.object({ username: v.string(), password: v.string(), rememberMe: v.string() })),
})

export const getLogoutHandler = defineHandler({})

export const getFeedV1CalendarReadarrIcsHandler = defineHandler({
  query: v.object({
    pastDays: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '7',
      ),
      v.metadata({ default: 7 }),
    ),
    futureDays: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '28',
      ),
      v.metadata({ default: 28 }),
    ),
    tagList: v.optional(v.string(), ''),
    unmonitored: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
})

export const getPingHandler = defineHandler({ response: PingResourceSchema })

export const headPingHandler = defineHandler({ response: PingResourceSchema })

export const getContentPathHandler = defineHandler({
  param: v.object({ path: v.pipe(v.string(), v.regex(/^(?!\/*api\/).*/)) }),
})

export const getHandler = defineHandler({ param: v.object({ path: v.string() }) })

export const getPathHandler = defineHandler({
  param: v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) }),
})
