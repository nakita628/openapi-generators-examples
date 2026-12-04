import * as v from 'valibot'

export const MonitorTypesSchema = v.pipe(
  v.picklist(['all', 'future', 'missing', 'existing', 'latest', 'first', 'none', 'unknown']),
  v.metadata({ ref: 'MonitorTypes' }),
)

export type MonitorTypes = v.InferOutput<typeof MonitorTypesSchema>

export const AddAuthorOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      monitor: MonitorTypesSchema,
      booksToMonitor: v.nullable(v.array(v.string())),
      monitored: v.boolean(),
      searchForMissingBooks: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'AddAuthorOptions' }),
)

export type AddAuthorOptions = v.InferOutput<typeof AddAuthorOptionsSchema>

export const BookAddTypeSchema = v.pipe(
  v.picklist(['automatic', 'manual']),
  v.metadata({ ref: 'BookAddType' }),
)

export type BookAddType = v.InferOutput<typeof BookAddTypeSchema>

export const AddBookOptionsSchema = v.pipe(
  v.partial(v.strictObject({ addType: BookAddTypeSchema, searchForNewBook: v.boolean() })),
  v.metadata({ ref: 'AddBookOptions' }),
)

export type AddBookOptions = v.InferOutput<typeof AddBookOptionsSchema>

export const AllowFingerprintingSchema = v.pipe(
  v.picklist(['never', 'newFiles', 'allFiles']),
  v.metadata({ ref: 'AllowFingerprinting' }),
)

export type AllowFingerprinting = v.InferOutput<typeof AllowFingerprintingSchema>

export const ApiInfoResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      current: v.nullable(v.string()),
      deprecated: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'ApiInfoResource' }),
)

export type ApiInfoResource = v.InferOutput<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = v.pipe(
  v.picklist(['add', 'remove', 'replace']),
  v.metadata({ ref: 'ApplyTags' }),
)

export type ApplyTags = v.InferOutput<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = v.pipe(
  v.picklist(['enabled', 'disabledForLocalAddresses']),
  v.metadata({ ref: 'AuthenticationRequiredType' }),
)

export type AuthenticationRequiredType = v.InferOutput<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.picklist(['none', 'basic', 'forms', 'external']),
  v.metadata({ ref: 'AuthenticationType' }),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const NewItemMonitorTypesSchema = v.pipe(
  v.picklist(['all', 'none', 'new']),
  v.metadata({ ref: 'NewItemMonitorTypes' }),
)

export type NewItemMonitorTypes = v.InferOutput<typeof NewItemMonitorTypesSchema>

export const AuthorStatusTypeSchema = v.pipe(
  v.picklist(['continuing', 'ended']),
  v.metadata({ ref: 'AuthorStatusType' }),
)

export type AuthorStatusType = v.InferOutput<typeof AuthorStatusTypeSchema>

export const MediaCoverTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'MediaCoverTypes' }),
)

export type MediaCoverTypes = v.InferOutput<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = v.pipe(
  v.partial(
    v.strictObject({
      url: v.nullable(v.string()),
      coverType: MediaCoverTypesSchema,
      extension: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
      remoteUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'MediaCover' }),
)

export type MediaCover = v.InferOutput<typeof MediaCoverSchema>

export const LinksSchema = v.pipe(
  v.partial(v.strictObject({ url: v.nullable(v.string()), name: v.nullable(v.string()) })),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const RatingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      votes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      value: v.number(),
      popularity: v.pipe(v.number(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Ratings' }),
)

export type Ratings = v.InferOutput<typeof RatingsSchema>

export const AuthorMetadataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthorMetadata' }),
)

export type AuthorMetadata = v.InferOutput<typeof AuthorMetadataSchema>

export const AuthorMetadataLazyLoadedSchema = v.pipe(
  v.partial(
    v.strictObject({
      value: AuthorMetadataSchema,
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'AuthorMetadataLazyLoaded' }),
)

export type AuthorMetadataLazyLoaded = v.InferOutput<typeof AuthorMetadataLazyLoadedSchema>

export const ICustomFormatSpecificationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ICustomFormatSpecification' }),
)

export type ICustomFormatSpecification = v.InferOutput<typeof ICustomFormatSpecificationSchema>

export const CustomFormatSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      includeCustomFormatWhenRenaming: v.boolean(),
      specifications: v.nullable(v.array(ICustomFormatSpecificationSchema)),
    }),
  ),
  v.metadata({ ref: 'CustomFormat' }),
)

export type CustomFormat = v.InferOutput<typeof CustomFormatSchema>

export const ProfileFormatItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      format: CustomFormatSchema,
      score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ProfileFormatItem' }),
)

export type ProfileFormatItem = v.InferOutput<typeof ProfileFormatItemSchema>

export const QualitySchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Quality' }),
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
  v.pipe(
    v.partial(
      v.strictObject({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        name: v.nullable(v.string()),
        quality: QualitySchema,
        items: v.nullable(v.array(v.lazy(() => QualityProfileQualityItemSchema))),
        allowed: v.boolean(),
      }),
    ),
    v.metadata({ ref: 'QualityProfileQualityItem' }),
  )

export type QualityProfileQualityItem = v.InferOutput<typeof QualityProfileQualityItemSchema>

export const QualityProfileSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QualityProfile' }),
)

export type QualityProfile = v.InferOutput<typeof QualityProfileSchema>

export const QualityProfileLazyLoadedSchema = v.pipe(
  v.partial(
    v.strictObject({
      value: QualityProfileSchema,
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'QualityProfileLazyLoaded' }),
)

export type QualityProfileLazyLoaded = v.InferOutput<typeof QualityProfileLazyLoadedSchema>

export const MetadataProfileSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MetadataProfile' }),
)

export type MetadataProfile = v.InferOutput<typeof MetadataProfileSchema>

export const MetadataProfileLazyLoadedSchema = v.pipe(
  v.partial(
    v.strictObject({
      value: MetadataProfileSchema,
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'MetadataProfileLazyLoaded' }),
)

export type MetadataProfileLazyLoaded = v.InferOutput<typeof MetadataProfileLazyLoadedSchema>

export const RevisionSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      real: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isRepack: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Revision' }),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const QualityModelSchema = v.pipe(
  v.partial(v.strictObject({ quality: QualitySchema, revision: RevisionSchema })),
  v.metadata({ ref: 'QualityModel' }),
)

export type QualityModel = v.InferOutput<typeof QualityModelSchema>

export const IndexerFlagsSchema = v.pipe(
  v.picklist([
    'freeleech',
    'halfleech',
    'doubleUpload',
    'internal',
    'scene',
    'freeleech75',
    'freeleech25',
  ]),
  v.metadata({ ref: 'IndexerFlags' }),
)

export type IndexerFlags = v.InferOutput<typeof IndexerFlagsSchema>

export const MediaInfoModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      audioFormat: v.nullable(v.string()),
      audioBitrate: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      audioChannels: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      audioBits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      audioSampleRate: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'MediaInfoModel' }),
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

export const AuthorSchema: v.GenericSchema<AuthorType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Author' }),
)

export type Author = v.InferOutput<typeof AuthorSchema>

type BookListLazyLoadedType = {
  value?: (v.InferOutput<typeof BookSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const BookListLazyLoadedSchema: v.GenericSchema<BookListLazyLoadedType> = v.pipe(
  v.partial(
    v.strictObject({
      value: v.pipe(v.nullable(v.array(v.lazy(() => BookSchema))), v.metadata({ readOnly: true })),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'BookListLazyLoaded' }),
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

export const BookSchema: v.GenericSchema<BookType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Book' }),
)

export type Book = v.InferOutput<typeof BookSchema>

type AuthorLazyLoadedType = {
  value?: v.InferOutput<typeof AuthorSchema> | undefined
  isLoaded?: boolean | undefined
}

export const AuthorLazyLoadedSchema: v.GenericSchema<AuthorLazyLoadedType> = v.pipe(
  v.partial(
    v.strictObject({
      value: v.lazy(() => AuthorSchema),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'AuthorLazyLoaded' }),
)

export type AuthorLazyLoaded = v.InferOutput<typeof AuthorLazyLoadedSchema>

type EditionListLazyLoadedType = {
  value?: (v.InferOutput<typeof EditionSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const EditionListLazyLoadedSchema: v.GenericSchema<EditionListLazyLoadedType> = v.pipe(
  v.partial(
    v.strictObject({
      value: v.pipe(
        v.nullable(v.array(v.lazy(() => EditionSchema))),
        v.metadata({ readOnly: true }),
      ),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'EditionListLazyLoaded' }),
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

export const EditionSchema: v.GenericSchema<EditionType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Edition' }),
)

export type Edition = v.InferOutput<typeof EditionSchema>

type BookLazyLoadedType = {
  value?: v.InferOutput<typeof BookSchema> | undefined
  isLoaded?: boolean | undefined
}

export const BookLazyLoadedSchema: v.GenericSchema<BookLazyLoadedType> = v.pipe(
  v.partial(
    v.strictObject({
      value: v.lazy(() => BookSchema),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'BookLazyLoaded' }),
)

export type BookLazyLoaded = v.InferOutput<typeof BookLazyLoadedSchema>

type BookFileListLazyLoadedType = {
  value?: (v.InferOutput<typeof BookFileSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const BookFileListLazyLoadedSchema: v.GenericSchema<BookFileListLazyLoadedType> = v.pipe(
  v.partial(
    v.strictObject({
      value: v.pipe(
        v.nullable(v.array(v.lazy(() => BookFileSchema))),
        v.metadata({ readOnly: true }),
      ),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'BookFileListLazyLoaded' }),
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

export const BookFileSchema: v.GenericSchema<BookFileType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BookFile' }),
)

export type BookFile = v.InferOutput<typeof BookFileSchema>

type EditionLazyLoadedType = {
  value?: v.InferOutput<typeof EditionSchema> | undefined
  isLoaded?: boolean | undefined
}

export const EditionLazyLoadedSchema: v.GenericSchema<EditionLazyLoadedType> = v.pipe(
  v.partial(
    v.strictObject({
      value: v.lazy(() => EditionSchema),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'EditionLazyLoaded' }),
)

export type EditionLazyLoaded = v.InferOutput<typeof EditionLazyLoadedSchema>

type SeriesBookLinkListLazyLoadedType = {
  value?: (v.InferOutput<typeof SeriesBookLinkSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const SeriesBookLinkListLazyLoadedSchema: v.GenericSchema<SeriesBookLinkListLazyLoadedType> =
  v.pipe(
    v.partial(
      v.strictObject({
        value: v.pipe(
          v.nullable(v.array(v.lazy(() => SeriesBookLinkSchema))),
          v.metadata({ readOnly: true }),
        ),
        isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      }),
    ),
    v.metadata({ ref: 'SeriesBookLinkListLazyLoaded' }),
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

export const SeriesBookLinkSchema: v.GenericSchema<SeriesBookLinkType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SeriesBookLink' }),
)

export type SeriesBookLink = v.InferOutput<typeof SeriesBookLinkSchema>

type SeriesLazyLoadedType = {
  value?: v.InferOutput<typeof SeriesSchema> | undefined
  isLoaded?: boolean | undefined
}

export const SeriesLazyLoadedSchema: v.GenericSchema<SeriesLazyLoadedType> = v.pipe(
  v.partial(
    v.strictObject({
      value: v.lazy(() => SeriesSchema),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'SeriesLazyLoaded' }),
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

export const SeriesSchema: v.GenericSchema<SeriesType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Series' }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

type SeriesListLazyLoadedType = {
  value?: (v.InferOutput<typeof SeriesSchema>[] | null) | undefined
  isLoaded?: boolean | undefined
}

export const SeriesListLazyLoadedSchema: v.GenericSchema<SeriesListLazyLoadedType> = v.pipe(
  v.partial(
    v.strictObject({
      value: v.pipe(
        v.nullable(v.array(v.lazy(() => SeriesSchema))),
        v.metadata({ readOnly: true }),
      ),
      isLoaded: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'SeriesListLazyLoaded' }),
)

export type SeriesListLazyLoaded = v.InferOutput<typeof SeriesListLazyLoadedSchema>

export const AuthorEditorResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthorEditorResource' }),
)

export type AuthorEditorResource = v.InferOutput<typeof AuthorEditorResourceSchema>

export const AuthorStatisticsResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookFileCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'AuthorStatisticsResource' }),
)

export type AuthorStatisticsResource = v.InferOutput<typeof AuthorStatisticsResourceSchema>

export const AuthorResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthorResource' }),
)

export type AuthorResource = v.InferOutput<typeof AuthorResourceSchema>

export const AuthorTitleInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      title: v.nullable(v.string()),
      titleWithoutYear: v.nullable(v.string()),
      year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AuthorTitleInfo' }),
)

export type AuthorTitleInfo = v.InferOutput<typeof AuthorTitleInfoSchema>

export const BackupTypeSchema = v.pipe(
  v.picklist(['scheduled', 'manual', 'update']),
  v.metadata({ ref: 'BackupType' }),
)

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const BackupResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BackupResource' }),
)

export type BackupResource = v.InferOutput<typeof BackupResourceSchema>

export const BlocklistBulkResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    }),
  ),
  v.metadata({ ref: 'BlocklistBulkResource' }),
)

export type BlocklistBulkResource = v.InferOutput<typeof BlocklistBulkResourceSchema>

export const SelectOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      hint: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SelectOption' }),
)

export type SelectOption = v.InferOutput<typeof SelectOptionSchema>

export const FieldSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Field' }),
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
  v.pipe(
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
    ),
    v.metadata({ ref: 'CustomFormatSpecificationSchema' }),
  )

export type CustomFormatSpecificationSchema = v.InferOutput<
  typeof CustomFormatSpecificationSchemaSchema
>

export const CustomFormatResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      includeCustomFormatWhenRenaming: v.nullable(v.boolean()),
      specifications: v.nullable(v.array(CustomFormatSpecificationSchemaSchema)),
    }),
  ),
  v.metadata({ ref: 'CustomFormatResource' }),
)

export type CustomFormatResource = v.InferOutput<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = v.pipe(
  v.picklist(['unknown', 'usenet', 'torrent']),
  v.metadata({ ref: 'DownloadProtocol' }),
)

export type DownloadProtocol = v.InferOutput<typeof DownloadProtocolSchema>

export const BlocklistResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BlocklistResource' }),
)

export type BlocklistResource = v.InferOutput<typeof BlocklistResourceSchema>

export const SortDirectionSchema = v.pipe(
  v.picklist(['default', 'ascending', 'descending']),
  v.metadata({ ref: 'SortDirection' }),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(BlocklistResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'BlocklistResourcePagingResource' }),
)

export type BlocklistResourcePagingResource = v.InferOutput<
  typeof BlocklistResourcePagingResourceSchema
>

export const BookEditorResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      monitored: v.nullable(v.boolean()),
      deleteFiles: v.nullable(v.boolean()),
      addImportListExclusion: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'BookEditorResource' }),
)

export type BookEditorResource = v.InferOutput<typeof BookEditorResourceSchema>

export const BookFileListResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookFileIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      quality: QualityModelSchema,
    }),
  ),
  v.metadata({ ref: 'BookFileListResource' }),
)

export type BookFileListResource = v.InferOutput<typeof BookFileListResourceSchema>

export const MediaInfoResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      audioChannels: v.number(),
      audioBitRate: v.nullable(v.string()),
      audioCodec: v.nullable(v.string()),
      audioBits: v.nullable(v.string()),
      audioSampleRate: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'MediaInfoResource' }),
)

export type MediaInfoResource = v.InferOutput<typeof MediaInfoResourceSchema>

export const IsoCountrySchema = v.pipe(
  v.partial(
    v.strictObject({ twoLetterCode: v.nullable(v.string()), name: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'IsoCountry' }),
)

export type IsoCountry = v.InferOutput<typeof IsoCountrySchema>

export const ParsedTrackInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ParsedTrackInfo' }),
)

export type ParsedTrackInfo = v.InferOutput<typeof ParsedTrackInfoSchema>

export const BookFileResourceSchema = v.pipe(
  v.partial(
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
      qualityWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      indexerFlags: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      mediaInfo: MediaInfoResourceSchema,
      qualityCutoffNotMet: v.boolean(),
      audioTags: ParsedTrackInfoSchema,
    }),
  ),
  v.metadata({ ref: 'BookFileResource' }),
)

export type BookFileResource = v.InferOutput<typeof BookFileResourceSchema>

export const BookStatisticsResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookFileCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'BookStatisticsResource' }),
)

export type BookStatisticsResource = v.InferOutput<typeof BookStatisticsResourceSchema>

export const EditionResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EditionResource' }),
)

export type EditionResource = v.InferOutput<typeof EditionResourceSchema>

export const BookResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BookResource' }),
)

export type BookResource = v.InferOutput<typeof BookResourceSchema>

export const BookResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(BookResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'BookResourcePagingResource' }),
)

export type BookResourcePagingResource = v.InferOutput<typeof BookResourcePagingResourceSchema>

export const BooksMonitoredResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      bookIds: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      monitored: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'BooksMonitoredResource' }),
)

export type BooksMonitoredResource = v.InferOutput<typeof BooksMonitoredResourceSchema>

export const BookshelfAuthorResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      monitored: v.nullable(v.boolean()),
      books: v.nullable(v.array(BookResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'BookshelfAuthorResource' }),
)

export type BookshelfAuthorResource = v.InferOutput<typeof BookshelfAuthorResourceSchema>

export const MonitoringOptionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      monitor: MonitorTypesSchema,
      booksToMonitor: v.nullable(v.array(v.string())),
      monitored: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'MonitoringOptions' }),
)

export type MonitoringOptions = v.InferOutput<typeof MonitoringOptionsSchema>

export const BookshelfResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      authors: v.nullable(v.array(BookshelfAuthorResourceSchema)),
      monitoringOptions: MonitoringOptionsSchema,
      monitorNewItems: NewItemMonitorTypesSchema,
    }),
  ),
  v.metadata({ ref: 'BookshelfResource' }),
)

export type BookshelfResource = v.InferOutput<typeof BookshelfResourceSchema>

export const CertificateValidationTypeSchema = v.pipe(
  v.picklist(['enabled', 'disabledForLocalAddresses', 'disabled']),
  v.metadata({ ref: 'CertificateValidationType' }),
)

export type CertificateValidationType = v.InferOutput<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = v.pipe(
  v.picklist(['unspecified', 'manual', 'scheduled']),
  v.metadata({ ref: 'CommandTrigger' }),
)

export type CommandTrigger = v.InferOutput<typeof CommandTriggerSchema>

export const CommandSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Command' }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommandPrioritySchema = v.pipe(
  v.picklist(['normal', 'high', 'low']),
  v.metadata({ ref: 'CommandPriority' }),
)

export type CommandPriority = v.InferOutput<typeof CommandPrioritySchema>

export const CommandStatusSchema = v.pipe(
  v.picklist(['queued', 'started', 'completed', 'failed', 'aborted', 'cancelled', 'orphaned']),
  v.metadata({ ref: 'CommandStatus' }),
)

export type CommandStatus = v.InferOutput<typeof CommandStatusSchema>

export const CommandResultSchema = v.pipe(
  v.picklist(['unknown', 'successful', 'unsuccessful']),
  v.metadata({ ref: 'CommandResult' }),
)

export type CommandResult = v.InferOutput<typeof CommandResultSchema>

export const CommandResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CommandResource' }),
)

export type CommandResource = v.InferOutput<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      type: v.nullable(v.string()),
      label: v.nullable(v.string()),
      filters: v.nullable(v.array(v.record(v.string(), v.any()))),
    }),
  ),
  v.metadata({ ref: 'CustomFilterResource' }),
)

export type CustomFilterResource = v.InferOutput<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = v.pipe(
  v.picklist(['sqLite', 'postgreSQL']),
  v.metadata({ ref: 'DatabaseType' }),
)

export type DatabaseType = v.InferOutput<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      enableUsenet: v.boolean(),
      enableTorrent: v.boolean(),
      preferredProtocol: DownloadProtocolSchema,
      usenetDelay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      torrentDelay: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'DelayProfileResource' }),
)

export type DelayProfileResource = v.InferOutput<typeof DelayProfileResourceSchema>

export const DevelopmentConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      metadataSource: v.nullable(v.string()),
      consoleLogLevel: v.nullable(v.string()),
      logSql: v.boolean(),
      logRotate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      filterSentryEvents: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'DevelopmentConfigResource' }),
)

export type DevelopmentConfigResource = v.InferOutput<typeof DevelopmentConfigResourceSchema>

export const DiskSpaceResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DiskSpaceResource' }),
)

export type DiskSpaceResource = v.InferOutput<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DownloadClientBulkResource' }),
)

export type DownloadClientBulkResource = v.InferOutput<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      downloadClientWorkingFolders: v.nullable(v.string()),
      enableCompletedDownloadHandling: v.boolean(),
      autoRedownloadFailed: v.boolean(),
      autoRedownloadFailedFromInteractiveSearch: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'DownloadClientConfigResource' }),
)

export type DownloadClientConfigResource = v.InferOutput<typeof DownloadClientConfigResourceSchema>

export const ProviderMessageTypeSchema = v.pipe(
  v.picklist(['info', 'warning', 'error']),
  v.metadata({ ref: 'ProviderMessageType' }),
)

export type ProviderMessageType = v.InferOutput<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = v.pipe(
  v.partial(v.strictObject({ message: v.nullable(v.string()), type: ProviderMessageTypeSchema })),
  v.metadata({ ref: 'ProviderMessage' }),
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

export const DownloadClientResourceSchema: v.GenericSchema<DownloadClientResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DownloadClientResource' }),
)

export type DownloadClientResource = v.InferOutput<typeof DownloadClientResourceSchema>

export const EntityHistoryEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EntityHistoryEventType' }),
)

export type EntityHistoryEventType = v.InferOutput<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = v.pipe(
  v.picklist(['none', 'bookReleaseDate']),
  v.metadata({ ref: 'FileDateType' }),
)

export type FileDateType = v.InferOutput<typeof FileDateTypeSchema>

export const HealthCheckResultSchema = v.pipe(
  v.picklist(['ok', 'notice', 'warning', 'error']),
  v.metadata({ ref: 'HealthCheckResult' }),
)

export type HealthCheckResult = v.InferOutput<typeof HealthCheckResultSchema>

export const HealthResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      source: v.nullable(v.string()),
      type: HealthCheckResultSchema,
      message: v.nullable(v.string()),
      wikiUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'HealthResource' }),
)

export type HealthResource = v.InferOutput<typeof HealthResourceSchema>

export const HistoryResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'HistoryResource' }),
)

export type HistoryResource = v.InferOutput<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(HistoryResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'HistoryResourcePagingResource' }),
)

export type HistoryResourcePagingResource = v.InferOutput<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = v.pipe(
  v.picklist(['builtIn', 'script', 'external', 'apt', 'docker']),
  v.metadata({ ref: 'UpdateMechanism' }),
)

export type UpdateMechanism = v.InferOutput<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = v.pipe(
  v.picklist(['http', 'socks4', 'socks5']),
  v.metadata({ ref: 'ProxyType' }),
)

export type ProxyType = v.InferOutput<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'HostConfigResource' }),
)

export type HostConfigResource = v.InferOutput<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ImportListBulkResource' }),
)

export type ImportListBulkResource = v.InferOutput<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      foreignId: v.nullable(v.string()),
      authorName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ImportListExclusionResource' }),
)

export type ImportListExclusionResource = v.InferOutput<typeof ImportListExclusionResourceSchema>

export const ImportListMonitorTypeSchema = v.pipe(
  v.picklist(['none', 'specificBook', 'entireAuthor']),
  v.metadata({ ref: 'ImportListMonitorType' }),
)

export type ImportListMonitorType = v.InferOutput<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = v.pipe(
  v.picklist(['program', 'goodreads', 'other']),
  v.metadata({ ref: 'ImportListType' }),
)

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

export const ImportListResourceSchema: v.GenericSchema<ImportListResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ImportListResource' }),
)

export type ImportListResource = v.InferOutput<typeof ImportListResourceSchema>

export const IndexerBulkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerBulkResource' }),
)

export type IndexerBulkResource = v.InferOutput<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerConfigResource' }),
)

export type IndexerConfigResource = v.InferOutput<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      nameLower: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'IndexerFlagResource' }),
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

export const IndexerResourceSchema: v.GenericSchema<IndexerResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IndexerResource' }),
)

export type IndexerResource = v.InferOutput<typeof IndexerResourceSchema>

export const LanguageResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      nameLower: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'LanguageResource' }),
)

export type LanguageResource = v.InferOutput<typeof LanguageResourceSchema>

export const LogFileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogFileResource' }),
)

export type LogFileResource = v.InferOutput<typeof LogFileResourceSchema>

export const LogResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogResource' }),
)

export type LogResource = v.InferOutput<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(LogResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'LogResourcePagingResource' }),
)

export type LogResourcePagingResource = v.InferOutput<typeof LogResourcePagingResourceSchema>

export const RejectionTypeSchema = v.pipe(
  v.picklist(['permanent', 'temporary']),
  v.metadata({ ref: 'RejectionType' }),
)

export type RejectionType = v.InferOutput<typeof RejectionTypeSchema>

export const RejectionSchema = v.pipe(
  v.partial(v.strictObject({ reason: v.nullable(v.string()), type: RejectionTypeSchema })),
  v.metadata({ ref: 'Rejection' }),
)

export type Rejection = v.InferOutput<typeof RejectionSchema>

export const ManualImportResourceSchema = v.pipe(
  v.partial(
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
      qualityWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      downloadId: v.nullable(v.string()),
      indexerFlags: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      rejections: v.nullable(v.array(RejectionSchema)),
      audioTags: ParsedTrackInfoSchema,
      additionalFile: v.boolean(),
      replaceExistingFiles: v.boolean(),
      disableReleaseSwitching: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ManualImportResource' }),
)

export type ManualImportResource = v.InferOutput<typeof ManualImportResourceSchema>

export const ManualImportUpdateResourceSchema = v.pipe(
  v.partial(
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
      indexerFlags: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      downloadId: v.nullable(v.string()),
      additionalFile: v.boolean(),
      replaceExistingFiles: v.boolean(),
      disableReleaseSwitching: v.boolean(),
      rejections: v.nullable(v.array(RejectionSchema)),
    }),
  ),
  v.metadata({ ref: 'ManualImportUpdateResource' }),
)

export type ManualImportUpdateResource = v.InferOutput<typeof ManualImportUpdateResourceSchema>

export const ProperDownloadTypesSchema = v.pipe(
  v.picklist(['preferAndUpgrade', 'doNotUpgrade', 'doNotPrefer']),
  v.metadata({ ref: 'ProperDownloadTypes' }),
)

export type ProperDownloadTypes = v.InferOutput<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = v.pipe(
  v.picklist(['always', 'afterManual', 'never']),
  v.metadata({ ref: 'RescanAfterRefreshType' }),
)

export type RescanAfterRefreshType = v.InferOutput<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MediaManagementConfigResource' }),
)

export type MediaManagementConfigResource = v.InferOutput<
  typeof MediaManagementConfigResourceSchema
>

export const MetadataProfileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MetadataProfileResource' }),
)

export type MetadataProfileResource = v.InferOutput<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = v.pipe(
  v.picklist(['no', 'newFiles', 'allFiles', 'sync']),
  v.metadata({ ref: 'WriteAudioTagsType' }),
)

export type WriteAudioTagsType = v.InferOutput<typeof WriteAudioTagsTypeSchema>

export const WriteBookTagsTypeSchema = v.pipe(
  v.picklist(['newFiles', 'allFiles', 'sync']),
  v.metadata({ ref: 'WriteBookTagsType' }),
)

export type WriteBookTagsType = v.InferOutput<typeof WriteBookTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      writeAudioTags: WriteAudioTagsTypeSchema,
      scrubAudioTags: v.boolean(),
      writeBookTags: WriteBookTagsTypeSchema,
      updateCovers: v.boolean(),
      embedMetadata: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'MetadataProviderConfigResource' }),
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

export const MetadataResourceSchema: v.GenericSchema<MetadataResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MetadataResource' }),
)

export type MetadataResource = v.InferOutput<typeof MetadataResourceSchema>

export const NamingConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NamingConfigResource' }),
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

export const NotificationResourceSchema: v.GenericSchema<NotificationResourceType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NotificationResource' }),
)

export type NotificationResource = v.InferOutput<typeof NotificationResourceSchema>

export const ParsedBookInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ParsedBookInfo' }),
)

export type ParsedBookInfo = v.InferOutput<typeof ParsedBookInfoSchema>

export const ParseResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      title: v.nullable(v.string()),
      parsedBookInfo: ParsedBookInfoSchema,
      author: AuthorResourceSchema,
      books: v.nullable(v.array(BookResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'ParseResource' }),
)

export type ParseResource = v.InferOutput<typeof ParseResourceSchema>

export const PingResourceSchema = v.pipe(
  v.partial(v.strictObject({ status: v.nullable(v.string()) })),
  v.metadata({ ref: 'PingResource' }),
)

export type PingResource = v.InferOutput<typeof PingResourceSchema>

export const ProfileFormatItemResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      format: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
      score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ProfileFormatItemResource' }),
)

export type ProfileFormatItemResource = v.InferOutput<typeof ProfileFormatItemResourceSchema>

export const QualityDefinitionResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      quality: QualitySchema,
      title: v.nullable(v.string()),
      weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      minSize: v.nullable(v.number()),
      maxSize: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'QualityDefinitionResource' }),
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
  v.pipe(
    v.partial(
      v.strictObject({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        name: v.nullable(v.string()),
        quality: QualitySchema,
        items: v.nullable(v.array(v.lazy(() => QualityProfileQualityItemResourceSchema))),
        allowed: v.boolean(),
      }),
    ),
    v.metadata({ ref: 'QualityProfileQualityItemResource' }),
  )

export type QualityProfileQualityItemResource = v.InferOutput<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QualityProfileResource' }),
)

export type QualityProfileResource = v.InferOutput<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    }),
  ),
  v.metadata({ ref: 'QueueBulkResource' }),
)

export type QueueBulkResource = v.InferOutput<typeof QueueBulkResourceSchema>

export const TrackedDownloadStatusSchema = v.pipe(
  v.picklist(['ok', 'warning', 'error']),
  v.metadata({ ref: 'TrackedDownloadStatus' }),
)

export type TrackedDownloadStatus = v.InferOutput<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = v.pipe(
  v.picklist([
    'downloading',
    'downloadFailed',
    'downloadFailedPending',
    'importPending',
    'importing',
    'importFailed',
    'imported',
    'ignored',
  ]),
  v.metadata({ ref: 'TrackedDownloadState' }),
)

export type TrackedDownloadState = v.InferOutput<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = v.pipe(
  v.partial(
    v.strictObject({ title: v.nullable(v.string()), messages: v.nullable(v.array(v.string())) }),
  ),
  v.metadata({ ref: 'TrackedDownloadStatusMessage' }),
)

export type TrackedDownloadStatusMessage = v.InferOutput<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'QueueResource' }),
)

export type QueueResource = v.InferOutput<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sortKey: v.nullable(v.string()),
      sortDirection: SortDirectionSchema,
      totalRecords: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      records: v.nullable(v.array(QueueResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'QueueResourcePagingResource' }),
)

export type QueueResourcePagingResource = v.InferOutput<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      unknownCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      errors: v.boolean(),
      warnings: v.boolean(),
      unknownErrors: v.boolean(),
      unknownWarnings: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'QueueStatusResource' }),
)

export type QueueStatusResource = v.InferOutput<typeof QueueStatusResourceSchema>

export const ReleaseProfileResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReleaseProfileResource' }),
)

export type ReleaseProfileResource = v.InferOutput<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      guid: v.nullable(v.string()),
      quality: QualityModelSchema,
      qualityWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
      releaseWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
      indexerFlags: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'ReleaseResource' }),
)

export type ReleaseResource = v.InferOutput<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      host: v.nullable(v.string()),
      remotePath: v.nullable(v.string()),
      localPath: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RemotePathMappingResource' }),
)

export type RemotePathMappingResource = v.InferOutput<typeof RemotePathMappingResourceSchema>

export const RenameBookResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      bookFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      existingPath: v.nullable(v.string()),
      newPath: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'RenameBookResource' }),
)

export type RenameBookResource = v.InferOutput<typeof RenameBookResourceSchema>

export const TagDifferenceSchema = v.pipe(
  v.partial(
    v.strictObject({
      field: v.nullable(v.string()),
      oldValue: v.nullable(v.string()),
      newValue: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TagDifference' }),
)

export type TagDifference = v.InferOutput<typeof TagDifferenceSchema>

export const RetagBookResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RetagBookResource' }),
)

export type RetagBookResource = v.InferOutput<typeof RetagBookResourceSchema>

export const RootFolderResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RootFolderResource' }),
)

export type RootFolderResource = v.InferOutput<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = v.pipe(
  v.picklist(['console', 'service', 'tray']),
  v.metadata({ ref: 'RuntimeMode' }),
)

export type RuntimeMode = v.InferOutput<typeof RuntimeModeSchema>

export const SeriesBookLinkResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SeriesBookLinkResource' }),
)

export type SeriesBookLinkResource = v.InferOutput<typeof SeriesBookLinkResourceSchema>

export const SeriesResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      title: v.nullable(v.string()),
      description: v.nullable(v.string()),
      links: v.nullable(v.array(SeriesBookLinkResourceSchema)),
    }),
  ),
  v.metadata({ ref: 'SeriesResource' }),
)

export type SeriesResource = v.InferOutput<typeof SeriesResourceSchema>

export const SystemResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SystemResource' }),
)

export type SystemResource = v.InferOutput<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TagDetailsResource' }),
)

export type TagDetailsResource = v.InferOutput<typeof TagDetailsResourceSchema>

export const TagResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      label: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TagResource' }),
)

export type TagResource = v.InferOutput<typeof TagResourceSchema>

export const TaskResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaskResource' }),
)

export type TaskResource = v.InferOutput<typeof TaskResourceSchema>

export const UiConfigResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UiConfigResource' }),
)

export type UiConfigResource = v.InferOutput<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = v.pipe(
  v.partial(
    v.strictObject({
      new: v.nullable(v.array(v.string())),
      fixed: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'UpdateChanges' }),
)

export type UpdateChanges = v.InferOutput<typeof UpdateChangesSchema>

export const UpdateResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UpdateResource' }),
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
